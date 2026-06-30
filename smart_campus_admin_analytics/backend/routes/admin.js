import express from 'express';
import pool from '../db.js';

const router = express.Router();

// Helper function to insert audit logs
export async function logAuditActivity(userId, username, action, details) {
  try {
    await pool.query(
      'INSERT INTO audit_logs (user_id, username, action, details) VALUES (?, ?, ?, ?)',
      [userId || null, username || 'System', action, details]
    );
  } catch (err) {
    console.error('Failed to log audit activity:', err);
  }
}

// 1. Get all users with role information
router.get('/users', async (req, res) => {
  try {
    const [users] = await pool.query(`
      SELECT u.id, u.username, u.email, u.is_active, r.name as role_name, r.id as role_id
      FROM users u
      LEFT JOIN roles r ON u.role_id = r.id
      ORDER BY u.id ASC
    `);
    res.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Server error fetching users list' });
  }
});

// 1.1. Create a new user account
router.post('/users', async (req, res) => {
  const { username, email, password, role_id } = req.body;
  if (!username || !email || !password || !role_id) {
    return res.status(400).json({ error: 'All fields (username, email, password, role_id) are required' });
  }
  try {
    const [result] = await pool.query(
      'INSERT INTO users (username, password, email, role_id, is_active) VALUES (?, ?, ?, ?, 1)',
      [username, password, email, role_id]
    );
    await logAuditActivity(1, 'admin', 'User Creation', `Created user account: "${username}" with role_id ${role_id}`);
    res.status(201).json({ message: 'User created successfully', userId: result.insertId });
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ error: 'Server error creating user' });
  }
});

// 1.2. Update user details
router.put('/users/:id', async (req, res) => {
  const { id } = req.params;
  const { username, email, role_id } = req.body;
  if (!username || !email || !role_id) {
    return res.status(400).json({ error: 'Username, email, and role_id are required' });
  }
  try {
    await pool.query(
      'UPDATE users SET username = ?, email = ?, role_id = ? WHERE id = ?',
      [username, email, role_id, id]
    );
    await logAuditActivity(1, 'admin', 'User Update', `Updated details for user: "${username}"`);
    res.json({ message: 'User updated successfully' });
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ error: 'Server error updating user' });
  }
});

// 1.3. Toggle user account active status
router.put('/users/:id/status', async (req, res) => {
  const { id } = req.params;
  const { is_active } = req.body;
  if (is_active === undefined) {
    return res.status(400).json({ error: 'is_active status is required' });
  }
  try {
    const [userQuery] = await pool.query('SELECT username FROM users WHERE id = ?', [id]);
    const targetUsername = userQuery[0]?.username || 'Unknown';

    await pool.query('UPDATE users SET is_active = ? WHERE id = ?', [is_active, id]);
    
    const statusText = is_active ? 'Activated' : 'Deactivated';
    await logAuditActivity(1, 'admin', 'Account Status Change', `${statusText} user account: "${targetUsername}"`);
    
    res.json({ message: `User status changed to ${statusText}` });
  } catch (error) {
    console.error('Error toggling user status:', error);
    res.status(500).json({ error: 'Server error changing user status' });
  }
});

// 2. Update user role
router.put('/users/:id/role', async (req, res) => {
  const { role_id } = req.body;
  const { id } = req.params;

  if (!role_id) {
    return res.status(400).json({ error: 'role_id is required' });
  }

  try {
    // Verify role exists
    const [roleCheck] = await pool.query('SELECT id, name FROM roles WHERE id = ?', [role_id]);
    if (roleCheck.length === 0) {
      return res.status(404).json({ error: 'Role not found' });
    }

    // Get username for log
    const [userQuery] = await pool.query('SELECT username FROM users WHERE id = ?', [id]);
    const targetUsername = userQuery[0]?.username || 'Unknown';

    await pool.query('UPDATE users SET role_id = ? WHERE id = ?', [role_id, id]);
    
    // Log audit activity
    await logAuditActivity(1, 'admin', 'Role Change', `Promoted/changed role of user "${targetUsername}" to "${roleCheck[0].name}"`);

    res.json({ message: 'User role updated successfully' });
  } catch (error) {
    console.error('Error updating user role:', error);
    res.status(500).json({ error: 'Server error updating user role' });
  }
});

// 3. Get all roles and permissions
router.get('/roles', async (req, res) => {
  try {
    const [roles] = await pool.query('SELECT * FROM roles');
    res.json(roles);
  } catch (error) {
    console.error('Error fetching roles:', error);
    res.status(500).json({ error: 'Server error fetching roles' });
  }
});

// 4. Update role permissions
router.put('/roles/:id', async (req, res) => {
  const { permissions } = req.body;
  const { id } = req.params;

  if (!permissions) {
    return res.status(400).json({ error: 'permissions object is required' });
  }

  try {
    const permString = typeof permissions === 'object' ? JSON.stringify(permissions) : permissions;
    
    // Get role name for audit
    const [roleQuery] = await pool.query('SELECT name FROM roles WHERE id = ?', [id]);
    const roleName = roleQuery[0]?.name || 'Unknown';

    await pool.query('UPDATE roles SET permissions = ? WHERE id = ?', [permString, id]);
    
    await logAuditActivity(1, 'admin', 'Permissions Configuration', `Modified security permission descriptors for role: "${roleName}"`);

    res.json({ message: 'Role permissions updated successfully' });
  } catch (error) {
    console.error('Error updating role permissions:', error);
    res.status(500).json({ error: 'Server error updating role permissions' });
  }
});

// 5. Get recent notifications
router.get('/notifications', async (req, res) => {
  try {
    const [notifications] = await pool.query('SELECT * FROM notifications ORDER BY created_at DESC LIMIT 20');
    res.json(notifications);
  } catch (error) {
    console.error('Error fetching notifications:', error);
    res.status(500).json({ error: 'Server error fetching notifications' });
  }
});

// 6. Broadcast a notification
router.post('/notifications', async (req, res) => {
  const { title, message, target_role } = req.body;

  if (!title || !message || !target_role) {
    return res.status(400).json({ error: 'title, message, and target_role are required' });
  }

  try {
    const [result] = await pool.query(
      'INSERT INTO notifications (title, message, target_role) VALUES (?, ?, ?)',
      [title, message, target_role]
    );

    await logAuditActivity(1, 'admin', 'Notification Broadcast', `Published announcement: "${title}" target group: "${target_role}"`);

    res.status(201).json({ 
      message: 'Notification broadcasted successfully',
      notification: {
        id: result.insertId,
        title,
        message,
        target_role,
        created_at: new Date()
      }
    });
  } catch (error) {
    console.error('Error creating notification:', error);
    res.status(500).json({ error: 'Server error broadcasting notification' });
  }
});

// 7. Get Audit logs
router.get('/audit-logs', async (req, res) => {
  try {
    const [logs] = await pool.query('SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 100');
    res.json(logs);
  } catch (error) {
    console.error('Error fetching audit logs:', error);
    res.status(500).json({ error: 'Server error fetching audit logs' });
  }
});

export default router;
