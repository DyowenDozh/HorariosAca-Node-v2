// SupportWidget.jsx - Widget flotante de soporte WhatsApp/Email (portado de support.js)
import { useState, useEffect, useRef } from "react";
import { useLanguage } from "../i18n/LanguageContext";

const preguntasFrecuentes = [
    // ─────────────── CUENTA Y ACCESO ───────────────
    {
        pregunta: "¿Cómo puedo registrarme?",
        respuesta: "Para crear una cuenta, ingresa a la opción Registro y completa el formulario con tu nombre, correo electrónico y contraseña. La contraseña debe tener mínimo 6 caracteres. Finalmente, selecciona Registrarse."
    },
    {
        pregunta: "¿Cómo inicio sesión?",
        respuesta: "Ingresa a la opción Entrar, escribe tu correo electrónico y contraseña, y selecciona Ingresar. Tu sesión tiene una duración de 24 horas."
    },
    {
        pregunta: "¿Qué hago si olvidé mi contraseña?",
        respuesta: "Si olvidaste tu contraseña, puedes comunicarte con el equipo de soporte de HorariosACA para recibir orientación. También puedes utilizar los canales de contacto disponibles en este asistente."
    },
    {
        pregunta: "¿Cómo puedo cambiar mi contraseña?",
        respuesta: "Desde la configuración de tu cuenta puedes cambiar tu contraseña. El sistema te solicitará ingresar tu contraseña actual y luego escribir la nueva."
    },
    {
        pregunta: "¿Cómo puedo eliminar mi cuenta?",
        respuesta: "HorariosACA permite eliminar permanentemente tu cuenta desde las opciones de administración de la cuenta. Ten presente que esta acción es permanente."
    },

    // ─────────────── ESTRUCTURA DEL HORARIO ───────────────
    {
        pregunta: "¿Cómo puedo crear la estructura de un horario?",
        respuesta: "En el asistente de creación, ingresa el nombre del horario y, si lo deseas, la institución, el año escolar y el periodo. Después configura la jornada, los días de la semana, las horas por día, la duración de cada hora y la hora de inicio."
    },
    {
        pregunta: "¿Qué jornadas puedo configurar?",
        respuesta: "Puedes configurar jornadas de mañana, tarde, noche o jornada completa, de acuerdo con las necesidades de tu institución."
    },
    {
        pregunta: "¿Cómo agrego los descansos?",
        respuesta: "En la configuración de la estructura del horario puedes agregar descansos arrastrando el espacio correspondiente entre dos horas. La duración máxima de un descanso es de 60 minutos."
    },

    // ─────────────── MATERIAS Y GRADOS ───────────────
    {
        pregunta: "¿Cómo agrego una materia?",
        respuesta: "En la sección de materias selecciona la opción para crear una nueva. Puedes elegir una materia de la lista disponible o seleccionar Otra para escribir un nombre personalizado. El sistema genera automáticamente una abreviatura de máximo 10 caracteres y puedes asignarle un color."
    },
    {
        pregunta: "¿Cómo puedo editar o eliminar una materia?",
        respuesta: "En la tabla de materias puedes localizar la materia que deseas modificar o eliminar y utilizar las opciones disponibles para administrarla."
    },
    {
        pregunta: "¿Cómo registro los grados?",
        respuesta: "En la sección de grados selecciona Nuevo grado y escribe el nombre correspondiente. Después puedes configurar su malla curricular para continuar con la organización académica."
    },
    {
        pregunta: "¿Cómo asigno materias a los grados?",
        respuesta: "Ingresa a la malla curricular del grado y agrega las materias correspondientes junto con la cantidad de horas semanales que debe recibir cada una. Cuando termines, guarda la configuración."
    },
    {
        pregunta: "¿Puedo copiar la malla curricular de otro grado?",
        respuesta: "¡Sí! Al configurar la malla curricular puedes copiar el currículo de otro grado, lo que facilita la configuración cuando varios cursos comparten las mismas materias."
    },

    // ─────────────── PROFESORES ───────────────
    {
        pregunta: "¿Cómo registro un profesor?",
        respuesta: "En la sección de profesores selecciona Nuevo profesor. Ingresa su nombre y la cantidad de horas semanales que tiene disponibles. Después podrás configurar las materias que enseña y sus demás condiciones."
    },
    {
        pregunta: "¿Cómo asigno materias a un profesor?",
        respuesta: "Al configurar un profesor puedes seleccionar las materias que está capacitado para enseñar. Esta información ayuda al sistema a distribuir correctamente las clases."
    },
    {
        pregunta: "¿Cómo configuro la disponibilidad de un profesor?",
        respuesta: "En la configuración del profesor puedes seleccionar los bloques horarios en los que no está disponible. También puedes establecer un límite de horas por día."
    },
    {
        pregunta: "¿Qué significan las reglas por grado de un profesor?",
        respuesta: "Puedes establecer tres condiciones para cada grado: Podrá, cuando el profesor puede impartir clases allí; Deberá, cuando debe impartirlas; y No impartirá, cuando no puede dar clases en ese grado."
    },

    // ─────────────── PREFERENCIAS ───────────────
    {
        pregunta: "¿Cómo configuro las preferencias del horario?",
        respuesta: "En la sección de preferencias puedes establecer condiciones para grupos, materias o profesores. Por ejemplo, puedes solicitar que una materia tenga dos horas agrupadas, limitarla a una hora diaria o evitar que sus horas sean consecutivas."
    },
    {
        pregunta: "¿Puedo evitar que una materia se repita varias veces en un día?",
        respuesta: "Sí. Entre las preferencias generales puedes configurar que se evite repetir una misma materia más de una vez al día."
    },
    {
        pregunta: "¿Qué otras preferencias puedo configurar?",
        respuesta: "Puedes establecer condiciones como agrupar dos horas de una materia, evitar tres horas consecutivas, programar reuniones de área y evitar jornadas sin descanso, entre otras opciones."
    },

    // ─────────────── GENERACIÓN Y ADMINISTRACIÓN ───────────────
    {
        pregunta: "¿Cómo genero un horario automáticamente?",
        respuesta: "Cuando hayas configurado la estructura, materias, grados, profesores y preferencias, ingresa a la fase de generación y selecciona Generar horario. El sistema organizará las clases teniendo en cuenta las condiciones configuradas."
    },
    {
        pregunta: "¿Qué hago si el sistema no puede cumplir todas las condiciones?",
        respuesta: "Después de generar el horario, el sistema puede mostrar advertencias sobre las condiciones que no logró cumplir. Revisa esas observaciones y ajusta la configuración si es necesario."
    },
    {
        pregunta: "¿Puedo volver a generar un horario?",
        respuesta: "Sí. Puedes volver a generar el horario después de modificar la configuración. Ten presente que generar nuevamente reemplaza el horario actual."
    },
    {
        pregunta: "¿Cómo puedo editar un horario manualmente?",
        respuesta: "Después de generar el horario puedes realizar ajustes manuales para organizar las clases según las necesidades de la institución."
    },
    {
        pregunta: "¿Cómo puedo consultar los horarios?",
        respuesta: "Puedes revisar los horarios desde diferentes vistas: por grado, en una vista general o por profesor. Esto permite consultar la distribución de las clases desde distintas perspectivas."
    },

    // ─────────────── EXPORTACIÓN ───────────────
    {
        pregunta: "¿Cómo puedo descargar los horarios?",
        respuesta: "Puedes exportar los horarios utilizando el icono de descarga o desde la fase 6 del asistente. El sistema permite generar archivos PDF y Excel."
    },
    {
        pregunta: "¿Qué información incluyen los archivos PDF?",
        respuesta: "La exportación en PDF genera tres archivos: horarios por grado, horario general y horarios por profesor."
    },
    {
        pregunta: "¿Qué información incluye el archivo Excel?",
        respuesta: "El archivo Excel contiene hojas separadas para los horarios por grado, por profesor y el horario general."
    },
    {
        pregunta: "¿Puedo personalizar la exportación?",
        respuesta: "Sí. Antes de exportar puedes configurar opciones como utilizar abreviaturas, ocultar los colores y ocultar los nombres de los profesores."
    },

    // ─────────────── OTRAS FUNCIONES ───────────────
    {
        pregunta: "¿Cómo cambio el idioma de la aplicación?",
        respuesta: "Puedes cambiar el idioma desde las opciones disponibles en la aplicación. HorariosACA permite utilizar español e inglés."
    },
    {
        pregunta: "¿Cómo puedo contactar con soporte?",
        respuesta: "Puedes comunicarte con el equipo de HorariosACA mediante WhatsApp, correo electrónico o el formulario de contacto. También puedes utilizar los botones de contacto disponibles en este asistente."
    },
    {
        pregunta: "¿Dónde puedo consultar los términos y condiciones?",
        respuesta: "Puedes encontrar los Términos y Condiciones en el pie de página de HorariosACA."
    },

        // ─────────────── PLANES BÁSICO Y PREMIUM ───────────────
    {
        pregunta: "¿Qué planes ofrece HorariosACA?",
        respuesta: "HorariosACA cuenta con dos planes: Básico y Premium. Ambos permiten configurar información académica, consultar horarios y exportar archivos. Premium también habilita la generación automática y la edición manual de horarios."
    },
    {
        pregunta: "¿Cuál es la diferencia entre Básico y Premium?",
        respuesta: "El plan Básico permite registrar materias, grados, profesores, configurar preferencias, consultar horarios y exportarlos. El plan Premium incluye todas estas funciones y además permite generar horarios automáticamente y editarlos manualmente."
    },
    {
        pregunta: "¿Qué beneficios tiene Premium?",
        respuesta: "Con Premium puedes utilizar dos funcionalidades adicionales: generar horarios automáticamente mediante el sistema y editar manualmente los horarios sobre una cuadrícula."
    },
    {
        pregunta: "¿Cómo puedo obtener Premium?",
        respuesta: "Puedes ingresar a la sección Planes de HorariosACA y activar el plan Premium desde allí. En esta versión del proyecto la activación es simulada, por lo que no se realiza un cobro real."
    },
    {
        pregunta: "¿Premium tiene costo?",
        respuesta: "El proyecto contempla los planes Básico y Premium, pero actualmente no cuenta con una pasarela de pago real. La activación de Premium es simulada."
    },
    {
        pregunta: "¿Puedo volver al plan Básico?",
        respuesta: "Sí. Puedes desactivar Premium desde la sección Planes. Al hacerlo, tu cuenta vuelve a tener las restricciones del plan Básico."
    },
    {
        pregunta: "¿Puedo generar horarios con el plan Básico?",
        respuesta: "No. La generación automática de horarios es una funcionalidad exclusiva del plan Premium."
    },
    {
        pregunta: "¿Puedo editar horarios manualmente con el plan Básico?",
        respuesta: "No. El editor manual de horarios requiere el plan Premium. Con el plan Básico puedes consultar y exportar los horarios disponibles."
    },
    {
        pregunta: "¿Necesito Premium para exportar horarios?",
        respuesta: "No. La exportación a PDF y Excel está disponible también para los usuarios del plan Básico."
    },
    {
        pregunta: "¿Necesito Premium para registrar profesores y materias?",
        respuesta: "No. Puedes registrar materias, grados y profesores, además de configurar sus características, utilizando el plan Básico."
    },

    // ─────────────── BORRADORES Y PAPELERA ───────────────
    {
        pregunta: "¿Qué es la papelera?",
        respuesta: "La papelera almacena los horarios que has eliminado mediante el borrado temporal. Desde allí puedes gestionar los elementos eliminados."
    },
    {
        pregunta: "¿Puedo recuperar un horario eliminado?",
        respuesta: "Sí. Los horarios enviados a la papelera pueden restaurarse para volver a utilizarlos."
    },
    {
        pregunta: "¿Puedo eliminar definitivamente un horario?",
        respuesta: "Sí. Desde la papelera puedes eliminar definitivamente los horarios que ya no necesitas. Ten presente que esta acción no permite recuperarlos."
    },
    {
        pregunta: "¿Qué es un borrador?",
        respuesta: "Un borrador es un horario que todavía no has terminado de configurar. HorariosACA permite guardar estos avances para continuar trabajando posteriormente."
    },
    {
        pregunta: "¿Puedo duplicar un horario?",
        respuesta: "Sí. Puedes duplicar un horario completo, incluyendo profesores, materias, grados, mallas curriculares, disponibilidad, preferencias y el horario generado. La copia es independiente del original."
    },
    {
        pregunta: "¿Si modifico un horario duplicado se modifica el original?",
        respuesta: "No. Cada duplicado es independiente y tiene sus propios registros. Los cambios realizados en la copia no afectan al horario original."
    },

    // ─────────────── ADMINISTRACIÓN DE CUENTA ───────────────
    {
        pregunta: "¿Cómo puedo consultar mi perfil?",
        respuesta: "Puedes consultar la información de tu cuenta desde las opciones de configuración del perfil. Allí se encuentra información como tu nombre, correo electrónico y fecha de registro."
    },
    {
        pregunta: "¿Cuánto dura mi sesión?",
        respuesta: "La sesión de HorariosACA tiene una duración configurada de 24 horas. Después de ese tiempo tendrás que iniciar sesión nuevamente."
    },
];

function SupportWidget() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
    const [mensajes, setMensajes] = useState([
        {
            tipo: 'bot',
            texto: '¡Hola! 👋 Soy el asistente de HorariosACA. ¿En qué puedo ayudarte?'
        }
    ]);
    const [entrada, setEntrada] = useState('');

    const [mostrarPreguntas, setMostrarPreguntas] = useState(true);

    const mensajesRef = useRef(null);

const responderPregunta = (preguntaSeleccionada) => {
    const consulta = preguntasFrecuentes.find(
        item => item.pregunta === preguntaSeleccionada
    );

    if (consulta) {
        setMensajes(prev => [
            ...prev,
            { tipo: 'usuario', texto: preguntaSeleccionada },
            { tipo: 'bot', texto: consulta.respuesta }
        ]);
    }
};

// Reiniciar conversación
const reiniciarChat = () => {
    setMensajes([
        {
            tipo: 'bot',
            texto: '¡Hola! 👋 Soy el asistente de HorariosACA. ¿En qué puedo ayudarte?'
        }
    ]);

    setEntrada('');
};


    useEffect(() => {
    if (mensajesRef.current) {
        mensajesRef.current.scrollTop = mensajesRef.current.scrollHeight;
    }
}, [mensajes]);

    const enviarMensaje = () => {
    const texto = entrada.trim();

    if (!texto) return;

    setMensajes(prev => [
        ...prev,
        { tipo: 'usuario', texto: texto }
    ]);

    const textoNormalizado = texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[¿?¡!.,]/g, "")
        .trim();

    const palabrasClave = [
        {
            palabras: ["plan basico", "basico", "que incluye el basico", "funciones basicas"],
            pregunta: "¿Cuál es la diferencia entre Básico y Premium?"
        },
        {
            palabras: ["plan premium", "premium", "beneficios premium"],
            pregunta: "¿Qué beneficios tiene Premium?"
        },
        {
            palabras: ["docente", "agregar docente", "crear docente", "registrar docente", "nuevo docente"],
            pregunta: "¿Cómo registro un profesor?"
        },
        {
            palabras: ["recuperar horario", "restaurar horario", "horario eliminado"],
            pregunta: "¿Puedo recuperar un horario eliminado?"
        }
    ];

    const coincidencia = palabrasClave.find(grupo =>
        grupo.palabras.some(palabra => textoNormalizado.includes(palabra))
    );

    const consulta = coincidencia
        ? preguntasFrecuentes.find(item => item.pregunta === coincidencia.pregunta)
        : preguntasFrecuentes.find(item => {
            const preguntaNormalizada = item.pregunta
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .replace(/[¿?¡!.,]/g, "")
                .trim();

            return textoNormalizado.includes(preguntaNormalizada);
        });

    if (consulta) {
        setTimeout(() => {
            setMensajes(prev => [
                ...prev,
                { tipo: 'bot', texto: consulta.respuesta }
            ]);
        }, 500);
    } else {
        setTimeout(() => {
            setMensajes(prev => [
                ...prev,
                {
                    tipo: 'bot',
                    texto: 'No encontré una respuesta exacta a tu pregunta. Puedes seleccionar una de las preguntas frecuentes o contactar a nuestro equipo de soporte para recibir ayuda. 😊'
                }
            ]);
        }, 500);
    }

    setEntrada('');
};

    const manejarEnter = (e) => {
    if (e.key === 'Enter') {
        enviarMensaje();
    }
};

  return (
    <div className="support-wrapper">
      {open && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div className="chatbot-title">
    <span>🤖 Asistente de HorariosACA</span>
    <small>Estamos aquí para ayudarte</small>
</div>

            <div className="chatbot-header-buttons">
    <button
        onClick={reiniciarChat}
        title="Reiniciar conversación"
    >
        ↻
    </button>

    <button
        onClick={() => setOpen(false)}
        title="Cerrar chat"
    >
        ✕
    </button>
</div>
          </div>

          <div className="chatbot-messages" ref={mensajesRef}>

    {mensajes.map((mensaje, index) => (
    <div
        key={index}
        className={`chat-message ${mensaje.tipo}`}
        
    >
        {mensaje.texto}
    </div>
))}

       

    {mostrarPreguntas && (
    <div className="chatbot-faq" >
        {preguntasFrecuentes.map((item, index) => (
            <button
                key={index}
                className="faq-button"
                onClick={() => responderPregunta(item.pregunta)}
            >
                {item.pregunta}
            </button>
        ))}
    </div>
)}

    </div>

     <button
    className="chatbot-suggestions-toggle"
    onClick={() => setMostrarPreguntas(prev => !prev)}
>
    {mostrarPreguntas ? "❌ Ocultar preguntas" : "💡 Ver preguntas sugeridas"}
</button>
    
              <div className="chatbot-input">
            <input
              type="text"
              placeholder="Escribe tu pregunta..."
              value={entrada}
              onChange={(e) => setEntrada(e.target.value)}
              onKeyDown={manejarEnter}
            />

            <button onClick={enviarMensaje}>
              ➤
            </button>
          </div>

        </div>
      )}

      {open && (
        <div className="support-options">
          <a
            href="https://wa.me/573218878123"
            target="_blank"
            rel="noopener noreferrer"
            className="support-item whatsapp"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-11.7 8.38 8.38 0 0 1 3.8.9L21 3z" />
            </svg>
            <span>{t("support_whatsapp")}</span>
          </a>
          <a
            href="mailto:soporte@horariosaca.com"
            className="support-item email"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            <span>{t("support_email_btn")}</span>
          </a>
        </div>
      )}

      <button className="main-support-btn" onClick={() => setOpen((o) => !o)}>
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
        <span className="support-label">{t("support_help_btn")}</span>
      </button>
    </div>
  );
}

export default SupportWidget;
