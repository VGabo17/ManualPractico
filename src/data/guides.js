/**
 * Centro de Guías Gratuitas — 12 guías originales estructuradas.
 * Incluye paso a paso, tabla de referencia/límites y producto recomendado.
 */

export const GUIDE_CATEGORIES = [
  'Todas',
  'Streaming',
  'IA sin tarjeta',
  'Creadores',
  'Programas y educación',
  'Pagos digitales',
  'Gmail y almacenamiento',
  'Favoritas',
];

export const GUIDES = [
  {
    slug: 'como-pagar-gemini-desde-venezuela-sin-tarjeta',
    title: 'Cómo acceder a IA avanzada desde Venezuela sin tarjeta internacional',
    category: 'IA sin tarjeta',
    readTime: '5 min',
    date: 'Dic 2026',
    excerpt:
      'Opciones seguras para activar asistentes de inteligencia artificial pagando en bolívares a tasa BCV o USDT sin depender de bancos extranjeros.',
    recommendedSlug: 'gemini-plus',
    steps: [
      {
        title: 'Define qué tipo de tareas vas a resolver',
        detail:
          'Si solo redactas correos o resumes PDFs ocasionalmente, un plan base puede bastar. Si usas IA a diario para estudiar, programar o crear contenido, conviene un acceso Plus con mayor límite.',
      },
      {
        title: 'Verifica la tasa oficial antes de pagar',
        detail:
          'Consulta la tasa BCV del día en nuestra Calculadora Multimoneda para calcular exactamente el equivalente en bolívares o compara si te conviene pagar con USDT en Binance Pay.',
      },
      {
        title: 'Elige un proveedor con garantía documentada',
        detail:
          'Evita transferir a cuentas sin historial. Asegúrate de recibir número de orden, instrucciones claras y canal de soporte para reposición o corrección durante el periodo contratado.',
      },
      {
        title: 'Activa y prueba en tu dispositivo habitual',
        detail:
          'Inicia sesión siguiendo la guía recibida y comprueba el acceso desde web o app móvil antes de cerrar tu solicitud de verificación.',
      },
    ],
    table: {
      title: 'Comparativa rápida de acceso a IA',
      headers: ['Modalidad', 'Tarjeta internacional', 'Moneda local', 'Soporte en español'],
      rows: [
        ['Suscripción directa', 'Sí, obligatoria', 'No', 'Limitado'],
        ['Vendedor informal', 'No', 'A veces', 'No garantizado'],
        ['ManualPráctico', 'No requerida', 'Bs. BCV / USDT / Bre-B', '24h (Manu IA + equipo)'],
      ],
    },
  },
  {
    slug: 'guia-bcv-pagos-digitales-colombia-venezuela',
    title: 'Entiende la tasa BCV y cómo calcular tus pagos digitales sin perder dinero',
    category: 'Pagos digitales',
    readTime: '4 min',
    date: 'Dic 2026',
    excerpt:
      'Aprende a verificar la tasa oficial antes de transferir por Pago Móvil y compara comisiones con PayPal y Binance Pay.',
    recommendedSlug: 'curso-metodo-200x',
    steps: [
      {
        title: 'Consulta la tasa oficial publicada',
        detail:
          'La tasa BCV se actualiza los días hábiles bancarios. Nunca tomes capturas viejas de grupos de mensajería para hacer una transferencia.',
      },
      {
        title: 'Multiplica el monto base en USD por la tasa vigente',
        detail:
          'En Pago Móvil, envía el monto exacto con dos decimales para agilizar la conciliación automática del comprobante.',
      },
      {
        title: 'Compara comisiones antes de usar PayPal',
        detail:
          'PayPal descuenta un porcentaje más un cargo fijo por transacción internacional. Usa la fórmula inversa si el receptor debe recibir el monto neto exacto.',
      },
    ],
    table: {
      title: 'Referencia de métodos frecuentes en Latam',
      headers: ['Método', 'Comisión típica', 'Tiempo de acreditación', 'Moneda'],
      rows: [
        ['Pago Móvil (BCV)', 'Mínima bancaria', 'Inmediato', 'VES'],
        ['Binance Pay', '0% entre usuarios', 'Inmediato', 'USDT'],
        ['Bre-B (Colombia)', 'Sin costo usuario', 'Inmediato', 'COP'],
        ['PayPal', '~5.4% + $0.30', 'Inmediato', 'USD'],
      ],
    },
  },
  {
    slug: 'canva-pro-vs-gratis-para-emprendedores',
    title: 'Canva Pro vs. versión gratuita: ¿cuándo realmente vale la pena dar el salto?',
    category: 'Creadores',
    readTime: '6 min',
    date: 'Dic 2026',
    excerpt:
      'Tabla comparativa de funciones clave, ahorro de tiempo en campañas semanales y errores frecuentes al diseñar para redes.',
    recommendedSlug: 'canva-pro',
    steps: [
      {
        title: 'Identifica cuánto tiempo pierdes buscando recursos libres',
        detail:
          'Si cada publicación te toma más de 30 minutos recortando fondos o reemplazando elementos de pago, el plan Pro te ahorra horas cada semana.',
      },
      {
        title: 'Configura tu kit de marca desde el primer día',
        detail:
          'Guarda tus colores hexadecimales, tipografías y logo para mantener coherencia visual entre historias, banners y catálogos PDF.',
      },
      {
        title: 'Usa el redimensionado mágico',
        detail:
          'Diseña una pieza cuadrada para Instagram y adáptala en un clic a formato vertical para Stories o TikTok sin rehacer el diseño.',
      },
    ],
    table: {
      title: 'Diferencias clave entre planes',
      headers: ['Función', 'Canva Gratis', 'Canva Pro'],
      rows: [
        ['Quitafondos en 1 clic', 'No incluido', 'Ilimitado'],
        ['Redimensionado automático', 'No incluido', 'Incluido'],
        ['Fuentes y fotos premium', 'Limitadas (marca de agua)', 'Acceso completo'],
        ['Kit de marca', 'Básico (1 paleta)', 'Múltiples kits'],
      ],
    },
  },
  {
    slug: 'streaming-smart-tv-evitar-codigos-hogar',
    title: 'Consejos para usar plataformas de streaming en Smart TV sin bloqueos de sesión',
    category: 'Streaming',
    readTime: '4 min',
    date: 'Nov 2026',
    excerpt:
      'Buenas prácticas de inicio de sesión, gestión de perfiles con PIN y qué revisar si tu televisor solicita confirmación.',
    recommendedSlug: 'disney-plus',
    steps: [
      {
        title: 'Actualiza siempre la app oficial',
        detail:
          'Los errores de reproducción en Smart TV suelen deberse a versiones antiguas de la aplicación o caché acumulado.',
      },
      {
        title: 'Respeta tu perfil asignado',
        detail:
          'Utiliza únicamente el perfil indicado en tu Bóveda digital y no modifiques contraseñas ni correos para conservar tu garantía de reposición.',
      },
      {
        title: 'Reinicia red si aparece código de verificación',
        detail:
          'Si tu proveedor de internet cambia tu dirección IP, contacta a soporte con el código en pantalla y te ayudaremos a validarlo.',
      },
    ],
    table: {
      title: 'Recomendaciones por velocidad de internet',
      headers: ['Calidad', 'Mínimo recomendado', 'Ideal para'],
      rows: [
        ['HD (720p)', '5 Mbps', 'Teléfonos y tablets'],
        ['Full HD (1080p)', '10 Mbps', 'Laptops y TV 43"'],
        ['4K Ultra HD', '25 Mbps', 'Smart TV 55"+'],
      ],
    },
  },
  {
    slug: 'capcut-pro-subtitulos-reels-virales',
    title: 'Guía rápida de subtítulos dinámicos en CapCut para retener más audiencia',
    category: 'Creadores',
    readTime: '5 min',
    date: 'Nov 2026',
    excerpt:
      'Configuración recomendada de tipografía, ritmo y exportación 1080p para videos cortos en Instagram Reels, Shorts y TikTok.',
    recommendedSlug: 'capcut-pro',
    steps: [
      {
        title: 'Genera subtítulos automáticos en español',
        detail:
          'Importa tu clip limpio, entra en Texto > Subtítulos automáticos y corrige cualquier nombre propio antes de aplicar el estilo.',
      },
      {
        title: 'Usa contraste alto y ubicación segura',
        detail:
          'Mantén los subtítulos en el tercio central-inferior para que no queden tapados por la descripción ni los botones de la app.',
      },
      {
        title: 'Exporta en 1080p a 30 o 60 fps',
        detail:
          'Evita subir archivos sobre-comprimidos. Con 1080p y bitrate recomendado obtendrás nitidez sin penalizar el tiempo de carga.',
      },
    ],
    table: {
      title: 'Ajustes ideales de exportación',
      headers: ['Plataforma', 'Resolución', 'Cuadros por segundo', 'Relación'],
      rows: [
        ['Instagram Reels', '1080 x 1920', '30 / 60 fps', '9:16'],
        ['TikTok', '1080 x 1920', '30 fps', '9:16'],
        ['YouTube Shorts', '1080 x 1920', '60 fps', '9:16'],
      ],
    },
  },
  {
    slug: 'liberar-espacio-gmail-google-drive-sin-borrar-fotos',
    title: 'Cómo liberar espacio en Gmail y Drive en 10 minutos sin perder archivos clave',
    category: 'Gmail y almacenamiento',
    readTime: '5 min',
    date: 'Nov 2026',
    excerpt:
      'Filtros exactos para encontrar correos pesados, limpiar la papelera oculta y organizar copias de respaldo sin borrar recuerdos.',
    recommendedSlug: 'gemini-plus',
    steps: [
      {
        title: 'Filtra correos con adjuntos grandes en Gmail',
        detail:
          'Escribe has:attachment larger:10M en el buscador de Gmail para ver al instante qué mensajes consumen más megabytes.',
      },
      {
        title: 'Revisa la papelera y correos en Spam',
        detail:
          'Borrar correos no libera espacio real hasta que vacías la Papelera de Gmail y también la de Google Drive.',
      },
      {
        title: 'Ordena videos duplicados en Google Drive',
        detail:
          'Haz clic en Almacenamiento dentro de Drive para ordenar todos tus archivos de mayor a menor tamaño.',
      },
    ],
    table: {
      title: 'Filtros útiles de búsqueda en Gmail',
      headers: ['Comando', 'Qué encuentra'],
      rows: [
        ['larger:10M', 'Correos mayores a 10 MB'],
        ['has:attachment older_than:2y', 'Adjuntos de hace más de 2 años'],
        ['category:promotions', 'Boletines y publicidad acumulativa'],
      ],
    },
  },
  {
    slug: 'figma-para-principiantes-prototipos-rapidos',
    title: 'Primeros pasos en Figma: cómo armar un prototipo profesional sin ser experto',
    category: 'Programas y educación',
    readTime: '6 min',
    date: 'Nov 2026',
    excerpt:
      'Estructura básica de frames, auto-layout y componentes reutilizables para diseñar interfaces web y móviles.',
    recommendedSlug: 'figma-pro',
    steps: [
      {
        title: 'Trabaja siempre dentro de Frames',
        detail:
          'Usa la tecla F y selecciona tamaños reales como iPhone o Desktop para que tu diseño escale con coherencia.',
      },
      {
        title: 'Activa Auto Layout para botones y tarjetas',
        detail:
          'Con Shift + A evitas alinear elementos a ojo y tus botones crecerán automáticamente cuando cambies el texto.',
      },
      {
        title: 'Crea estilos de color y texto',
        detail:
          'Centralizar tu paleta y tipografía te permitirá hacer cambios globales en segundos antes de mostrar el prototipo al cliente.',
      },
    ],
    table: {
      title: 'Atajos esenciales de Figma',
      headers: ['Atajo', 'Acción'],
      rows: [
        ['F', 'Crear Frame'],
        ['Shift + A', 'Agregar Auto Layout'],
        ['Ctrl/Cmd + Alt + K', 'Convertir en Componente'],
      ],
    },
  },
  {
    slug: 'como-usar-binance-pay-usdt-compras-digitales',
    title: 'Cómo pagar servicios digitales con Binance Pay (USDT) sin comisiones extra',
    category: 'Pagos digitales',
    readTime: '4 min',
    date: 'Oct 2026',
    excerpt:
      'Paso a paso seguro para enviar USDT mediante Pay ID, verificar el destinatario y guardar el comprobante exacto.',
    recommendedSlug: 'curso-metodo-200x',
    steps: [
      {
        title: 'Asegúrate de tener saldo en tu billetera de Fondos',
        detail:
          'Si tus USDT están en Spot, transfiérelos internamente a Fondos sin costo antes de abrir Binance Pay.',
      },
      {
        title: 'Verifica el Pay ID y el alias',
        detail:
          'Antes de confirmar con tu código 2FA, revisa que el nombre del comercio coincida exactamente con el mostrado en el checkout.',
      },
      {
        title: 'Copia el Order ID del recibo',
        detail:
          'Ese identificador permite validar tu operación en cuestión de minutos y dejar trazabilidad en tu Bóveda.',
      },
    ],
    table: {
      title: 'Binance Pay vs. Red TRC20',
      headers: ['Criterio', 'Binance Pay', 'Transferencia TRC20'],
      rows: [
        ['Comisión', '0 USDT', 'Variable (~1 USDT)'],
        ['Velocidad', 'Segundos', '1–3 minutos'],
        ['Riesgo de red equivocada', 'Nulo', 'Medio si no revisas'],
      ],
    },
  },
  {
    slug: 'autodesk-autocad-guia-instalacion-oficial',
    title: 'Cómo instalar AutoCAD de forma segura desde canales oficiales sin archivos riesgosos',
    category: 'Programas y educación',
    readTime: '5 min',
    date: 'Oct 2026',
    excerpt:
      'Por qué nunca debes descargar ejecutables modificados y qué requisitos mínimos revisar en Windows o macOS.',
    recommendedSlug: 'autodesk-suite',
    steps: [
      {
        title: 'Revisa los requisitos de RAM y disco',
        detail:
          'Para trabajar fluido en planos 2D/3D básicos se recomienda un mínimo de 8 GB de RAM y 10 GB libres en SSD.',
      },
      {
        title: 'Descarga únicamente del portal oficial de Autodesk',
        detail:
          'Los instaladores modificados de terceros suelen incluir malware o dañar librerías del sistema.',
      },
      {
        title: 'Activa tu sesión con el correo vinculado',
        detail:
          'Una vez finalizada la instalación, inicia sesión en la aplicación con la licencia activada y verifica la fecha de vigencia.',
      },
    ],
    table: {
      title: 'Requisitos sugeridos para CAD',
      headers: ['Componente', 'Mínimo', 'Recomendado'],
      rows: [
        ['RAM', '8 GB', '16 GB'],
        ['Almacenamiento', '10 GB SSD', '20 GB+ SSD'],
        ['Sistema', 'Windows 10/11 o macOS', '64 bits actualizado'],
      ],
    },
  },
  {
    slug: 'prompts-ia-crear-contenido-redes-en-minutos',
    title: 'Estructura de prompts prácticos para planificar un mes de contenido con IA',
    category: 'IA sin tarjeta',
    readTime: '5 min',
    date: 'Oct 2026',
    excerpt:
      'Aprende la fórmula Rol + Contexto + Formato + Restricción para obtener guiones útiles y evitar textos genéricos.',
    recommendedSlug: 'gemini-plus',
    steps: [
      {
        title: 'Asigna un rol claro y específico',
        detail:
          'En lugar de pedir "dame ideas", indica: "Actúa como estratega de contenido para emprendedores en Latinoamérica".',
      },
      {
        title: 'Define formato y longitud exacta',
        detail:
          'Pide tablas, guiones de 30 segundos o listas de 5 ganchos con menos de 12 palabras para resultados listos para publicar.',
      },
      {
        title: 'Itera sobre un solo objetivo por mensaje',
        detail:
          'Primero valida los temas, luego solicita los ganchos y por último redacta el llamado a la acción.',
      },
    ],
    table: {
      title: 'Bloques de un buen prompt',
      headers: ['Bloque', 'Ejemplo rápido'],
      rows: [
        ['Rol', 'Editor senior de videos cortos'],
        ['Contexto', 'Tienda de software digital para Latam'],
        ['Formato', 'Tabla con gancho, desarrollo y CTA'],
      ],
    },
  },
  {
    slug: 'prime-video-disney-max-comparativa-latam',
    title: 'Prime Video, Disney+ o Max: cómo elegir el catálogo ideal según lo que ves',
    category: 'Streaming',
    readTime: '4 min',
    date: 'Sep 2026',
    excerpt:
      'Compara fortalezas de cada plataforma para decidir si te conviene una sola o alternar meses según estrenos.',
    recommendedSlug: 'prime-video',
    steps: [
      {
        title: 'Revisa qué tipo de contenido consumes más',
        detail:
          'Si ves películas y series originales variadas a bajo costo, Prime Video destaca. Para familia y sagas icónicas, Disney+. Para drama de prestigio, Max.',
      },
      {
        title: 'Evita pagar varias a la vez sin usarlas',
        detail:
          'Alternar planes de 1 mes te permite ver tus series favoritas sin mantener suscripciones olvidadas.',
      },
    ],
    table: {
      title: 'Resumen rápido de catálogos',
      headers: ['Plataforma', 'Punto fuerte', 'Audiencia principal'],
      rows: [
        ['Prime Video', 'Precio accesible y originales', 'Todo público'],
        ['Disney+', 'Pixar, Marvel, Star Wars', 'Familias y fans'],
        ['Max (HBO)', 'Series premiadas y cine', 'Jóvenes y adultos'],
      ],
    },
  },
  {
    slug: 'optimizar-correos-respaldos-emprendedores-gmail',
    title: 'Cómo organizar Gmail con etiquetas y filtros automáticos para no perder comprobantes',
    category: 'Gmail y almacenamiento',
    readTime: '4 min',
    date: 'Sep 2026',
    excerpt:
      'Crea carpetas inteligentes para facturas, claves de acceso y pedidos digitales en menos de cinco minutos.',
    recommendedSlug: 'duolingo-super',
    steps: [
      {
        title: 'Crea una etiqueta llamada "Compras Digitales"',
        detail:
          'Así tendrás en un solo lugar todos tus folios, comprobantes y correos de activación.',
      },
      {
        title: 'Configura un filtro automático por palabra clave',
        detail:
          'En Ajustes > Filtros, añade términos como "comprobante", "recibo" o "MP-" y marca "Aplicar etiqueta".',
      },
      {
        title: 'Activa la verificación en dos pasos',
        detail:
          'Protege tu cuenta principal de correo con app autenticadora; es la llave de todas tus herramientas digitales.',
      },
    ],
    table: {
      title: 'Etiquetas recomendadas',
      headers: ['Etiqueta', 'Qué guardar dentro'],
      rows: [
        ['Compras Digitales', 'Folios, garantías y recibos'],
        ['Pagos y Bancos', 'Alertas de transferencias'],
        ['Trabajo / Clientes', 'Cotizaciones y entregas'],
      ],
    },
  },
];

export const getGuideBySlug = (slug) => GUIDES.find((g) => g.slug === slug);
