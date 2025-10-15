import React, { useEffect, useState } from 'react';
import { WishlistAPI, getAuthToken } from '../lib/api';

export default function Wishlist() {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [url, setUrl] = useState('');
  const isAdmin = !!getAuthToken();

  async function load() {
    const data = await WishlistAPI.list();
    setItems(data);
  }

  useEffect(() => { load(); }, []);

  async function addItem(e) {
    e.preventDefault();
    await WishlistAPI.create({ title, description, url: url || null });
    setTitle(''); setDescription(''); setUrl('');
    await load();
  }

  async function updateItem(id, patch) {
    await WishlistAPI.update(id, patch);
    await load();
  }

  async function deleteItem(id) {
    await WishlistAPI.remove(id);
    await load();
  }

  return (
    <div>
      <h2>Wishlist</h2>

      {isAdmin && (
        <form onSubmit={addItem} style={{ marginBottom: 16 }}>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
          <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
          <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="URL (optional)" />
          <button type="submit">Add</button>
        </form>
      )}

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <strong>{item.title}</strong>
            {item.url && (
              <>
                {' '}— <a href={item.url} target="_blank" rel="noreferrer">link</a>
              </>
            )}
            {item.description && <> — {item.description}</>}
            {isAdmin && (
              <>
                <button onClick={() => updateItem(item.id, { title: prompt('New title', item.title) || item.title })} style={{ marginLeft: 8 }}>Edit</button>
                <button onClick={() => deleteItem(item.id)} style={{ marginLeft: 8 }}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
