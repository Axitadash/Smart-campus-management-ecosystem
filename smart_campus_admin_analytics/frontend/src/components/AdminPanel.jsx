import React, { useState, useEffect } from 'react';
import { ShieldCheck, UserCheck, BellRing, Settings } from 'lucide-react';

function AdminPanel({ user, onNotificationAdded }) {
  const [usersList, setUsersList] = useState([]);
  const [rolesList, setRolesList] = useState([]);
  const [selectedRole, setSelectedRole] = useState(null);
  
  // Notification form state
  const [notiTitle, setNotiTitle] = useState('');
  const [notiMessage, setNotiMessage] = useState('');
  const [notiTarget, setNotiTarget] = useState('All');
  const [notiStatus, setNotiStatus] = useState('');

  // Status messages for user & role changes
  const [userStatus, setUserStatus] = useState('');
  const [roleStatus, setRoleStatus] = useState('');

  // Audit Logs State
  const [auditLogs, setAuditLogs] = useState([]);
  const [auditSearch, setAuditSearch] = useState('');

  // User CRUD states
  const [userSearch, setUserSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  
  // New User Form fields
  const [newUsername, setNewUsername] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserPassword, setNewUserPassword] = useState('');
  const [newUserRoleId, setNewUserRoleId] = useState('');

  // Edit User Form fields
  const [editUsername, setEditUsername] = useState('');
  const [editUserEmail, setEditUserEmail] = useState('');
  const [editUserRoleId, setEditUserRoleId] = useState('');

  const fetchUsersAndRoles = async () => {
    try {
      const uRes = await fetch('/api/admin/users');
      const rRes = await fetch('/api/admin/roles');
      if (uRes.ok && rRes.ok) {
        const uData = await uRes.ok ? await uRes.json() : [];
        const rData = await rRes.ok ? await rRes.json() : [];
        setUsersList(uData);
        setRolesList(rData);
        if (rData.length > 0 && !selectedRole) {
          // Parse permissions JSON if it is string
          const parsedRoles = rData.map(r => ({
            ...r,
            permissions: typeof r.permissions === 'string' ? JSON.parse(r.permissions) : r.permissions
          }));
          setRolesList(parsedRoles);
          setSelectedRole(parsedRoles[0]);
          setNewUserRoleId(rData[0].id.toString());
        } else if (selectedRole) {
          const updated = rData.find(r => r.id === selectedRole.id);
          if (updated) {
            setSelectedRole({
              ...updated,
              permissions: typeof updated.permissions === 'string' ? JSON.parse(updated.permissions) : updated.permissions
            });
          }
          // Parse the whole list too
          const parsedRoles = rData.map(r => ({
            ...r,
            permissions: typeof r.permissions === 'string' ? JSON.parse(r.permissions) : r.permissions
          }));
          setRolesList(parsedRoles);
        }
      }
    } catch (err) {
      console.error('Error fetching admin data:', err);
    }
  };

  const fetchAuditLogs = async () => {
    try {
      const res = await fetch('/api/admin/audit-logs');
      if (res.ok) {
        const data = await res.json();
        setAuditLogs(data);
      }
    } catch (err) {
      console.error('Error fetching audit logs:', err);
    }
  };

  useEffect(() => {
    fetchUsersAndRoles();
    fetchAuditLogs();
  }, []);

  const handleRoleChange = async (userId, newRoleId) => {
    setUserStatus('');
    try {
      const res = await fetch(`/api/admin/users/${userId}/role`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role_id: newRoleId })
      });
      if (res.ok) {
        setUserStatus('User role updated successfully.');
        fetchUsersAndRoles();
        fetchAuditLogs();
        // Clear message after 3 seconds
        setTimeout(() => setUserStatus(''), 3000);
      } else {
        const err = await res.json();
        setUserStatus(err.error || 'Failed to update user role.');
      }
    } catch (err) {
      setUserStatus('Network error updating user role.');
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setUserStatus('');
    try {
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: newUsername,
          email: newUserEmail,
          password: newUserPassword,
          role_id: parseInt(newUserRoleId)
        })
      });
      if (res.ok) {
        setUserStatus(`User "${newUsername}" created successfully.`);
        fetchUsersAndRoles();
        fetchAuditLogs();
        setNewUsername('');
        setNewUserEmail('');
        setNewUserPassword('');
        setShowAddForm(false);
        setTimeout(() => setUserStatus(''), 3000);
      } else {
        const err = await res.json();
        setUserStatus(err.error || 'Failed to create user.');
      }
    } catch (err) {
      setUserStatus('Network error creating user.');
    }
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    setUserStatus('');
    try {
      const res = await fetch(`/api/admin/users/${editingUser.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: editUsername,
          email: editUserEmail,
          role_id: parseInt(editUserRoleId)
        })
      });
      if (res.ok) {
        setUserStatus('User details updated successfully.');
        fetchUsersAndRoles();
        fetchAuditLogs();
        setEditingUser(null);
        setTimeout(() => setUserStatus(''), 3000);
      } else {
        const err = await res.json();
        setUserStatus(err.error || 'Failed to update user details.');
      }
    } catch (err) {
      setUserStatus('Network error updating user.');
    }
  };

  const handleToggleStatus = async (userId, currentStatus) => {
    setUserStatus('');
    try {
      const res = await fetch(`/api/admin/users/${userId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_active: currentStatus ? 0 : 1 })
      });
      if (res.ok) {
        setUserStatus('User account status updated successfully.');
        fetchUsersAndRoles();
        fetchAuditLogs();
        setTimeout(() => setUserStatus(''), 3000);
      } else {
        const err = await res.json();
        setUserStatus(err.error || 'Failed to toggle status.');
      }
    } catch (err) {
      setUserStatus('Network error toggling user status.');
    }
  };

  const startEditUser = (u) => {
    setEditingUser(u);
    setEditUsername(u.username);
    setEditUserEmail(u.email);
    setEditUserRoleId(u.role_id?.toString() || '');
  };

  const handlePermissionToggle = (module, action) => {
    if (!selectedRole) return;
    
    const currentPerms = { ...selectedRole.permissions };
    const modulePerms = currentPerms[module] || [];
    
    let newModulePerms;
    if (modulePerms.includes(action)) {
      newModulePerms = modulePerms.filter(a => a !== action);
    } else {
      newModulePerms = [...modulePerms, action];
    }
    
    const updatedRole = {
      ...selectedRole,
      permissions: {
        ...currentPerms,
        [module]: newModulePerms
      }
    };
    
    setSelectedRole(updatedRole);
  };

  const saveRolePermissions = async () => {
    if (!selectedRole) return;
    setRoleStatus('');
    try {
      const res = await fetch(`/api/admin/roles/${selectedRole.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ permissions: selectedRole.permissions })
      });
      if (res.ok) {
        setRoleStatus('Role permissions updated successfully.');
        fetchUsersAndRoles();
        fetchAuditLogs();
        setTimeout(() => setRoleStatus(''), 3000);
      } else {
        const err = await res.json();
        setRoleStatus(err.error || 'Failed to save permissions.');
      }
    } catch (err) {
      setRoleStatus('Network error saving permissions.');
    }
  };

  const handleBroadcastNotification = async (e) => {
    e.preventDefault();
    setNotiStatus('');
    try {
      const res = await fetch('/api/admin/notifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: notiTitle,
          message: notiMessage,
          target_role: notiTarget
        })
      });
      if (res.ok) {
        setNotiStatus('Notification broadcasted successfully.');
        setNotiTitle('');
        setNotiMessage('');
        setNotiTarget('All');
        if (onNotificationAdded) {
          onNotificationAdded();
        }
        fetchAuditLogs();
        setTimeout(() => setNotiStatus(''), 3500);
      } else {
        const err = await res.json();
        setNotiStatus(err.error || 'Broadcast failed.');
      }
    } catch (err) {
      setNotiStatus('Network error broadcasting message.');
    }
  };

  const selectActiveRoleConfig = (roleId) => {
    const role = rolesList.find(r => r.id === parseInt(roleId));
    if (role) {
      setSelectedRole(role);
    }
  };

  const permissionModules = ['dashboard', 'users', 'roles', 'notifications', 'reports'];

  return (
    <div className="fade-in">
      <div className="grid-2col" style={{ alignItems: 'start', marginBottom: '32px' }}>
        
        {/* User Management Panel */}
        <div className="glass-panel table-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <h3 className="chart-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
              <UserCheck size={18} style={{ color: 'var(--primary)' }} />
              <span>User Registry & Access Management</span>
            </h3>
            <button 
              onClick={() => { setShowAddForm(!showAddForm); setEditingUser(null); }} 
              className="btn btn-primary" 
              style={{ padding: '6px 12px', fontSize: '0.8rem' }}
            >
              {showAddForm ? 'Close Form' : '+ Add User'}
            </button>
          </div>
          
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '15px' }}>
            Search, filter, edit user profiles, change security roles, and manage active status levels.
          </p>

          {userStatus && (
            <div style={{
              margin: '12px 0 16px 0',
              padding: '8px 12px',
              fontSize: '0.8rem',
              borderRadius: '6px',
              background: 'var(--success-bg)',
              color: '#6ee7b7',
              border: '1px solid rgba(16, 185, 129, 0.2)'
            }}>
              {userStatus}
            </div>
          )}

          {/* Add New User Panel Inline */}
          {showAddForm && (
            <form onSubmit={handleCreateUser} className="glass-panel" style={{ background: 'rgba(0,0,0,0.15)', padding: '15px', marginBottom: '15px', borderRadius: '8px' }}>
              <h4 style={{ fontSize: '0.85rem', color: 'var(--text-primary)', marginBottom: '10px' }}>Register New User Profile</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px' }}>
                <input 
                  type="text" 
                  placeholder="Username" 
                  value={newUsername} 
                  onChange={(e) => setNewUsername(e.target.value)} 
                  className="form-input" 
                  style={{ padding: '6px' }}
                  required 
                />
                <input 
                  type="email" 
                  placeholder="Email" 
                  value={newUserEmail} 
                  onChange={(e) => setNewUserEmail(e.target.value)} 
                  className="form-input" 
                  style={{ padding: '6px' }}
                  required 
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px' }}>
                <input 
                  type="password" 
                  placeholder="Password" 
                  value={newUserPassword} 
                  onChange={(e) => setNewUserPassword(e.target.value)} 
                  className="form-input" 
                  style={{ padding: '6px' }}
                  required 
                />
                <select 
                  value={newUserRoleId} 
                  onChange={(e) => setNewUserRoleId(e.target.value)} 
                  className="form-select" 
                  style={{ padding: '6px' }}
                  required
                >
                  {rolesList.map(r => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                <button type="button" onClick={() => setShowAddForm(false)} className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: '0.75rem' }}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ padding: '4px 10px', fontSize: '0.75rem' }}>Save User</button>
              </div>
            </form>
          )}

          {/* Edit User Panel Inline */}
          {editingUser && (
            <form onSubmit={handleUpdateUser} className="glass-panel" style={{ background: 'rgba(99,102,241,0.05)', padding: '15px', marginBottom: '15px', borderRadius: '8px', border: '1px solid rgba(99,102,241,0.2)' }}>
              <h4 style={{ fontSize: '0.85rem', color: 'var(--primary)', marginBottom: '10px' }}>Edit User details: {editingUser.username}</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px' }}>
                <div>
                  <label className="form-label" style={{ fontSize: '0.75rem', marginBottom: '4px' }}>Username</label>
                  <input 
                    type="text" 
                    value={editUsername} 
                    onChange={(e) => setEditUsername(e.target.value)} 
                    className="form-input" 
                    style={{ padding: '6px' }}
                    required 
                  />
                </div>
                <div>
                  <label className="form-label" style={{ fontSize: '0.75rem', marginBottom: '4px' }}>Email</label>
                  <input 
                    type="email" 
                    value={editUserEmail} 
                    onChange={(e) => setEditUserEmail(e.target.value)} 
                    className="form-input" 
                    style={{ padding: '6px' }}
                    required 
                  />
                </div>
              </div>
              <div className="form-group" style={{ marginBottom: '10px' }}>
                <label className="form-label" style={{ fontSize: '0.75rem', marginBottom: '4px' }}>Role</label>
                <select 
                  value={editUserRoleId} 
                  onChange={(e) => setEditUserRoleId(e.target.value)} 
                  className="form-select" 
                  style={{ padding: '6px' }}
                  required
                >
                  {rolesList.map(r => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                <button type="button" onClick={() => setEditingUser(null)} className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: '0.75rem' }}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ padding: '4px 10px', fontSize: '0.75rem' }}>Update</button>
              </div>
            </form>
          )}

          {/* Search & Filter Controls */}
          <div style={{ display: 'flex', gap: '10px', marginBottom: '15px', flexWrap: 'wrap' }}>
            <input 
              type="text" 
              placeholder="Search user..." 
              value={userSearch} 
              onChange={(e) => setUserSearch(e.target.value)} 
              className="form-input" 
              style={{ flex: 1, padding: '6px 12px', fontSize: '0.8rem', minWidth: '150px' }}
            />
            <select 
              value={roleFilter} 
              onChange={(e) => setRoleFilter(e.target.value)} 
              className="form-select" 
              style={{ width: '130px', padding: '6px', fontSize: '0.8rem' }}
            >
              <option value="All">All Roles</option>
              <option value="Admin">Admin</option>
              <option value="Teacher">Teacher</option>
              <option value="Recruiter">Recruiter</option>
              <option value="Student">Student</option>
            </select>
          </div>

          <div className="table-wrapper">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>User Details</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th style={{ width: '130px', textAlign: 'center' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {usersList.filter(u => {
                  const matchesSearch = u.username.toLowerCase().includes(userSearch.toLowerCase()) || u.email.toLowerCase().includes(userSearch.toLowerCase());
                  const matchesRole = roleFilter === 'All' || u.role_name === roleFilter;
                  return matchesSearch && matchesRole;
                }).map((u) => (
                  <tr key={u.id}>
                    <td>
                      <div><strong>{u.username}</strong></div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{u.email}</div>
                    </td>
                    <td>
                      <span className={`badge ${
                        u.role_name === 'Admin' ? 'badge-danger' : 
                        u.role_name === 'Teacher' ? 'badge-warning' : 
                        u.role_name === 'Recruiter' ? 'badge-info' : 'badge-success'
                      }`} style={{ fontSize: '0.7rem' }}>
                        {u.role_name || 'No Role'}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${u.is_active ? 'badge-success' : 'badge-danger'}`} style={{ fontSize: '0.7rem' }}>
                        {u.is_active ? 'Active' : 'Deactivated'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
                        <button 
                          onClick={() => startEditUser(u)} 
                          className="btn btn-secondary" 
                          style={{ padding: '4px 8px', fontSize: '0.75rem', minWidth: '45px' }}
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => handleToggleStatus(u.id, u.is_active)} 
                          className={`btn ${u.is_active ? 'btn-secondary' : 'btn-primary'}`} 
                          style={{ 
                            padding: '4px 8px', 
                            fontSize: '0.75rem', 
                            minWidth: '70px',
                            background: u.is_active ? 'rgba(239, 68, 68, 0.15)' : '', 
                            color: u.is_active ? '#fca5a5' : '',
                            border: u.is_active ? '1px solid rgba(239, 68, 68, 0.2)' : ''
                          }}
                          disabled={u.username === user.username}
                        >
                          {u.is_active ? 'Disable' : 'Enable'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Dispatch Notification Broadcast Panel */}
        <div className="glass-panel">
          <h3 className="chart-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <BellRing size={18} style={{ color: 'var(--secondary)' }} />
            <span>Broadcast Campus Notification</span>
          </h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
            Send push notices, critical event listings, or target reminders directly to student/faculty dashboard streams.
          </p>

          {notiStatus && (
            <div style={{
              marginBottom: '16px',
              padding: '10px 14px',
              fontSize: '0.82rem',
              borderRadius: '8px',
              background: notiStatus.includes('successfully') ? 'var(--success-bg)' : 'var(--danger-bg)',
              color: notiStatus.includes('successfully') ? '#6ee7b7' : '#fca5a5',
              border: notiStatus.includes('successfully') ? '1px solid rgba(16,185,129,0.2)' : '1px solid rgba(239,68,68,0.2)'
            }}>
              {notiStatus}
            </div>
          )}

          <form onSubmit={handleBroadcastNotification}>
            <div className="form-group">
              <label className="form-label">Notification Title</label>
              <input 
                type="text" 
                value={notiTitle}
                onChange={(e) => setNotiTitle(e.target.value)}
                className="form-input" 
                placeholder="e.g. Amazon Placement Drive 2026"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Broadcast Recipient Category</label>
              <select 
                value={notiTarget}
                onChange={(e) => setNotiTarget(e.target.value)}
                className="form-select"
              >
                <option value="All">All Roles (Global Public)</option>
                <option value="Admin">System Admins Only</option>
                <option value="Teacher">Academic Teachers Only</option>
                <option value="Student">Enrolled Students Only</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Message Details</label>
              <textarea 
                value={notiMessage}
                onChange={(e) => setNotiMessage(e.target.value)}
                className="form-textarea" 
                placeholder="Compose notification message contents..."
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              Broadcast Announcement
            </button>
          </form>
        </div>
      </div>

      {/* Role & Permissions Configuration Panel */}
      {selectedRole && (
        <div className="glass-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div>
              <h3 className="chart-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Settings size={18} style={{ color: 'var(--primary)' }} />
                <span>Role Permissions Config Matrix</span>
              </h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                Fine-tune access privileges dynamically. Changes apply immediately upon saving.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <label className="form-label" style={{ margin: 0 }}>Configure Role:</label>
              <select 
                value={selectedRole.id}
                onChange={(e) => selectActiveRoleConfig(e.target.value)}
                className="form-select"
                style={{ padding: '6px 12px', width: 'auto' }}
              >
                {rolesList.map(r => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
            </div>
          </div>

          {roleStatus && (
            <div style={{
              margin: '12px 0',
              padding: '10px 14px',
              fontSize: '0.82rem',
              borderRadius: '8px',
              background: 'var(--success-bg)',
              color: '#6ee7b7',
              border: '1px solid rgba(16,185,129,0.2)'
            }}>
              {roleStatus}
            </div>
          )}

          <div className="table-wrapper">
            <table className="custom-table permissions-table">
              <thead>
                <tr>
                  <th>System Module</th>
                  <th>Read Access</th>
                  <th>Write Access</th>
                </tr>
              </thead>
              <tbody>
                {permissionModules.map((module) => {
                  const hasRead = selectedRole.permissions[module]?.includes('read') || false;
                  const hasWrite = selectedRole.permissions[module]?.includes('write') || false;
                  
                  return (
                    <tr key={module}>
                      <td>
                        <strong>{module.toUpperCase()}</strong>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                          {module === 'dashboard' && 'Access to placement/attendance analytics views'}
                          {module === 'users' && 'Access to list and edit admin accounts'}
                          {module === 'roles' && 'Access to change role permission matrices'}
                          {module === 'notifications' && 'Access to broadcast and delete push notices'}
                          {module === 'reports' && 'Access to download and compile PDF reports'}
                        </div>
                      </td>
                      <td>
                        <input 
                          type="checkbox" 
                          checked={hasRead}
                          onChange={() => handlePermissionToggle(module, 'read')}
                          className="checkbox-custom"
                        />
                      </td>
                      <td>
                        <input 
                          type="checkbox" 
                          checked={hasWrite}
                          onChange={() => handlePermissionToggle(module, 'write')}
                          className="checkbox-custom"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end' }}>
            <button onClick={saveRolePermissions} className="btn btn-primary">
              Save Role Settings
            </button>
          </div>
        </div>
      )}

      {/* Audit Log Console */}
      <div className="glass-panel" style={{ marginTop: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '15px' }}>
          <div>
            <h3 className="chart-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck size={18} style={{ color: 'var(--primary)' }} />
              <span>System Operations Audit Log</span>
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
              Real-time tracing of security configuration modifications, credential allocations, and system events.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input 
              type="text" 
              placeholder="Search logs (e.g. Role)..."
              value={auditSearch}
              onChange={(e) => setAuditSearch(e.target.value)}
              className="form-input"
              style={{ padding: '6px 12px', fontSize: '0.85rem', width: '220px' }}
            />
            <button onClick={fetchAuditLogs} className="btn btn-secondary" style={{ padding: '8px 12px' }}>
              Refresh Logs
            </button>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="custom-table">
            <thead>
              <tr>
                <th style={{ width: '180px' }}>Timestamp</th>
                <th>Trigger User</th>
                <th>Operation Action</th>
                <th>Operation Details</th>
              </tr>
            </thead>
            <tbody>
              {auditLogs.filter(log => 
                log.username.toLowerCase().includes(auditSearch.toLowerCase()) ||
                log.action.toLowerCase().includes(auditSearch.toLowerCase()) ||
                (log.details && log.details.toLowerCase().includes(auditSearch.toLowerCase()))
              ).map((log) => (
                <tr key={log.id}>
                  <td style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {new Date(log.created_at).toLocaleString()}
                  </td>
                  <td><strong>{log.username}</strong></td>
                  <td>
                    <span className="badge badge-info" style={{ textTransform: 'uppercase', fontSize: '0.7rem' }}>
                      {log.action}
                    </span>
                  </td>
                  <td style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    {log.details}
                  </td>
                </tr>
              ))}
              {auditLogs.length === 0 && (
                <tr>
                  <td colSpan="4" style={{ textAlign: 'center', padding: '24px 0', color: 'var(--text-secondary)' }}>
                    No operations logs discovered.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;
