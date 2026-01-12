import { useState } from 'react';
import Calendar from './components/Calendar';
import Login from './components/Login';
import Signup from './components/Signup';
import { AuthProvider, useAuth } from './context/AuthContext';
import './App.css';

function CalendarApp() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const { user, logout } = useAuth();
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');

  if (!user) {
    return authMode === 'login'
      ? <Login onSwitchToSignup={() => setAuthMode('signup')} />
      : <Signup onSwitchToLogin={() => setAuthMode('login')} />;
  }

  return (
    <div className="container">
      <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '800', background: 'linear-gradient(to right, #818cf8, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          나의 캘린더
        </h1>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            {user.username}님 환영합니다
          </span>
          <button onClick={logout} style={{ background: 'var(--bg-tertiary)', color: 'white', padding: '0.3rem 0.8rem', borderRadius: '6px', fontSize: '0.8rem' }}>
            로그아웃
          </button>
        </div>
      </header>

      <main className="glass-panel" style={{ padding: '20px', minHeight: '600px' }}>
        <Calendar currentDate={currentDate} onDateChange={setCurrentDate} />
      </main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <CalendarApp />
    </AuthProvider>
  );
}

export default App;
