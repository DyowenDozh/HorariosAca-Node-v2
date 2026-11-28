// Register.jsx - Página de registro de usuario (diseño portado del proyecto original)
import { useState } from 'react';
import { registerUser } from '../services/api';
import { Navbar, Footer } from '../components/PublicChrome';
import SupportWidget from '../components/SupportWidget';
import { useLanguage } from '../i18n/LanguageContext';

function Register({ onNavigate }) {
    const { t } = useLanguage();
    const [nombre, setNombre] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [error, setError] = useState('');
    const [ok, setOk] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setOk('');

        // Validación del formato del correo (mismo criterio que el backend)
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRe.test(email.trim())) {
            setError(t('error_email_format'));
            return;
        }
        if (password !== confirm) {
            setError(t('error_password_mismatch'));
            return;
        }
        if (password.length < 6) {
            setError(t('error_password_min'));
            return;
        }

        setLoading(true);
        try {
            await registerUser(nombre, email, password);
            setOk(t('register_ok'));
            setNombre(''); setEmail(''); setPassword(''); setConfirm('');
        } catch (err) {
            setError(err.response?.status === 409 ? t('error_email_exists') : t('error_login_generic'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <Navbar view="register" onNavigate={onNavigate} />

            <main className="register-container">
                <form id="register-form" onSubmit={handleSubmit} noValidate>
                    <h2>{t('register_title')}</h2>

                    <div className="input-group">
                        <label htmlFor="nombre">{t('label_fullname')}</label>
                        <input
                            type="text"
                            id="nombre"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            placeholder={t('ph_fullname')}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="email">{t('label_user')}</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder={t('ph_email')}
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

<div className="input-group">
    <label htmlFor="confirm">{t('label_confirm_password')}</label>

    <div className="password-wrapper">
        <input
            type={showConfirm ? 'text' : 'password'}
            id="confirm"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="********"
            required
        />

        <button
            type="button"
            className="toggle-password"
            onClick={() => setShowConfirm(!showConfirm)}
            aria-label={showConfirm ? 'Ocultar contraseña' : 'Mostrar contraseña'}
        >
            {showConfirm ? (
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
                        {loading ? t('msg_registering') : t('btn_register')}
                    </button>

                    {error && <p className="global-msg bad">{error}</p>}
                    {ok && <p className="global-msg ok">{ok}</p>}

                    <p>
                        {t('have_account')}{' '}
                        <a onClick={() => onNavigate('login')}>{t('link_login')}</a>
                    </p>
                </form>
            </main>

            <SupportWidget />
            <Footer onNavigate={onNavigate} />
        </div>
    );
}

export default Register;