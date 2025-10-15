import React, { useEffect, useState } from 'react';
import { CommentsAPI } from '../lib/api';

export default function Comments() {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    CommentsAPI.listAll().then(setComments);
  }, []);

  return (
    <div>
      <h2>All Comments</h2>
      <ul>
        {comments.map((c) => (
          <li key={c.id}>
            <strong>Blog #{c.blog_id}:</strong> {c.author_name} — {c.content}
          </li>
        ))}
      </ul>
    </div>
  );
}
