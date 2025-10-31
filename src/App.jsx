// src/App.jsx
// ✅ Main app shell: Header + Navigation + Router outlet.

import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import NavMenu from './components/NavMenu.jsx';

export default function App() {
  return (
    <div className="container">
      <header className="header">
        <div className="brand">🧪 SCP Foundation Database</div>
        <nav className="nav">
          <Link className="link" to="/">Public</Link>
          <Link className="link" to="/admin">Admin</Link>
        </nav>
      </header>

      <div className="grid grid-cols-2">
        {/* Left side navigation of SCP list */}
        <div className="card"><NavMenu /></div>
        {/* Right side dynamic content (list/detail/admin) */}
        <div className="card"><Outlet /></div>
      </div>
    </div>
  );
}
