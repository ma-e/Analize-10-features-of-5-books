import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <h1>Welcome</h1>
      <p>This is a simple Blog & Wishlist app.</p>
      <ul>
        <li><Link to="/blogs">Blogs</Link></li>
        <li><Link to="/wishlist">Wishlist</Link></li>
        <li><Link to="/comments">Comments</Link></li>
      </ul>
    </div>
  );
}
