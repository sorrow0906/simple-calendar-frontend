import React, { useState } from 'react';

interface SignupProps {
    onSwitchToLogin: () => void;
}

const Signup: React.FC<SignupProps> = ({ onSwitchToLogin }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:8081/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });
            const data = await response.json();

            if (response.ok) {
                setMessage('회원가입 성공! 로그인해주세요.');
                setIsError(false);
                setTimeout(onSwitchToLogin, 1500);
            } else {
                setMessage(data.message || '회원가입 실패');
                setIsError(true);
            }
        } catch (err) {
            setMessage('서버 연결 오류');
            setIsError(true);
        }
    };

    return (
        <div className="auth-container">
            <div className="glass-panel" style={{ padding: '2rem', width: '100%', maxWidth: '400px' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>회원가입</h2>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <input
                        type="text"
                        placeholder="아이디"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="비밀번호"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    {message && <p style={{ color: isError ? 'var(--danger)' : 'var(--success)', fontSize: '0.9rem' }}>{message}</p>}
                    <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>
                        가입하기
                    </button>
                    <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                        이미 계정이 있으신가요? <span onClick={onSwitchToLogin} style={{ color: 'var(--accent-primary)', cursor: 'pointer', textDecoration: 'underline' }}>로그인</span>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Signup;
