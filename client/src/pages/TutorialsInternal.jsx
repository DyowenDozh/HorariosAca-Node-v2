
import { useLanguage } from '../i18n/LanguageContext';

function TutorialsInternal() {
    const { t } = useLanguage();

    return (
        <>
            <div className="dashboard-header">
                <h1>{t('nav_tutorials')}</h1>
            </div>

            <section className="table-container" style={{ padding: '24px' }}>
                <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                    <h2 style={{ color: 'var(--primary)' }}>
                        Aprende a utilizar HorariosAca
                    </h2>

                    <p className="opaque-text">
                        Sigue este tutorial paso a paso para conocer las
                        funciones de la plataforma.
                    </p>
                </div>

                <div style={{ width: '100%', maxWidth: '900px', margin: '0 auto' }}>
                    <video
                        controls
                        preload="metadata"
                        style={{
                            width: '100%',
                            borderRadius: '12px',
                            backgroundColor: '#000',
                            display: 'block'
                        }}
                    >
                        <source
                            src="/videos/tutorial_horariosaca_con_voz.mp4"
                            type="video/mp4"
                        />
                        Tu navegador no puede reproducir este video.
                    </video>
                </div>
            </section>
        </>
    );
}

export default TutorialsInternal;
