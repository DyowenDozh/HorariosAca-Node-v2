
import { Navbar, Footer } from '../components/PublicChrome';
import { useLanguage } from '../i18n/LanguageContext';

function Tutorials({ onNavigate }) {
    const { t } = useLanguage();

    return (
        <div className="auth-page">
            <Navbar view="tutorials" onNavigate={onNavigate} />

            <main
                style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    padding: '40px 20px',
                    textAlign: 'center',
                    gap: '20px'
                }}
            >
                <h1 style={{ color: 'var(--primary)', marginBottom: '0' }}>
                    {t('nav_tutorials')}
                </h1>

                <p style={{ color: 'var(--text-soft)', maxWidth: '600px' }}>
                    Aprende a utilizar HorariosAca con este tutorial paso a paso.
                </p>

                <div style={{ width: '100%', maxWidth: '900px' }}>
                    <video
                        controls
                        preload="metadata"
                        style={{
                            width: '100%',
                            borderRadius: '12px',
                            backgroundColor: '#000',
                            boxShadow: '0 4px 15px rgba(0,0,0,0.15)'
                        }}
                    >
                        <source
                            src="/videos/tutorial_horariosaca_con_voz.mp4"
                            type="video/mp4"
                        />
                        Tu navegador no puede reproducir este video.
                    </video>
                </div>
            </main>

            <Footer onNavigate={onNavigate} />
        </div>
    );
}

export default Tutorials;
