import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const linkStyle = ({ isActive }) => ({
  padding: '8px 12px',
  textDecoration: 'none',
  color: isActive ? '#1976d2' : '#333',
  fontWeight: isActive ? 700 : 400,
});

export default function NavBar() {
  return (
    <nav style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 24 }}>
      <Link to="/" style={{ fontWeight: 800, fontSize: 18, marginRight: 12 }}>Blog & Wishlist</Link>
      <NavLink to="/" style={linkStyle} end>Home</NavLink>
      <NavLink to="/blogs" style={linkStyle}>Blogs</NavLink>
      <NavLink to="/wishlist" style={linkStyle}>Wishlist</NavLink>
      <NavLink to="/comments" style={linkStyle}>Comments</NavLink>
      <div style={{ flex: 1 }} />
      <NavLink to="/login" style={linkStyle}>Login</NavLink>
    </nav>
  );
}
