// src/components/NavMenu.jsx
// ✅ Shows navigation list of all SCPs for quick access.

import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { supabase } from '../supabaseClient';

export default function NavMenu() {
  const [items, setItems] = useState([]);
  const { pathname } = useLocation();

  const load = async () => {
    const { data } = await supabase.from('scps').select('id, item').order('item', { ascending: true });
    setItems(data ?? []);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <h3 style={{marginTop:0}}>SCP Items</h3>
      <ul style={{listStyle:'none', padding:0}}>
        {items.map(t => (
          <li key={t.id} style={{marginBottom:8}}>
            <Link className="link" to={`/scp/${t.id}`} aria-current={pathname === `/scp/${t.id}` ? 'page' : undefined}>
              {t.item}
            </Link>
          </li>
        ))}
        {items.length === 0 && <li className="label">No SCPs yet.</li>}
      </ul>
    </div>
  );
}
