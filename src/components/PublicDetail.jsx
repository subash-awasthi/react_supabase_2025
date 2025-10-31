// src/components/PublicDetail.jsx
// ✅ Displays full SCP info.

import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../supabaseClient';

export default function PublicDetail() {
  const { id } = useParams();
  const [row, setRow] = useState(null);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('scps').select('*').eq('id', id).single();
      setRow(data);
    })();
  }, [id]);

  if (!row) return <p>Loading…</p>;

  return (
    <article>
      {row.image && <img src={row.image} alt={row.item} style={{width:'100%', borderRadius:14, marginBottom:12}} />}
      <h2>{row.item}</h2>
      <p className="badge">{row.class}</p>
      <p>{row.description}</p>
      <p style={{color:'#93a2b8'}}>Containment: {row.containment}</p>
    </article>
  );
}
