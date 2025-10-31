// src/components/AdminList.jsx
// ✅ Displays all SCPs and allows deletion (CRUD: READ + DELETE)

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';

export default function AdminList() {
  const [rows, setRows] = useState([]);

  // Load all SCPs
  const load = async () => {
    const { data } = await supabase.from('scps').select('id, item, class, image').order('id', { ascending: true });
    setRows(data ?? []);
  };

  useEffect(() => { load(); }, []);

  // Delete SCP by ID
  const onDelete = async (id) => {
    if (!confirm('Delete this SCP?')) return;
    const { error } = await supabase.from('scps').delete().eq('id', id);
    if (error) alert(error.message);
    await load();
  };

  return (
    <div className="card">
      <table className="table">
        <thead>
          <tr><th>Item</th><th>Class</th><th>Image</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.id}>
              <td>{r.item}</td>
              <td>{r.class}</td>
              <td>{r.image ? <span className="badge">yes</span> : '—'}</td>
              <td>
                <Link className="btn-edit" to={`/admin/edit/${r.id}`}>Edit</Link>{' '}
                <button className="btn-delete" onClick={() => onDelete(r.id)}>Delete</button>
              </td>
            </tr>
          ))}
          {rows.length === 0 && <tr><td colSpan="4">No SCPs found.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
