import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { BlogsAPI, getAuthToken } from '../lib/api';

export default function BlogDetail() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [commentText, setCommentText] = useState('');
  const isAdmin = !!getAuthToken();

  async function load() {
    const data = await BlogsAPI.get(id);
    setBlog(data);
    setTitle(data.title);
    setContent(data.content);
  }

  useEffect(() => { load(); }, [id]);

  async function updateBlog(e) {
    e.preventDefault();
    await BlogsAPI.update(id, { title, content });
    await load();
  }

  async function addComment(e) {
    e.preventDefault();
    await BlogsAPI.comments.create(id, { author_name: authorName, content: commentText });
    setAuthorName('');
    setCommentText('');
    await load();
  }

  if (!blog) return <div>Loading...</div>;

  return (
    <div>
      <h2>Blog Detail</h2>

      {isAdmin ? (
        <form onSubmit={updateBlog}>
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
          <textarea value={content} onChange={(e) => setContent(e.target.value)} />
          <button type="submit">Save</button>
        </form>
      ) : (
        <div>
          <h3>{blog.title}</h3>
          <p>{blog.content}</p>
        </div>
      )}

      <h3>Comments</h3>
      <ul>
        {blog.comments.map((c) => (
          <li key={c.id}><strong>{c.author_name}:</strong> {c.content}</li>
        ))}
      </ul>

      <form onSubmit={addComment}>
        <input placeholder="Your name" value={authorName} onChange={(e) => setAuthorName(e.target.value)} />
        <input placeholder="Comment" value={commentText} onChange={(e) => setCommentText(e.target.value)} />
        <button type="submit">Add Comment</button>
      </form>
    </div>
  );
}
