// src/components/PublicList.jsx
// ✅ Public grid of SCPs (READ)

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';

export default function PublicList() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('scps').select('id, item, class, image').order('item', { ascending: true });
      setRows(data ?? []);
    })();
  }, []);

  return (
    <div>
      <h2>SCP Subjects</h2>
      <div className="grid" style={{gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))'}}>
        {rows.map(r => (
          <Link key={r.id} className="card link" to={`/scp/${r.id}`} style={{display:'block'}}>
            {r.image && <img src={r.image} alt={r.item} style={{width:'100%', borderRadius:12, marginBottom:10}} />}
            <div style={{fontWeight:700}}>{r.item}</div>
            <div className="badge">{r.class}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
