import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BlogsAPI, getAuthToken } from '../lib/api';

export default function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const isAdmin = !!getAuthToken();

  async function load() {
    const data = await BlogsAPI.list();
    setBlogs(data);
  }

  useEffect(() => { load(); }, []);

  async function createBlog(e) {
    e.preventDefault();
    await BlogsAPI.create({ title, content });
    setTitle('');
    setContent('');
    await load();
  }

  async function deleteBlog(id) {
    await BlogsAPI.remove(id);
    await load();
  }

  return (
    <div>
      <h2>Blogs</h2>

      {isAdmin && (
        <form onSubmit={createBlog} style={{ marginBottom: 16 }}>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
          <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Content" />
          <button type="submit">Add</button>
        </form>
      )}

      <ul>
        {blogs.map((b) => (
          <li key={b.id}>
            <Link to={`/blogs/${b.id}`}>{b.title}</Link>{' '}
            {isAdmin && (
              <button onClick={() => deleteBlog(b.id)} style={{ marginLeft: 8 }}>Delete</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
