// src/components/AdminForm.jsx
// ✅ Form to CREATE or UPDATE SCP records. Includes image upload.

import React, { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate, useParams } from 'react-router-dom';

export default function AdminForm() {
  const { id } = useParams();
  const nav = useNavigate();

  // Form state
  const [item, setItem] = useState('');
  const [cls, setCls] = useState('');
  const [description, setDescription] = useState('');
  const [containment, setContainment] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);

  // Load record for editing
  useEffect(() => {
    if (!id) return;
    (async () => {
      const { data } = await supabase.from('scps').select('*').eq('id', id).single();
      if (data) {
        setItem(data.item);
        setCls(data.class);
        setDescription(data.description);
        setContainment(data.containment);
        setImageUrl(data.image);
      }
    })();
  }, [id]);

  // Upload image to Supabase storage
  const uploadImage = async (file) => {
    const ext = file.name.split('.').pop();
    const path = `scp-${crypto.randomUUID()}.${ext}`;

    const { error: upErr } = await supabase.storage.from('scp-images').upload(path, file);
    if (upErr) throw upErr;

    const { data } = supabase.storage.from('scp-images').getPublicUrl(path);
    return data.publicUrl;
  };

  // Handle form submit
  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      let finalUrl = imageUrl;
      if (file) finalUrl = await uploadImage(file);

      const payload = { item, class: cls, description, containment, image: finalUrl };

      if (id) {
        // UPDATE existing SCP
        await supabase.from('scps').update(payload).eq('id', id);
      } else {
        // CREATE new SCP
        await supabase.from('scps').insert(payload);
      }

      nav('/admin');
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="grid" style={{maxWidth:720}}>
      <label className="label">Item *</label>
      <input className="input" value={item} onChange={e=>setItem(e.target.value)} required />

      <label className="label">Class *</label>
      <input className="input" value={cls} onChange={e=>setCls(e.target.value)} required />

      <label className="label">Description</label>
      <textarea className="textarea" value={description} onChange={e=>setDescription(e.target.value)} />

      <label className="label">Containment</label>
      <textarea className="textarea" value={containment} onChange={e=>setContainment(e.target.value)} />

      <label className="label">Image File</label>
      <input className="file" type="file" accept="image/*" onChange={e=>setFile(e.target.files?.[0] ?? null)} />
      {imageUrl && <img src={imageUrl} alt="current" style={{maxWidth:240, borderRadius:10, marginTop:10}} />}

      <div style={{display:'flex', gap:10, marginTop:10}}>
        <button className="btn" disabled={saving} type="submit">{id ? 'Update' : 'Create'}</button>
        <button className="btn" type="button" onClick={() => history.back()}>Cancel</button>
      </div>
    </form>
  );
}
