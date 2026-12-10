/* =====================================================================
   DATOS DEL PORTAFOLIO
   Este es el único archivo que necesitas editar para cambiar textos,
   agregar imágenes o completar información de cada proyecto.

   Reglas:
   - Si un campo de texto está vacío ("") o en null, no se muestra.
   - Si una imagen tiene src vacío, se muestra un espacio marcado con
     el nombre de archivo sugerido. Copia tu imagen a esa ruta y escribe
     la ruta en src.
   - publicado: false oculta el proyecto al público. Para verlo, abre
     el sitio con  ?borrador  al final de la dirección.
   - Abre el sitio con  ?pendientes  para ver todo lo que falta.
   ===================================================================== */

window.PERFIL = {
  nombre: "Andres Ortiz",
  rol: "Diseñador gráfico y creador de contenido para redes sociales",
  correo: "ortizjuanandres787@gmail.com",
  telefono: "+527711837883",
  telefonoVisible: "771 183 7883",
  // Ruta de tu foto para la portada, por ejemplo "assets/perfil/andres.webp"
  foto: "",
  ubicacion: "Pachuca, Hidalgo",
  // Enlace a tu CV en PDF, por ejemplo "assets/perfil/cv-andres-ortiz.pdf"
  cv: "",
  redes: {
    instagram: "",
    behance: "",
    linkedin: ""
  },
  herramientas: [
    { nombre: "Illustrator" },
    { nombre: "Photoshop" },
    { nombre: "Affinity" },
    { nombre: "Lightroom" },
    { nombre: "Canva" },
    { nombre: "Premiere Pro", nivel: "Conocimientos básicos" },
    { nombre: "CapCut" }
  ],
  habilidades: [
    {
      grupo: "Diseño y contenido",
      lista: [
        "Diseño de publicaciones e historias",
        "Parrillas de contenido",
        "Redacción de copies",
        "Identidad visual",
        "Materiales de marketing digital"
      ]
    },
    {
      grupo: "Foto y video",
      lista: [
        "Fotografía",
        "Cobertura fotográfica",
        "Grabación de video con cámara fija y móvil",
        "Edición de video para Reels",
        "Operación de cámaras para transmisiones en vivo"
      ]
    },
    {
      grupo: "Redes y campañas",
      lista: [
        "Campañas en Facebook Ads",
        "Programación de publicaciones",
        "Atención de mensajes y comentarios",
        "Registro y seguimiento de cotizaciones"
      ]
    }
  ]
};

window.FORMACION = [
  {
    titulo: "Licenciatura en Comunicación",
    lugar: "Universidad Autónoma del Estado de Hidalgo (UAEH)",
    periodo: "Julio 2020 a diciembre 2024",
    estado: "En proceso de titulación"
  }
];

/* Experiencia, de la más reciente a la más antigua.
   tipo: texto corto que aparece como etiqueta (Empleo, Prácticas...). */
window.EXPERIENCIA = [
  {
    puesto: "Community Manager",
    empresa: "Grupo Refaccionario Moncar",
    periodo: "Marzo 2026 a la fecha",
    tipo: "Empleo actual",
    tareas: [
      "Creo publicaciones e historias para cinco refaccionarias.",
      "Grabo material de stock y edito videos para Facebook Reels.",
      "Atiendo mensajes, comentarios y cotizaciones por WhatsApp.",
      "Registro y centralizo las cotizaciones que llegan por WhatsApp y Facebook.",
      "Desarrollo campañas publicitarias en Facebook Ads.",
      "Desarrollé una aplicación web para centralizar y consultar estadísticas y métricas en distintos apartados."
    ]
  },
  {
    puesto: "Diseñador gráfico y community manager",
    empresa: "Ink House Diseño y Publicidad",
    periodo: "Enero 2025 a febrero 2026",
    tipo: "Empleo",
    proyecto: "ink-house",
    tareas: [
      "Planeé parrillas de contenido para las cuentas de la agencia y de sus clientes.",
      "Edité videos para redes sociales y programé las publicaciones.",
      "Redacté copies para publicaciones.",
      "Diseñé materiales de marketing: tarjetas, flyers, logotipos e invitaciones digitales.",
      "Desarrollé manuales de identidad corporativa para clientes."
    ]
  },
  {
    puesto: "Community manager",
    empresa: "Fundación Hidalguense AC",
    periodo: "Enero a junio 2024",
    tipo: "Prácticas profesionales",
    tareas: [
      "Creé y publiqué contenido para redes sociales.",
      "Produje y edité cápsulas informativas y entrevistas con especialistas.",
      "Administré las redes y atendí mensajes y comentarios."
    ]
  },
  {
    puesto: "Diseñador gráfico y community manager",
    empresa: "Editorial Elementum",
    periodo: "Julio 2023 a enero 2024",
    tipo: "Servicio social",
    tareas: [
      "Desarrollé y publiqué contenido digital para redes sociales.",
      "Produje y edité videos para promocionar eventos y productos.",
      "Creé y ejecuté campañas publicitarias para el lanzamiento de libros nuevos y la promoción del catálogo.",
      "Planeé y organicé eventos con autores.",
      "Di seguimiento a métricas de redes sociales: alcance, seguidores y engagement."
    ]
  }
];

/* Tipos de relación. Sirven para que nadie confunda un ejercicio
   personal con un cliente. */
window.RELACIONES = {
  profesional: "Trabajo profesional",
  agencia: "Cliente de Ink House",
  cliente: "Proyecto para cliente",
  colaboracion: "Colaboración",
  evento: "Pieza para evento",
  coleccion: "Colección de videos",
  conceptual: "Proyecto conceptual",
  personal: "Ejercicio personal",
  pendiente: ""
};

window.SERVICIOS = [
  { id: "branding", nombre: "Branding", texto: "Identidades completas presentadas como brandbooks interactivos: concepto, logotipo, construcción, color, tipografía y aplicaciones." },
  { id: "redes", nombre: "Redes sociales", texto: "Publicaciones, historias y campañas para Instagram y Facebook, agrupadas por proyecto." },
  { id: "video", nombre: "Video", texto: "Animación tipográfica y reels: piezas cortas que presentan una idea o una marca en movimiento." }
];

/* Cada proyecto:
   publicado: false lo oculta al público (se ve con ?borrador).
   tono: color de la portada tipográfica (cobalto, tinta, cielo, papel, sol)
   portada: imagen de la tarjeta. Si está vacía se usa la portada tipográfica.
   agencia: slug del proyecto de la agencia donde se hizo (ej. "ink-house").
   relacionados: slugs de proyectos que se enlazan dentro del caso.
   secciones: bloques de piezas que aparecen dentro del caso.
   vistazo: hasta 3 imágenes que se asoman en la tarjeta al pasar el cursor.
   cuenta: { nombre, iniciales, color } para los marcos de Instagram.
   formato de pieza: "cuadrado", "vertical", "horizontal", "ancho", "historia"
   tipo de pieza: "imagen" (por defecto) o "video"
   paleta: "ink", "blef" o "barber" (colores del caso en claro y oscuro, en estilos.css).
   portadaEstilo: "columnas" cambia el collage de la portada del caso por dos columnas
   de publicaciones en movimiento. tituloFirma: parte final del título en manuscrita.
   servicio: "branding", "redes" o "video": la sección del inicio donde aparece.
   collage: hasta 4 publicaciones que acompañan a la portada en el caso.
   portadaEstilo: "pantalla" muestra video: { src, poster, etiqueta, duracion }
   enmarcado en la portada del caso. Una sección puede usar columnas: 2.
   acento: color del proyecto si no tiene paleta. estiloTitulos: "contorno", "marcador" o "firma".
   aclaracion: nota breve bajo el resumen del caso.
   contexto, objetivo y participacion (Mi aportación) aparecen en la portada del caso.
   solucion y decisiones: [{ titulo, texto }] forman la sección "Decisiones de diseño".
   Historias: sticker: { texto, x, y, w } agrega un sticker de preguntas sobre la
   historia; x e y son el centro en % de la historia, w su ancho en % y escala (opcional) lo reduce.
   Cada pieza: titulo (lo que se ve en el visor), alt y desc opcional; si no hay desc,
   el visor usa la nota de su sección o la desc de su carrusel.
   tipo de sección (ver assets/js/presentaciones.js):
     "feed", "escenario" (admite capitulos: [...]), "abanico", "historias",
     "vitrina" (una publicación al frente y el índice al lado; cada pieza admite etiqueta),
     "carruseles" (usa carruseles: [...]) o nada para una galería normal.
   encabezado de sección: { ante, linea1, linea2 } y unidad ("publicaciones"). */
window.PROYECTOS = [
  {
    slug: "generacion-diferente",
    servicio: "redes",
    publicado: true,
    titulo: "Generación Diferente",
    disciplina: "Facebook e Instagram",
    relacion: "cliente",
    tono: "sol",
    // Negro y naranja de la marca (definida en estilos.css).
    paleta: "gdi",
    portada: "assets/proyectos/generacion-diferente/post-2.webp",
    portadaPos: "center 30%",
    // En Branding la tarjeta abre directo el brandbook interactivo (resumen y portada propios)
    brandbook: { href: "brandbook/generacion-diferente/", texto: "Ver la identidad visual", disciplina: "Identidad visual completa",
      portada: "assets/proyectos/generacion-diferente/portada.webp",
      resumen: "Identidad visual para un grupo de jóvenes cristianos: símbolo, logotipo, color, tipografía, guía de uso y aplicaciones en objetos." },
    vistazo: ["assets/proyectos/generacion-diferente/post-2.webp", "assets/proyectos/generacion-diferente/cuaderno-1.webp", "assets/proyectos/generacion-diferente/post-3.webp"],
    cuenta: { nombre: "generacióndiferente", iniciales: "GD", foto: "assets/proyectos/generacion-diferente/perfil-2.webp", color: "#0b0b0c", descripcion: "Grupo juvenil cristiano" },
    resumen: "Portada y foto de perfil de Facebook y publicaciones para Instagram de un grupo de jóvenes cristianos, con su identidad aplicada a redes.",
    contexto: "Generación Diferente reúne a jóvenes cristianos que comparten su fe en reuniones, cultos y redes. La identidad debía transmitir energía, hablar su lenguaje y reconocerse en cualquier soporte.",
    objetivo: "Que cada reunión y cada culto se anuncien con una misma imagen, reconocible en el feed antes de leer el texto.",
    participacion: "Diseñé la portada y la foto de perfil de Facebook y las publicaciones para Instagram, a partir de la identidad visual que también desarrollé.",
    concepto: "",
    decisiones: [],
    entregables: [],
    resultados: [],
    secciones: [
      { titulo: "Redes sociales", tipo: "facebook",
        encabezado: { ante: "Facebook", linea1: "Portada y", linea2: "foto de perfil" },
        nota: "La portada enmarca el nombre con tres figuras: dos jóvenes en oración, contorneados en naranja y azul, y una al centro con los brazos en alto. Las tiras de papel rasgado la conectan con las publicaciones.",
        piezas: [
          { src: "assets/proyectos/generacion-diferente/portada-facebook.webp", archivo: "portada-facebook.webp", titulo: "Portada de Facebook", alt: "Portada de Facebook de Generación Diferente", formato: "portada" },
          { src: "assets/proyectos/generacion-diferente/perfil-2.webp", archivo: "perfil-2.webp", titulo: "Foto de perfil", alt: "Foto de perfil de Generación Diferente", formato: "cuadrado" } ] },
      { titulo: "Publicaciones", tipo: "feed",
        encabezado: { ante: "Publicaciones para Instagram", linea1: "Se reconoce", linea2: "antes de leerse" },
        nota: "Cada publicación cumple una función distinta: anunciar una reunión, invitar a un culto o compartir un momento. El negro, el naranja, la letra gastada y la llama al pie hacen que el feed se reconozca a primera vista.",
        piezas: [
          { src: "assets/proyectos/generacion-diferente/post-1.webp", archivo: "post-1.webp", titulo: "Reunión de jóvenes", alt: "Publicación: Reunión de jóvenes", desc: "Collage de papel rasgado con fotografías del público y la fecha en grande. Retoma las tiras rasgadas de la portada de Facebook.", formato: "vertical" },
          { src: "assets/proyectos/generacion-diferente/post-2.webp", archivo: "post-2.webp", titulo: "Culto de jóvenes", alt: "Publicación: Culto de jóvenes", desc: "Invitación directa: título en blanco y naranja, y los datos organizados en tres bloques que se leen de un vistazo.", formato: "vertical" },
          { src: "assets/proyectos/generacion-diferente/post-3.webp", archivo: "post-3.webp", titulo: "La llama como marco", alt: "Publicación con la llama como marco", desc: "La llama se convierte en un trazo naranja que envuelve la fotografía. El isotipo firma la pieza al pie.", formato: "vertical" } ] }
    ],
    proceso: []
  },
  {
    slug: "the-old-barber",
    servicio: "redes",
    publicado: true,
    titulo: "The Old Barber",
    // Parte del título que se escribe con letra manuscrita en la portada del caso.
    tituloFirma: "Barber",
    disciplina: "Publicaciones, historias y Facebook",
    relacion: "conceptual",
    tono: "papel",
    // Negro, amarillo #FFD500 y blanco de la marca (definida en estilos.css).
    paleta: "barber",
    estiloTitulos: "firma",
    portada: "assets/proyectos/the-old-barber/post-6.webp",
    portadaPos: "center 18%",
    // Portada del caso: dos columnas de publicaciones en movimiento.
    portadaEstilo: "columnas",
    brandbook: { href: "brandbook/the-old-barber/", texto: "Ver la identidad visual", disciplina: "Identidad visual",
      portada: "assets/proyectos/the-old-barber/logotipo-presentacion.webp",
      resumen: "Identidad visual de una barbería conceptual: monograma y su construcción, color, tipografía, usos y aplicaciones de marca." },
    collage: ["assets/proyectos/the-old-barber/post-2.webp", "assets/proyectos/the-old-barber/post-1.webp", "assets/proyectos/the-old-barber/post-5.webp", "assets/proyectos/the-old-barber/post-3.webp", "assets/proyectos/the-old-barber/post-4.webp", "assets/proyectos/the-old-barber/post-8.webp"],
    vistazo: ["assets/proyectos/the-old-barber/post-2.webp", "assets/proyectos/the-old-barber/post-4.webp", "assets/proyectos/the-old-barber/post-1.webp"],
    cuenta: { nombre: "theoldbarber", iniciales: "OB", foto: "assets/proyectos/the-old-barber/perfil.webp", color: "#000000", descripcion: "Barbería clásica",
      // Biografía del perfil de Instagram, línea por línea
      bio: ["💈 THE OLD BARBER | Barbería clásica", "✂️ Cortes con estilo, precisión y actitud.", "🥃 Tradición que nunca pasa de moda.", "📲 Agenda tu cita por DM."] },
    resumen: "Publicaciones, historias y Facebook para una barbería conceptual que combina el oficio tradicional con una imagen actual.",
    contexto: "The Old Barber es una barbería planteada como caso de estudio: un negocio nuevo que necesita presentarse en Instagram con una imagen propia, reconocible desde la primera publicación y capaz de convertir seguidores en citas.",
    objetivo: "Construir una presencia en redes que comunicara servicios, horarios y promociones con claridad, y que al mismo tiempo transmitiera el carácter de una barbería clásica.",
    participacion: "Llevé la identidad visual a redes: diseñé la plantilla y las publicaciones, las historias, la portada y la foto de perfil de Facebook, y planeé la parrilla.",
    concepto: "",
    encabezadoDecisiones: { ante: "Decisiones de diseño", linea1: "Así funciona", linea2: "en el feed" },
    decisiones: [
      { titulo: "Una estructura que se repite", texto: "Titular arriba, imagen al centro y datos de contacto al pie. El seguidor aprende dónde está cada información y la encuentra en segundos, sin importar qué publicación esté viendo." },
      { titulo: "El amarillo señala la acción", texto: "Se reserva para lo que pide una respuesta: el botón para agendar, un precio, una fecha o la palabra «Gratis». Así el color guía la lectura hacia lo que el negocio necesita que ocurra." },
      { titulo: "Una sola palabra en manuscrita", texto: "Cada titular lleva una palabra caligráfica que aporta calidez y rompe la rigidez de la letra condensada. Funciona como firma emocional y se vuelve reconocible pieza tras pieza." },
      { titulo: "Una parrilla planeada completa", texto: "Las publicaciones con texto se alternan con fotografía en diagonal. El perfil no se satura de información y se percibe ordenado al verlo como conjunto." }
    ],
    entregables: [],
    resultados: [],
    secciones: [
      { titulo: "Publicaciones", tipo: "escaparate",
        encabezado: { ante: "Instagram", linea1: "Del scroll", linea2: "al sillón" },
        unidad: "publicaciones",
        nota: "Cada publicación cumple un objetivo distinto: llenar la agenda, presentar un servicio, generar interacción, vender, aconsejar o promocionar. En el perfil, dos diseños y una fotografía por fila mantienen el feed ordenado.",
        ayuda: "Toca una publicación en el perfil o en la lista para verla al frente",
        parrilla: [
          { src: "assets/proyectos/the-old-barber/post-7.webp", archivo: "post-7.webp", alt: "Fotografía de barbero trabajando", foto: true },
          { src: "assets/proyectos/the-old-barber/post-1.webp", archivo: "post-1.webp", titulo: "Inicia la semana con estilo", alt: "Inicia la semana con estilo" },
          { src: "assets/proyectos/the-old-barber/post-2.webp", archivo: "post-2.webp", titulo: "Es hora de darle tratamiento a tu barba", alt: "Es hora de darle tratamiento a tu barba" },
          { src: "assets/proyectos/the-old-barber/post-3.webp", archivo: "post-3.webp", titulo: "Gana un corte de cabello", alt: "Gana un corte de cabello" },
          { src: "assets/proyectos/the-old-barber/post-8.webp", archivo: "post-8.webp", alt: "Fotografía de afeitado con brocha", foto: true },
          { src: "assets/proyectos/the-old-barber/post-4.webp", archivo: "post-4.webp", titulo: "Polvo texturizador", alt: "Polvo texturizador por 119 pesos" },
          { src: "assets/proyectos/the-old-barber/post-5.webp", archivo: "post-5.webp", titulo: "Cómo mantener tu corte de cabello limpio", alt: "Cómo mantener tu corte de cabello limpio" },
          { src: "assets/proyectos/the-old-barber/post-6.webp", archivo: "post-6.webp", titulo: "Limpieza facial gratis", alt: "Limpieza facial gratis en tu corte de cabello" },
          { src: "assets/proyectos/the-old-barber/post-9.webp", archivo: "post-9.webp", alt: "Fotografía de corte con tijera", foto: true }
        ],
        piezas: [
          { src: "assets/proyectos/the-old-barber/post-1.webp", archivo: "post-1.webp", etiqueta: "Agenda", titulo: "Inicia la semana con estilo", alt: "Inicia la semana con estilo", formato: "vertical", desc: "Pensada para publicarse en lunes, cuando se planea la semana. El horario, el teléfono y la dirección se agrupan en una franja inferior para que agendar no requiera buscar más información." },
          { src: "assets/proyectos/the-old-barber/post-2.webp", archivo: "post-2.webp", etiqueta: "Servicio", titulo: "Es hora de darle tratamiento a tu barba", alt: "Es hora de darle tratamiento a tu barba", formato: "vertical", desc: "La navaja en primer plano comunica el servicio antes de leer el titular. Los datos se ordenan en bloques amarillos y blancos que se recorren de arriba abajo." },
          { src: "assets/proyectos/the-old-barber/post-3.webp", archivo: "post-3.webp", etiqueta: "Dinámica", titulo: "Gana un corte de cabello", alt: "Gana un corte de cabello", formato: "vertical", desc: "Busca comentarios y seguidores nuevos. La etiqueta «¡Gratis!» detiene el scroll y el texto al pie lleva a la descripción, donde están las reglas." },
          { src: "assets/proyectos/the-old-barber/post-4.webp", archivo: "post-4.webp", etiqueta: "Producto", titulo: "Polvo texturizador", alt: "Polvo texturizador por 119 pesos", formato: "vertical", desc: "Abre una línea de venta de productos. Tres beneficios breves responden la duda principal y el precio en amarillo cierra la decisión." },
          { src: "assets/proyectos/the-old-barber/post-5.webp", archivo: "post-5.webp", etiqueta: "Consejo", titulo: "Cómo mantener tu corte de cabello limpio", alt: "Cómo mantener tu corte de cabello limpio", formato: "vertical", desc: "Contenido de valor que no vende de forma directa. Posiciona a la barbería como experta y le da a la cuenta una razón para seguirla más allá de las promociones." },
          { src: "assets/proyectos/the-old-barber/post-6.webp", archivo: "post-6.webp", etiqueta: "Promoción", titulo: "Limpieza facial gratis", alt: "Limpieza facial gratis en tu corte de cabello", formato: "vertical", desc: "La oferta se resume en una palabra manuscrita y amarilla que domina la composición. La vigencia queda al pie para generar urgencia sin competir con el titular." }
        ] },
      { titulo: "Historias", tipo: "historias",
        encabezado: { ante: "Historias de Instagram", linea1: "Consejos", linea2: "que se guardan" },
        nota: "Las historias resuelven dudas frecuentes con pasos y comparaciones breves. Iconos y separadores amarillos ordenan la lectura, y cada una cierra con una invitación a responder o a visitar la barbería.",
        piezas: [
          { src: "assets/proyectos/the-old-barber/historia-1.webp", archivo: "historia-1.webp", titulo: "Barba sana en 3 pasos", alt: "Historia: barba sana en 3 pasos", formato: "historia", desc: "Tres pasos con iconos y separadores amarillos; la información queda abajo, donde descansa el pulgar." },
          { src: "assets/proyectos/the-old-barber/historia-2.webp", archivo: "historia-2.webp", titulo: "¿Cuándo retocar tu corte?", alt: "Historia: cuándo retocar tu corte", formato: "historia", desc: "Cada estilo con su frecuencia en una etiqueta amarilla, fácil de comparar de un vistazo." },
          { src: "assets/proyectos/the-old-barber/historia-3.webp", archivo: "historia-3.webp", titulo: "¿Qué producto te conviene?", alt: "Historia: qué producto te conviene", formato: "historia", desc: "Producto igual a resultado: una fórmula directa que orienta la compra." },
          { src: "assets/proyectos/the-old-barber/historia-4.webp", archivo: "historia-4.webp", titulo: "¿Qué corte te favorece?", alt: "Historia: qué corte te favorece", formato: "historia", desc: "Tres tipos de rostro con ejemplos de corte en fichas, para elegir antes de llegar." },
          { src: "assets/proyectos/the-old-barber/historia-5.webp", archivo: "historia-5.webp", titulo: "Nuestros servicios", alt: "Historia: nuestros servicios", formato: "historia", desc: "Corte, barba y perfilado con iconos propios y una invitación clara a agendar." },
          { src: "assets/proyectos/the-old-barber/historia-6.webp", archivo: "historia-6.webp", titulo: "Preguntas frecuentes", alt: "Historia: preguntas frecuentes", formato: "historia", desc: "Las dudas más comunes resueltas en tres respuestas cortas, con salida directa a WhatsApp." }
        ] },
      { titulo: "Facebook", tipo: "facebook",
        encabezado: { ante: "Facebook", linea1: "La misma marca", linea2: "en otro formato" },
        nota: "La portada lleva la identidad al formato horizontal: monograma, servicios y la llamada a agendar en amarillo. La foto de perfil pone el monograma sobre la barbería en blanco y negro, para reconocerse aun en tamaño pequeño.",
        piezas: [
          { src: "assets/proyectos/the-old-barber/facebook-portada.webp", archivo: "facebook-portada.webp", titulo: "Portada de Facebook", alt: "Portada de Facebook: cortes, barba y estilo", formato: "horizontal", desc: "Servicios, frase de marca y llamada a la acción en una sola franja horizontal." },
          { src: "assets/proyectos/the-old-barber/facebook-perfil.webp", archivo: "facebook-perfil.webp", titulo: "Foto de perfil", alt: "Foto de perfil con el monograma OB", formato: "cuadrado", desc: "El monograma amarillo sobre fotografía en blanco y negro de la barbería." }
        ] }
    ],
    proceso: []
  },
  {
    slug: "ink-house",
    servicio: "redes",
    publicado: true,
    titulo: "Ink House",
    disciplina: "Gestión de redes y contenido digital",
    relacion: "profesional",
    tono: "tinta",
    // Paleta del caso (definida en estilos.css): colores de la marca en modo claro y oscuro.
    paleta: "ink",
    // Estilo de los títulos de sección: "contorno" o "marcador".
    estiloTitulos: "marcador",
    portada: "assets/proyectos/ink-house/promocion-8.webp",
    // Publicaciones que acompañan a la portada en el collage del caso (hasta 4).
    collage: ["assets/proyectos/ink-house/apps-1.webp", "assets/proyectos/ink-house/carrusel-pacman-1.webp", "assets/proyectos/ink-house/invitaciones-2.webp", "assets/proyectos/ink-house/promocion-5.webp"],
    // Piezas que se asoman en la tarjeta al pasar el cursor.
    vistazo: ["assets/proyectos/ink-house/invitaciones-2.webp", "assets/proyectos/ink-house/promocion-5.webp", "assets/proyectos/ink-house/carrusel-pacman-1.webp"],
    // Nombre y foto de perfil que aparecen en los marcos de Instagram.
    cuenta: { nombre: "Ink House", iniciales: "IH", color: "#ff6a13", foto: "assets/proyectos/ink-house/perfil.webp" },
    resumen: "Redes sociales de una agencia de diseño y publicidad: promociones de temporada, contenido de marca y el lanzamiento de dos servicios nuevos.",
    aclaracion: "Aquí muestro una selección de algunos proyectos que realicé, no la totalidad de mi trabajo en la agencia.",
    contexto: "Agencia de diseño y publicidad en Pachuca. Trabajé ahí de enero de 2025 a febrero de 2026 como diseñador gráfico y community manager. Cuando llegué, la agencia publicaba de forma ocasional y sin un plan.",
    objetivo: "Publicar con constancia, vender los servicios de la agencia y mostrarla como un estudio creativo, dentro de su identidad: dibujos animados en amarillo, naranja y azul.",
    participacion: "Planeé el contenido en Google Sheets a partir de fechas conmemorativas, escribí los textos y diseñé las piezas en Illustrator. Mis jefes aprobaban cada idea y el resultado final. Al mismo tiempo llevaba otras cuentas, así que priorizaba por fecha de entrega.",
    concepto: "",
    encabezadoDecisiones: { ante: "Decisiones de diseño", linea1: "Por qué", linea2: "se ve así" },
    decisiones: [
      { titulo: "El calendario como punto de partida", texto: "Cada publicación partía de una fecha conmemorativa, como el Día del Comunicólogo o el Día de Pac-Man, y la relacionaba con el diseño gráfico. Así siempre había un motivo nuevo para publicar." },
      { titulo: "Menos es más en las promociones", texto: "La primera propuesta mostraba los precios colgando. La cambiamos por la oferta en texto grande, porque la gente quiere saber el precio de inmediato. Cada promoción tuvo dos versiones para comparar cuál atraía más clientes." },
      { titulo: "La IA como apoyo, no como sustituto", texto: "Las ilustraciones de los carruseles se generaron con inteligencia artificial y las adapté al estilo de la marca. La composición, la tipografía, los textos y el armado de cada pieza los hice en Illustrator." },
      { titulo: "Un ejemplo concreto para vender tecnología", texto: "Para presentar el servicio de apps elegí los restaurantes, uno de los sectores que más las usan para reservaciones, pedidos y entregas. Un ejemplo cercano hacía fácil de entender un servicio técnico." },
      { titulo: "Un color para cada paquete", texto: "Cada paquete de invitaciones digitales tiene un color ligado a su temática, sin repetirse, para distinguirlos antes de leer el precio." }
    ],
    entregables: [],
    resultados: [
      { dato: "Pedidos por cientos", descripcion: "Durante El Buen Fin y la temporada navideña llegaron numerosos pedidos; algunos fueron de cientos de tarjetas de presentación, planillas de stickers y tazas." }
    ],
    // Clientes de la agencia que tienen su propio caso en el portafolio.
    relacionados: ["blefaroplastia-pachuca", "nutriologa-amparo-valdez"],
    secciones: [
      { titulo: "Promociones", tipo: "feed",
        encabezado: { ante: "Promociones de temporada", linea1: "Precios que", linea2: "saltan a la vista" },
        nota: "En El Buen Fin y Navidad, las ofertas debían entenderse en un segundo. El precio grande y en color de acento se lee primero, después el producto y al final las condiciones.",
        ayuda: "Cada publicación se amplía al seleccionarla",
        piezas: [
          { src: "assets/proyectos/ink-house/promocion-8.webp", archivo: "promocion-8.webp", titulo: "Playeras para parejas personalizadas", alt: "Playeras para parejas personalizadas", formato: "vertical" },
          { src: "assets/proyectos/ink-house/promocion-1.webp", archivo: "promocion-1.webp", titulo: "Tarjetas de presentación: 100 por $100", alt: "Tarjetas de presentación: 100 por $100", formato: "vertical" },
          { src: "assets/proyectos/ink-house/promocion-2.webp", archivo: "promocion-2.webp", titulo: "Planillas de stickers navideños a $49", alt: "Planillas de stickers navideños a $49", formato: "vertical" },
          { src: "assets/proyectos/ink-house/promocion-3.webp", archivo: "promocion-3.webp", titulo: "Tarjetas de presentación: 200 por $200", alt: "Tarjetas de presentación: 200 por $200", formato: "vertical" },
          { src: "assets/proyectos/ink-house/promocion-4.webp", archivo: "promocion-4.webp", titulo: "Tazas personalizadas: 30 por $1,290", alt: "Tazas personalizadas: 30 por $1,290", formato: "vertical" },
          { src: "assets/proyectos/ink-house/promocion-5.webp", archivo: "promocion-5.webp", titulo: "Planillas de stickers, versión Buen Fin", alt: "Planillas de stickers, versión Buen Fin", formato: "vertical" },
          { src: "assets/proyectos/ink-house/promocion-6.webp", archivo: "promocion-6.webp", titulo: "Tazas personalizadas, versión Buen Fin", alt: "Tazas personalizadas, versión Buen Fin", formato: "vertical" },
          { src: "assets/proyectos/ink-house/promocion-7.webp", archivo: "promocion-7.webp", titulo: "Tarjetas de presentación, versión Buen Fin", alt: "Tarjetas de presentación, versión Buen Fin", formato: "vertical" } ] },
      { titulo: "Carruseles para redes", tipo: "carruseles",
        encabezado: { ante: "Carruseles de diseño gráfico", linea1: "Ideas que", linea2: "se deslizan" },
        nota: "Cada carrusel conecta una fecha conmemorativa con el diseño gráfico, con el estilo de caricatura de la agencia y frases con palabras resaltadas.",
        ayuda: "Cada carrusel se desliza como en Instagram",
        carruseles: [
        { titulo: "Comunicólogos", desc: "Felicitación por el día del comunicólogo que pasa del humor al reconocimiento: sin comunicólogos no hay marcas ni medios.", piezas: [
            { src: "assets/proyectos/ink-house/carrusel-comunicologos-1.webp", archivo: "carrusel-comunicologos-1.webp", titulo: "Sin comunicólogos no hay nada", alt: "Sin comunicólogos no hay nada", formato: "vertical" },
            { src: "assets/proyectos/ink-house/carrusel-comunicologos-2.webp", archivo: "carrusel-comunicologos-2.webp", titulo: "Ser comunicólogo es…", alt: "Ser comunicólogo es…", formato: "vertical" },
            { src: "assets/proyectos/ink-house/carrusel-comunicologos-3.webp", archivo: "carrusel-comunicologos-3.webp", titulo: "Feliz día a los que hacen todo posible", alt: "Feliz día a los que hacen todo posible", formato: "vertical" } ] },
        { titulo: "Pac-Man diseñador", desc: "Pac-Man como diseñador que sube de nivel con situaciones que cualquier diseñador reconoce: cambios sin fin, Comic Sans y briefs hechos de emojis.", piezas: [
            { src: "assets/proyectos/ink-house/carrusel-pacman-1.webp", archivo: "carrusel-pacman-1.webp", titulo: "¿Y si Pac-Man fuera diseñador gráfico?", alt: "¿Y si Pac-Man fuera diseñador gráfico?", formato: "vertical" },
            { src: "assets/proyectos/ink-house/carrusel-pacman-2.webp", archivo: "carrusel-pacman-2.webp", titulo: "Nivel 1: cien cambios", alt: "Nivel 1: cien cambios", formato: "vertical" },
            { src: "assets/proyectos/ink-house/carrusel-pacman-3.webp", archivo: "carrusel-pacman-3.webp", titulo: "Nivel 2: Comic Sans", alt: "Nivel 2: Comic Sans", formato: "vertical" },
            { src: "assets/proyectos/ink-house/carrusel-pacman-4.webp", archivo: "carrusel-pacman-4.webp", titulo: "Nivel 3: el brief es un emoji", alt: "Nivel 3: el brief es un emoji", formato: "vertical" },
            { src: "assets/proyectos/ink-house/carrusel-pacman-5.webp", archivo: "carrusel-pacman-5.webp", titulo: "El primer héroe gráfico de la infancia", alt: "El primer héroe gráfico de la infancia", formato: "vertical" } ] },
        { titulo: "Dalí", desc: "Homenaje a Salvador Dalí que usa su obra para hablar de libertad creativa y del valor de diseñar distinto.", piezas: [
            { src: "assets/proyectos/ink-house/carrusel-dali-1.webp", archivo: "carrusel-dali-1.webp", titulo: "¿Quién dijo que el diseño tenía que ser lógico?", alt: "¿Quién dijo que el diseño tenía que ser lógico?", formato: "vertical" },
            { src: "assets/proyectos/ink-house/carrusel-dali-2.webp", archivo: "carrusel-dali-2.webp", titulo: "El arte no tiene límites", alt: "El arte no tiene límites", formato: "vertical" },
            { src: "assets/proyectos/ink-house/carrusel-dali-3.webp", archivo: "carrusel-dali-3.webp", titulo: "Ser diferentes es ser auténticos", alt: "Ser diferentes es ser auténticos", formato: "vertical" } ] },
        { titulo: "Diseñar también es expresarse", desc: "El diseño como forma de expresión: una invitación a usarlo para decir lo que uno piensa.", piezas: [
            { src: "assets/proyectos/ink-house/carrusel-expresarse-1.webp", archivo: "carrusel-expresarse-1.webp", titulo: "Diseñar también es expresarse", alt: "Diseñar también es expresarse", formato: "vertical" },
            { src: "assets/proyectos/ink-house/carrusel-expresarse-2.webp", archivo: "carrusel-expresarse-2.webp", titulo: "No calles lo que piensas, dibújalo", alt: "No calles lo que piensas, dibújalo", formato: "vertical" },
            { src: "assets/proyectos/ink-house/carrusel-expresarse-3.webp", archivo: "carrusel-expresarse-3.webp", titulo: "Aquí estoy y esto es lo que pienso", alt: "Aquí estoy y esto es lo que pienso", formato: "vertical" } ] }
      ] },
      { titulo: "Apps digitales", tipo: "escenario",
        encabezado: { ante: "Campaña de apps para negocios", linea1: "Del antojo", linea2: "al pedido" },
        nota: "Para lanzar el servicio de apps para negocios, la campaña lo aterrizó en un caso concreto: un restaurante. La primera pieza presenta la idea y las otras dos muestran qué ganan el negocio y su cliente. La interfaz es una maqueta existente.",
        ayuda: "Avanza con deslizamiento o con las flechas; la pieza central se amplía al seleccionarla",
        piezas: [
          { src: "assets/proyectos/ink-house/apps-1.webp", archivo: "apps-1.webp", titulo: "Haz que tus clientes pidan con solo un clic", alt: "Haz que tus clientes pidan con solo un clic", formato: "vertical" },
          { src: "assets/proyectos/ink-house/apps-2.webp", archivo: "apps-2.webp", titulo: "Beneficios para tu restaurante", alt: "Beneficios para tu restaurante", formato: "vertical" },
          { src: "assets/proyectos/ink-house/apps-3.webp", archivo: "apps-3.webp", titulo: "Beneficios para tus clientes", alt: "Beneficios para tus clientes", formato: "vertical" } ] },
      { titulo: "Invitaciones digitales", tipo: "abanico",
        encabezado: { ante: "Lanzamiento de invitaciones digitales", linea1: "Un paquete", linea2: "para cada fiesta" },
        nota: "Las invitaciones digitales se presentaron como una opción práctica frente a la impresa. Cada pieza muestra una invitación de ejemplo en un celular, y los íconos resumen lo que incluye cada paquete.",
        ayuda: "Los cuatro paquetes se despliegan al pasar el cursor o al deslizar",
        piezas: [
          { src: "assets/proyectos/ink-house/invitaciones-1.webp", archivo: "invitaciones-1.webp", titulo: "Paquete Elite", alt: "Paquete Elite", formato: "vertical" },
          { src: "assets/proyectos/ink-house/invitaciones-2.webp", archivo: "invitaciones-2.webp", titulo: "Paquete Premium", alt: "Paquete Premium", formato: "vertical" },
          { src: "assets/proyectos/ink-house/invitaciones-3.webp", archivo: "invitaciones-3.webp", titulo: "Paquete Standar", alt: "Paquete Standar", formato: "vertical" },
          { src: "assets/proyectos/ink-house/invitaciones-4.webp", archivo: "invitaciones-4.webp", titulo: "Invitaciones digitales interactivas desde $380", alt: "Invitaciones digitales interactivas desde $380", formato: "vertical" } ] }
    ],
    proceso: []
  },
  {
    slug: "blefaroplastia-pachuca",
    servicio: "redes",
    publicado: true,
    titulo: "Blefaroplastia Pachuca",
    disciplina: "Contenido para redes en salud",
    relacion: "agencia",
    agencia: "ink-house",
    tono: "cobalto",
    paleta: "blef",
    estiloTitulos: "contorno",
    portada: "assets/proyectos/blefaroplastia-pachuca/publicacion-3.webp",
    // Parte de la imagen que se ve en la tarjeta (posición CSS).
    portadaPos: "center 6%",
    collage: ["assets/proyectos/blefaroplastia-pachuca/publicacion-1.webp", "assets/proyectos/blefaroplastia-pachuca/publicacion-2.webp", "assets/proyectos/blefaroplastia-pachuca/publicacion-8.webp", "assets/proyectos/blefaroplastia-pachuca/publicacion-7.webp"],
    vistazo: ["assets/proyectos/blefaroplastia-pachuca/publicacion-8.webp", "assets/proyectos/blefaroplastia-pachuca/historia-8.webp", "assets/proyectos/blefaroplastia-pachuca/publicacion-7.webp"],
    cuenta: { nombre: "Blefaroplastia Pachuca", iniciales: "BP", color: "#1257c9", foto: "assets/proyectos/blefaroplastia-pachuca/perfil.webp" },
    resumen: "Contenido para empezar a dar a conocer en redes un servicio de blefaroplastia: publicaciones e historias que explican el procedimiento y resuelven las primeras dudas.",
    contexto: "El Dr. Miguel A. García quería empezar a promover su servicio de blefaroplastia en redes sociales y la comunicación partía prácticamente de cero. Lo atendí como cliente de Ink House.",
    objetivo: "Construir una base de contenido para que alguien que escucha por primera vez la palabra «blefaroplastia» entienda de qué se trata y sepa qué considerar antes de pedir una valoración médica.",
    participacion: "Diseñé las publicaciones y las historias, y organicé el contenido según su propósito: presentar el servicio, explicar lo básico del procedimiento, responder dudas frecuentes y difundir promociones.",
    solucion: "Todo el contenido mantiene un tono informativo y responsable. Explica, aclara dudas y cierra con una invitación a la valoración con el especialista, sin prometer resultados ni presentar los beneficios como garantía.",
    decisiones: [
      { titulo: "El azul como base", texto: "Es un color que se asocia con la salud, la confianza y lo profesional, y le dio a la cuenta una identidad reconocible desde la primera publicación." },
      { titulo: "Jerarquía para leer rápido", texto: "Composiciones limpias y pocos niveles tipográficos para que la pregunta, el beneficio y el contacto se lean en ese orden." },
      { titulo: "Fotografía natural", texto: "Imágenes editoriales con expresiones relajadas y recursos gráficos suaves para transmitir cuidado y cercanía, lejos de un tono quirúrgico." },
      { titulo: "Dos formatos, dos funciones", texto: "Las publicaciones informan y dan a conocer las promociones; las historias conversan con la audiencia y la invitan a escribir al consultorio." }
    ],
    entregables: [],
    resultados: [],
    secciones: [
      { titulo: "Publicaciones", tipo: "feed",
        encabezado: { ante: "Publicaciones para el feed", linea1: "Lo que vive", linea2: "en el feed" },
        nota: "Las publicaciones explican el procedimiento paso a paso: qué es, por qué se hace y quién puede ser candidato. Las promociones del Buen Fin conservan la misma estructura para reconocerse como parte de la cuenta.",
        ayuda: "Cada publicación se amplía al seleccionarla",
        piezas: [
          { src: "assets/proyectos/blefaroplastia-pachuca/publicacion-1.webp", archivo: "publicacion-1.webp", titulo: "¿Por qué hacerse una blefaroplastia?", alt: "¿Por qué hacerse una blefaroplastia?", formato: "vertical" },
          { src: "assets/proyectos/blefaroplastia-pachuca/publicacion-2.webp", archivo: "publicacion-2.webp", titulo: "Qué puede atender el procedimiento", alt: "Qué puede atender el procedimiento", formato: "vertical" },
          { src: "assets/proyectos/blefaroplastia-pachuca/publicacion-3.webp", archivo: "publicacion-3.webp", titulo: "Elimina el aspecto del cansancio", alt: "Elimina el aspecto del cansancio", formato: "vertical" },
          { src: "assets/proyectos/blefaroplastia-pachuca/publicacion-4.webp", archivo: "publicacion-4.webp", titulo: "¿Cómo saber si eres candidata(o)?", alt: "¿Cómo saber si eres candidata(o)?", formato: "vertical" },
          { src: "assets/proyectos/blefaroplastia-pachuca/publicacion-5.webp", archivo: "publicacion-5.webp", titulo: "Descuentos Buen Fin", alt: "Descuentos Buen Fin", formato: "vertical" },
          { src: "assets/proyectos/blefaroplastia-pachuca/publicacion-6.webp", archivo: "publicacion-6.webp", titulo: "25% de descuento en El Buen Fin", alt: "25% de descuento en El Buen Fin", formato: "vertical" },
          { src: "assets/proyectos/blefaroplastia-pachuca/publicacion-7.webp", archivo: "publicacion-7.webp", titulo: "Párpados caídos y bolsas en párpados inferiores", alt: "Párpados caídos y bolsas en párpados inferiores", formato: "vertical" },
          { src: "assets/proyectos/blefaroplastia-pachuca/publicacion-8.webp", archivo: "publicacion-8.webp", titulo: "Luce mejor, siéntete bien", alt: "Luce mejor, siéntete bien", formato: "vertical" },
          { src: "assets/proyectos/blefaroplastia-pachuca/publicacion-9.webp", archivo: "publicacion-9.webp", titulo: "La blefaroplastia y el campo visual", alt: "La blefaroplastia y el campo visual", formato: "vertical" } ] },
      { titulo: "Historias", tipo: "historias",
        encabezado: { ante: "Historias de Instagram y Facebook", linea1: "24 horas", linea2: "en pantalla" },
        nota: "Las historias funcionan como una conversación: abren con una pregunta, desmienten un mito, explican el procedimiento con palabras sencillas y terminan con una invitación a agendar una valoración.",
        ayuda: "Vista disponible en Instagram y Facebook; los lados de la pantalla permiten avanzar",
        piezas: [
          { src: "assets/proyectos/blefaroplastia-pachuca/historia-1.webp", archivo: "historia-1.webp", titulo: "¿Qué te gustaría mejorar de tu mirada?", alt: "¿Qué te gustaría mejorar de tu mirada?", formato: "historia", sticker: { texto: "¿Cuál es tu duda?", x: 50, y: 81, w: 50, escala: 0.9 } },
          { src: "assets/proyectos/blefaroplastia-pachuca/historia-2.webp", archivo: "historia-2.webp", titulo: "¿Qué es la blefaroplastia?", alt: "¿Qué es la blefaroplastia?", formato: "historia", sticker: { texto: "¿Qué más quieres saber?", x: 50, y: 93.6, w: 54, escala: 0.86 } },
          { src: "assets/proyectos/blefaroplastia-pachuca/historia-3.webp", archivo: "historia-3.webp", titulo: "¿Tus párpados han cambiado?", alt: "¿Tus párpados han cambiado?", formato: "historia", sticker: { texto: "¿Qué cambio has notado en tus párpados?", x: 73, y: 57, w: 48 } },
          { src: "assets/proyectos/blefaroplastia-pachuca/historia-4.webp", archivo: "historia-4.webp", titulo: "¿Mito o realidad?", alt: "¿Mito o realidad?", formato: "historia", sticker: { texto: "¿Qué otro mito has escuchado?", x: 66, y: 72, w: 56 } },
          { src: "assets/proyectos/blefaroplastia-pachuca/historia-5.webp", archivo: "historia-5.webp", titulo: "¿Cambiará mi expresión?", alt: "¿Cambiará mi expresión?", formato: "historia", sticker: { texto: "¿Qué te preocupa de tu expresión?", x: 28, y: 19.5, w: 50 } },
          { src: "assets/proyectos/blefaroplastia-pachuca/historia-6.webp", archivo: "historia-6.webp", titulo: "El primer paso es conocer tu caso", alt: "El primer paso es conocer tu caso", formato: "historia", sticker: { texto: "¿Qué te gustaría preguntar?", x: 54, y: 37, w: 36, escala: 0.92 } },
          { src: "assets/proyectos/blefaroplastia-pachuca/historia-7.webp", archivo: "historia-7.webp", titulo: "¿Qué quieres saber sobre la blefaroplastia?", alt: "¿Qué quieres saber sobre la blefaroplastia?", formato: "historia", sticker: { texto: "Escribe aquí tu pregunta", x: 50, y: 89, w: 60 } },
          { src: "assets/proyectos/blefaroplastia-pachuca/historia-8.webp", archivo: "historia-8.webp", titulo: "Tu mirada merece atención", alt: "Tu mirada merece atención", formato: "historia", sticker: { texto: "¿Tienes dudas antes de agendar?", x: 79, y: 64.5, w: 38 } } ] }
    ],
    proceso: []
  },
  {
    slug: "nutriologa-amparo-valdez",
    servicio: "redes",
    publicado: true,
    titulo: "Amparo Valdez",
    disciplina: "Contenido para redes en nutrición",
    relacion: "agencia",
    agencia: "ink-house",
    tono: "cielo",
    paleta: "amparo",
    estiloTitulos: "contorno",
    portada: "assets/proyectos/nutriologa-amparo-valdez/publicacion-1.webp",
    portadaPos: "center top",
    collage: ["assets/proyectos/nutriologa-amparo-valdez/publicacion-1.webp", "assets/proyectos/nutriologa-amparo-valdez/publicacion-3.webp", "assets/proyectos/nutriologa-amparo-valdez/publicacion-7.webp", "assets/proyectos/nutriologa-amparo-valdez/publicacion-11.webp"],
    vistazo: ["assets/proyectos/nutriologa-amparo-valdez/publicacion-1.webp", "assets/proyectos/nutriologa-amparo-valdez/historia-2.webp", "assets/proyectos/nutriologa-amparo-valdez/publicacion-7.webp"],
    cuenta: { nombre: "Amparo Valdez Valera", iniciales: "AV", color: "#D81B4F", foto: "assets/proyectos/nutriologa-amparo-valdez/perfil.webp" },
    // Texto corto para la tarjeta del inicio; el caso muestra la descripción completa
    resumenCorto: "Publicaciones e historias para una nutrióloga: sus servicios y la atención a tiempo de la obesidad y la diabetes.",
    resumen: "Durante mi etapa en Ink House, diseñé publicaciones e historias para la nutrióloga Amparo Valdez. El contenido daba a conocer sus servicios, informaba sobre la obesidad y destacaba la importancia de buscar atención nutricional a tiempo. A petición de Amparo, utilicé composiciones minimalistas y textos breves para comunicar lo esencial con claridad.",
    decisiones: [],
    entregables: [],
    resultados: [],
    secciones: [
      { titulo: "Sistema de publicaciones", tipo: "feed",
        encabezado: { ante: "Publicaciones para el feed", linea1: "Sistema de", linea2: "publicaciones" },
        nota: "Fotografías en marcos redondeados, títulos en verde y rosa y los datos de contacto siempre en el mismo lugar.",
        ayuda: "Cada publicación se amplía al seleccionarla",
        piezas: [
          { src: "assets/proyectos/nutriologa-amparo-valdez/publicacion-1.webp", archivo: "publicacion-1.webp", titulo: "No se trata de peso, se trata de salud", alt: "No se trata de peso, se trata de salud", formato: "vertical" },
          { src: "assets/proyectos/nutriologa-amparo-valdez/publicacion-2.webp", archivo: "publicacion-2.webp", titulo: "La obesidad no es falta de voluntad", alt: "La obesidad no es falta de voluntad", formato: "vertical" },
          { src: "assets/proyectos/nutriologa-amparo-valdez/publicacion-3.webp", archivo: "publicacion-3.webp", titulo: "¿Cómo saber si tengo obesidad?", alt: "¿Cómo saber si tengo obesidad?", formato: "vertical" },
          { src: "assets/proyectos/nutriologa-amparo-valdez/publicacion-4.webp", archivo: "publicacion-4.webp", titulo: "Obesidad no tratada", alt: "Obesidad no tratada", formato: "vertical" },
          { src: "assets/proyectos/nutriologa-amparo-valdez/publicacion-5.webp", archivo: "publicacion-5.webp", titulo: "¿Cómo tratamos la obesidad y la diabetes?", alt: "¿Cómo tratamos la obesidad y la diabetes?", formato: "vertical" },
          { src: "assets/proyectos/nutriologa-amparo-valdez/publicacion-6.webp", archivo: "publicacion-6.webp", titulo: "No necesitas dietas extremas", alt: "No necesitas dietas extremas", formato: "vertical" },
          { src: "assets/proyectos/nutriologa-amparo-valdez/publicacion-7.webp", archivo: "publicacion-7.webp", titulo: "Diabetes tipo 2: una enfermedad silenciosa", alt: "Diabetes tipo 2: una enfermedad silenciosa", formato: "vertical" },
          { src: "assets/proyectos/nutriologa-amparo-valdez/publicacion-8.webp", archivo: "publicacion-8.webp", titulo: "La diabetes puede avanzar en silencio", alt: "La diabetes puede avanzar en silencio", formato: "vertical" },
          { src: "assets/proyectos/nutriologa-amparo-valdez/publicacion-9.webp", archivo: "publicacion-9.webp", titulo: "Señales principales de una glucosa alterada", alt: "Señales principales de una glucosa alterada", formato: "vertical" },
          { src: "assets/proyectos/nutriologa-amparo-valdez/publicacion-10.webp", archivo: "publicacion-10.webp", titulo: "¿Qué pasa si no controlas tu diabetes?", alt: "¿Qué pasa si no controlas tu diabetes?", formato: "vertical" },
          { src: "assets/proyectos/nutriologa-amparo-valdez/publicacion-11.webp", archivo: "publicacion-11.webp", titulo: "¿Tu cuerpo te está pidiendo ayuda?", alt: "¿Tu cuerpo te está pidiendo ayuda?", formato: "vertical" },
          { src: "assets/proyectos/nutriologa-amparo-valdez/publicacion-12.webp", archivo: "publicacion-12.webp", titulo: "¿Y si no es solo cansancio?", alt: "¿Y si no es solo cansancio?", formato: "vertical" } ] },
      { titulo: "Historias", tipo: "historias",
        encabezado: { ante: "Historias de Instagram y Facebook", linea1: "Historias", linea2: "" },
        nota: "Una idea por historia: la consulta, la primera cita y los mitos más comunes, con fondo blanco y poco texto.",
        ayuda: "Los lados de la pantalla permiten avanzar",
        piezas: [
          { src: "assets/proyectos/nutriologa-amparo-valdez/historia-1.webp", archivo: "historia-1.webp", titulo: "Agenda tu consulta de nutrición", alt: "Agenda tu consulta de nutrición", formato: "historia" },
          { src: "assets/proyectos/nutriologa-amparo-valdez/historia-2.webp", archivo: "historia-2.webp", titulo: "¿Cómo es la primera cita?", alt: "¿Cómo es la primera cita?", formato: "historia" },
          { src: "assets/proyectos/nutriologa-amparo-valdez/historia-3.webp", archivo: "historia-3.webp", titulo: "Un plan que se adapte a ti", alt: "Un plan que se adapte a ti", formato: "historia" },
          { src: "assets/proyectos/nutriologa-amparo-valdez/historia-4.webp", archivo: "historia-4.webp", titulo: "No hay una sola causa", alt: "No hay una sola causa", formato: "historia" },
          { src: "assets/proyectos/nutriologa-amparo-valdez/historia-5.webp", archivo: "historia-5.webp", titulo: "¿Todo depende de la voluntad?", alt: "¿Todo depende de la voluntad?", formato: "historia" },
          { src: "assets/proyectos/nutriologa-amparo-valdez/historia-6.webp", archivo: "historia-6.webp", titulo: "¿Hay que eliminar los carbohidratos?", alt: "¿Hay que eliminar los carbohidratos?", formato: "historia" } ] }
    ],
    proceso: []
  },
  {
    // Proyecto contenedor: cada video vive en assets/js/videos.js y se
    // muestra como una tarjeta dentro de este caso (ver videoteca.js).
    slug: "videos",
    servicio: "video",
    publicado: true,
    titulo: "Videos",
    disciplina: "Edición y animación",
    relacion: "coleccion",
    tono: "tinta",
    portada: "assets/proyectos/intro-congreso/poster.webp",
    portadaEstilo: "videos",
    vistazo: ["assets/proyectos/intro-congreso/cuadro-1.webp", "assets/proyectos/intro-congreso/cuadro-3.webp", "assets/proyectos/intro-congreso/cuadro-4.webp"],
    resumen: "Animación tipográfica y reels: piezas cortas para eventos y redes sociales.",
    contexto: "",
    objetivo: "",
    participacion: "",
    concepto: "",
    decisiones: [],
    entregables: [],
    resultados: [],
    secciones: [
      { titulo: "Videos", tipo: "videoteca",
        encabezado: { ante: "Videos", linea1: "Cada video,", linea2: "su propia historia" },
        nota: "Cada video se abre con su contexto, mi aportación, sus decisiones de diseño y sus cuadros clave.",
        piezas: [] }
    ],
    proceso: []
  },
];
