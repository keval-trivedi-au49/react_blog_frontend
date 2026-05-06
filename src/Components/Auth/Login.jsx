import React, { useState } from 'react';
import { login } from '../../services/auth_service/authService';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext'

function Login() {
    const [email, setEmail] = useState('');
    const [pass, setPass] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { logIn } = useAuth();
    const handleLogin = async () => {
        try {
            setLoading(true);
            setError('');
            const token = await login({
                userId: email,
                password: pass
            });
            if (!token) {
                alert("Kai to loccha mayra te!!!!");
            } else {
                logIn(token);
                navigate("/dashboard")
            };
        } catch (err) {
            setError(err.stack);
        } finally {
            setLoading(false);
            setEmail('');
            setPass('');
        }
    };

    return (
        <main className="auth-page">
            <section className="auth-hero">
                <div className="auth-copy">
                    <span className="eyebrow">Editorial Workspace</span>
                    <h1>Turn your blog dashboard into a beautifully curated content hub.</h1>
                    <p>
                        Sign in to manage visual stories, publish faster, and keep your feed feeling sharp on every screen.
                    </p>
                    <div className="auth-feature-list">
                        <span>Responsive layouts</span>
                        <span>Calm motion</span>
                        <span>Modern editorial styling</span>
                    </div>
                </div>
            </section>

            <section className="auth-panel">
                <div className="auth-card">
                    <span className="auth-badge">Welcome back</span>
                    <h2>Log In</h2>
                    <p className="auth-subtitle">Use your account credentials to open the dashboard.</p>

                    <div className="form-grid">
                        <label htmlFor='email'>Email</label>
                        <input
                            id="email"
                            type="text"
                            placeholder='Enter your email'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <label htmlFor='password'>Password</label>
                        <input
                            id="password"
                            type="password"
                            placeholder='Enter your password'
                            value={pass}
                            onChange={(e) => setPass(e.target.value)}
                        />

                        <button className="primary-button auth-submit" onClick={handleLogin} disabled={loading}>
                            {loading ? 'Logging in' : 'Log In'}
                        </button>

                        {error && <p className="form-error">{error}</p>}
                    </div>
                </div>
            </section>
        </main>
    )
}

export default Login
