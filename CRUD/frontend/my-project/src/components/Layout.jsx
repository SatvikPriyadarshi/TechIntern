import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import './Layout.css';

const Layout = () => {
  return (
    <div className="container">
      <header>
        <h1>Product Management</h1>
        <nav>
          <ul className="nav-links">
            <li>
              <Link to="/create" className="card create">Create</Link>
            </li>
            <li>
              <Link to="/read" className="card read">Read</Link>
            </li>
            <li>
              <Link to="/update" className="card update">Update</Link>
            </li>
            <li>
              <Link to="/delete" className="card delete">Delete</Link>
            </li>
          </ul>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <p>&copy; 2024 Product Management. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Layout;
