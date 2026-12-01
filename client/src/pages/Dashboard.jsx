import { useEffect, useState } from 'react';
import api from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

const fmt = (d) => (d ? new Date(d).toLocaleString() : '-');

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/dashboard/stats')
      .then(({ data }) => setStats(data))
      .catch(() => setError('Could not load stats'));
  }, []);

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">MERN Dash</div>
        <nav>
          <a className="active">Dashboard</a>
        </nav>
        <button className="ghost" onClick={logout}>
          Logout
        </button>
      </aside>

      <main className="content">
        <header>
          <h1>Hello, {user.name} 👋</h1>
          <p className="muted">Last login: {fmt(user.lastLogin)}</p>
        </header>

        {error && <div className="error">{error}</div>}

        <section className="stats">
          <Stat label="Total users" value={stats?.totalUsers} />
          <Stat label="New this week" value={stats?.newThisWeek} />
          <Stat label="Active this week" value={stats?.activeThisWeek} />
        </section>

        <section className="card">
          <h2>Recent users</h2>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Joined</th>
              </tr>
            </thead>
            <tbody>
              {stats?.recentUsers?.map((u) => (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{fmt(u.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="card">
          <h2>Profile</h2>
          <p><b>Email:</b> {user.email}</p>
          <p><b>Member since:</b> {fmt(user.createdAt)}</p>
        </section>
      </main>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="card stat">
      <span className="muted">{label}</span>
      <strong>{value ?? '…'}</strong>
    </div>
  );
}
