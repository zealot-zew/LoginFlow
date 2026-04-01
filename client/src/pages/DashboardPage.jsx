import { useNavigate } from 'react-router-dom';

function getInitials(name = '') {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const name = user.name || 'Student';
  const email = user.email || '';

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  }

  return (
    <div className="dashboard-page">
      {/* ── Top bar ── */}
      <header className="topbar">
        <span className="topbar-brand">Student Portal</span>
        <button className="btn-logout" onClick={handleLogout}>Log Out</button>
      </header>

      {/* ── Main content ── */}
      <main className="dashboard-content">

        {/* Success banner */}
        <div className="success-banner">
          <div className="banner-text">
            <h2>Login Successful!</h2>
            <p>Welcome back, {name}. You're all set.</p>
          </div>
        </div>

        {/* Profile card */}
        <div className="profile-card">
          <div className="avatar-ring">
            <div className="avatar-inner">
              {getInitials(name)}
            </div>
          </div>
          <h2 className="profile-name">{name}</h2>
          <p className="profile-email">{email}</p>
          <span className="profile-badge">Student</span>
        </div>

      </main>
    </div>
  );
}
