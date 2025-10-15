import React from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App';
import Home from './pages/Home';
import Blogs from './pages/Blogs';
import BlogDetail from './pages/BlogDetail';
import Wishlist from './pages/Wishlist';
import Comments from './pages/Comments';
import Login from './pages/Login';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'blogs', element: <Blogs /> },
      { path: 'blogs/:id', element: <BlogDetail /> },
      { path: 'wishlist', element: <Wishlist /> },
      { path: 'comments', element: <Comments /> },
      { path: 'login', element: <Login /> },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
