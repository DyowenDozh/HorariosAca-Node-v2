// Login.jsx - Página de inicio de sesión (diseño portado del proyecto original)
import { useState } from 'react';
import { loginUser } from '../services/api';
import { Navbar, Footer } from '../components/PublicChrome';
import SupportWidget from '../components/SupportWidget';
import { useLanguage } from '../i18n/LanguageContext';

function Login({ onLoginSuccess, onNavigate }) {
    const { t } = useLanguage();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const data = await loginUser(email, password);
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            onLoginSuccess();
        } catch (err) {
            setError(err.response?.status === 401 ? t('error_invalid_credentials') : t('error_login_generic'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <Navbar view="login" onNavigate={onNavigate} />

            <main className="login-container">
                <form id="login-form" onSubmit={handleSubmit}>
                    <h2>{t('login_title')}</h2>

                    <div className="input-group">
                        <label htmlFor="email">{t('label_user')}</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="ejemplo@correo.com"
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">{t('label_password')}</label>

                    <div className="password-wrapper">
    <input
        type={showPassword ? 'text' : 'password'}
        id="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="********"
        required
    />

    <button
        type="button"
        className="toggle-password"
        onClick={() => setShowPassword(!showPassword)}
        aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
    >
        {showPassword ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 3l18 18" />
                <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                <path d="M9.9 5.2A10.5 10.5 0 0112 5c5 0 9 7 9 7a15.5 15.5 0 01-4 4.5" />
                <path d="M6.6 6.6C4 8.3 3 12 3 12s4 7 9 7a9.8 9.8 0 004.1-.9" />
            </svg>
        ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
                <circle cx="12" cy="12" r="3" />
            </svg>
        )}
    </button>
</div>
</div>

                    <button type="submit" className="submit-btn" disabled={loading}>
                        {loading ? '...' : t('btn_login')}
                    </button>

                    {error && <p className="error-msg" style={{ display: 'block' }}>{error}</p>}

                    <p>
                        {t('no_account')}{' '}
                        <a onClick={() => onNavigate('register')}>{t('link_register')}</a>
                    </p>
                </form>
            </main>

            <SupportWidget />
            <Footer onNavigate={onNavigate} />
        </div>
    );
}

export default Login;
