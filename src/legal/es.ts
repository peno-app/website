import type { PrivacyCopy, SupportCopy } from '../legal';

export const privacyEs: PrivacyCopy = {
  metaTitle: 'Política de privacidad — Peno',
  metaDescription:
    'Cómo trata Peno tus datos: tus proyectos, chats y sesiones permanecen en tu dispositivo. Sin cuenta, sin seguimiento y sin recopilación de código.',
  eyebrow: 'Legal',
  title: 'Política de privacidad',
  updated: 'Última actualización: 28 de diciembre de 2026',
  intro:
    'Peno es un espacio de trabajo local de programación con IA. Esta política explica, en lenguaje claro, qué datos están implicados cuando usas las apps de Peno y este sitio web.',
  summaryTitle: 'En resumen',
  summary: [
    'Sin cuenta de Peno. No hace falta registrarse.',
    'Tus proyectos, chats, sesiones y credenciales permanecen en tus dispositivos.',
    'No recopilamos, vendemos ni compartimos tus datos personales.',
  ],
  sections: [
    {
      heading: 'Datos en tu dispositivo',
      paragraphs: [
        'Los proyectos, sesiones, borradores, aprobaciones, ajustes y credenciales de los agentes se guardan localmente en tu dispositivo. No se suben a Peno.',
        'Cuando usas agentes de terceros como Claude Code, Codex o Pi, esos servicios procesan tus solicitudes conforme a sus propios términos y políticas de privacidad.',
      ],
    },
    {
      heading: 'Control remoto desde tu móvil',
      paragraphs: [
        'El emparejamiento usa un código QR y una conexión cifrada de extremo a extremo. Los prompts, el contenido de las sesiones y las aprobaciones se cifran entre tus dispositivos. Si se usa el relé oficial, solo reenvía tráfico cifrado y no almacena ni lee el contenido de las sesiones.',
        'Solo pueden conectarse los dispositivos emparejados que apruebes, y tú eliges qué sesiones compartir. Puedes desemparejar en cualquier momento desde Ajustes.',
      ],
    },
    {
      heading: 'Solicitudes de red',
      paragraphs: [
        'La app comprueba y descarga actualizaciones desde GitHub Releases, y obtiene el uso de los planes de los proveedores de agentes con los que has iniciado sesión usando credenciales guardadas localmente. Estas solicitudes van únicamente al servicio correspondiente.',
      ],
    },
    {
      heading: 'Este sitio web',
      paragraphs: [
        'Este sitio web no tiene cuentas, anuncios ni cookies de seguimiento. Nuestro proveedor de alojamiento (Cloudflare) puede procesar registros técnicos estándar como la dirección IP, el tipo de navegador y las marcas de tiempo para servir y proteger el sitio. Los enlaces de descarga apuntan a GitHub.',
      ],
    },
    {
      heading: 'Cambios en esta política',
      paragraphs: [
        'Si esta política cambia, la versión actualizada se publicará en esta página con una nueva fecha.',
      ],
    },
  ],
  contactTitle: 'Contacto',
  contactBody: '¿Preguntas sobre privacidad? Escríbenos a',
  contactLinkLabel: 'hi@peno.app',
  helpText: '¿Necesitas ayuda con la app? Visita',
  helpCta: 'Soporte',
};

export const supportEs: SupportCopy = {
  metaTitle: 'Soporte — Peno',
  metaDescription:
    'Contacta con el equipo de Peno por correo en hi@peno.app, informa de problemas en GitHub y encuentra respuestas rápidas a preguntas frecuentes.',
  eyebrow: 'Soporte',
  title: '¿En qué podemos ayudarte?',
  intro:
    '¿Preguntas, comentarios o algo que no funciona? Escríbenos o abre un issue en GitHub. También puedes consultar las respuestas rápidas de abajo.',
  contactTitle: 'Escríbenos',
  contactBody: 'Para preguntas sobre privacidad, facturación, App Store o generales, escríbenos a',
  contactEmail: 'hi@peno.app',
  issuesTitle: 'Informar de un error o pedir una función',
  issuesBody:
    'Abre un issue en GitHub. Incluir tu versión de Peno, la versión del sistema operativo y los pasos para reproducirlo nos ayuda a arreglarlo más rápido.',
  issuesCta: 'Abrir un issue en GitHub',
  faqTitle: 'Respuestas rápidas',
  faq: [
    {
      question: '¿Qué plataformas admite Peno?',
      answer:
        'Peno es una app nativa de escritorio para macOS con una app Android para control remoto, y una app iOS actualmente en beta en TestFlight. Consulta el menú de descargas de la página de inicio para las últimas versiones de escritorio.',
    },
    {
      question: 'Peno no encuentra mi agente. ¿Qué hago?',
      answer:
        'Instala e inicia sesión en el agente en tu terminal primero (por ejemplo, claude o codex). Luego abre Ajustes → Agentes en Peno y haz clic en Volver a escanear.',
    },
    {
      question: '¿Por qué no se conecta mi móvil?',
      answer:
        'Asegúrate de que tu Mac esté activo y la conexión remota esté activada en Ajustes, y vuelve a emparejar con el código QR. Si la red local está bloqueada, elige otra ruta de conexión. Solo las sesiones que piden confirmación antes de ejecutar herramientas pueden controlarse desde un móvil.',
    },
    {
      question: '¿Cómo actualizo Peno?',
      answer:
        'Peno comprueba si hay actualizaciones automáticamente. También puedes descargar la última versión desde GitHub Releases.',
    },
    {
      question: '¿Se sube mi código a Peno?',
      answer:
        'No. Los proyectos, chats, sesiones y credenciales permanecen en tu dispositivo. Lee la Política de privacidad para más detalles.',
    },
  ],
  resourcesTitle: 'Enlaces',
  links: {
    privacy: 'Política de privacidad',
    releases: 'GitHub Releases',
    repo: 'Repositorio de GitHub',
  },
};
