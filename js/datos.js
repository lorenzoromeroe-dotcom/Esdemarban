/* =====================================================================
   DATOS DE LA ESCUELA – Escuela de Mar Buceo y Apnea
   Este es el único archivo que necesitas editar para cambiar textos,
   cursos, recursos y datos de contacto. No toques app.js salvo que
   quieras cambiar el comportamiento.

   Cómo editar: cada bloque es una lista entre corchetes [ ... ] con
   elementos entre llaves { ... }. Para agregar un curso, copia uno
   completo (desde { hasta }, incluida la coma) y cambia los textos.
   Si una lista queda vacía ( [] ), esa sección no se muestra.
   ===================================================================== */

/* ---------- 1. Datos generales ---------- */
window.ESCUELA = {
  nombre: "Escuela de Mar Buceo y Apnea",
  lema: "Patagonia",

  // Foto grande del inicio (a la izquierda del texto). Guárdala en img/ y escribe aquí su nombre, por ejemplo "img/escuela.jpg". Vacío = se muestra el logo.
  fotoEscuela: "img/escuela.jpg",
  // Foto de fondo del banner superior, por ejemplo "img/banner.jpg". Vacío = fondo azul.
  bannerFoto: "img/banner.jpg",
  // Qué parte de la foto del banner se ve (horizontal vertical). Sube o baja el porcentaje si los buzos quedan cortados.
  bannerPosicion: "center 30%",

  // Contacto. El WhatsApp va con código de país y sin espacios ni "+".
  whatsapp: "56912345678",
  telefono: "+56 9 1234 5678",
  correo: "contacto@escuelademar.cl",
  direccion: "Dirección de la escuela, Patagonia, Chile",
  horario: "Lunes a viernes de 9:00 a 18:00. Sábados de 9:00 a 14:00. Las salidas al mar son los fines de semana.",
  instagram: "https://instagram.com/escuelademar",
  facebook: "https://facebook.com/escuelademar",
  // Pega aquí el enlace "Insertar un mapa" de Google Maps (el src del iframe). Vacío = no se muestra el mapa.
  mapaEmbed: "",
  mapaLink: "https://maps.google.com/?q=Patagonia+Chile",

  // Texto de "Quiénes somos". Cada línea es un párrafo. Escríbelo con tus palabras: funciona mejor que cualquier texto perfecto.
  quienesSomos: [
    "Somos una escuela chica. Partimos buceando entre amigos los fines de semana, en los fiordos y canales de la zona, y en algún momento la gente empezó a preguntarnos si enseñábamos. Así empezó esto.",
    "Hoy damos cursos de buceo con certificación internacional y cursos de apnea, hacemos bautismos para quienes quieren probar por primera vez y salimos a bucear con buzos que ya tienen su credencial. Los grupos son reducidos: nunca más de cuatro alumnos por instructor.",
    "El agua acá es fría y a veces oscura, y eso cambia la manera de enseñar. Vamos más lento, repetimos lo que haga falta y no salimos si el tiempo no acompaña. Preferimos reprogramar un curso antes que meter a alguien al agua con dudas.",
    "Si nunca has buceado, lo más fácil es partir con un bautismo. Es medio día, te prestamos todo el equipo y bajas acompañado por un instructor. Después ves si te gusta."
  ],

  // Lista práctica que aparece debajo del texto. Puedes agregar o quitar líneas.
  antesDeVenir: {
    titulo: "Antes de venir",
    items: [
      "Hay que saber nadar. No hace falta nadar bien, pero sí sentirse cómodo en el agua.",
      "Si estás resfriado o con los oídos tapados, avísanos y cambiamos la fecha. No se puede bucear congestionado.",
      "Trae traje de baño, toalla y ropa de abrigo para después. El resto lo ponemos nosotros.",
      "Desayuna liviano y no tomes alcohol la noche anterior.",
      "Si usas lentes, dinos tu graduación: tenemos algunas máscaras con aumento."
    ]
  },

  // Preguntas frecuentes. Si la lista queda vacía, la sección no se muestra.
  preguntas: [
    { p: "¿Cuánto frío hace en el agua?", r: "Entre 8 y 12 grados según la época. Suena peor de lo que es: buceamos con trajes de 7 milímetros con capucha, guantes y botines, o con traje seco en los cursos avanzados. Los primeros minutos se sienten, después el cuerpo se acostumbra." },
    { p: "¿Qué pasa si hace mal tiempo?", r: "Lo miramos el día anterior y te avisamos por WhatsApp. Si el mar no está para salir, movemos la fecha sin costo. Acá el clima manda." },
    { p: "¿Hay un mínimo de edad?", r: "Para el bautismo y el curso inicial, 10 años con autorización de los padres. Para apnea pedimos 16. No hay máximo: hemos certificado gente de más de 60." },
    { p: "¿Puedo bucear si nunca he hecho deporte?", r: "Sí. El buceo recreativo es tranquilo, casi todo el trabajo lo hacen las aletas y el chaleco. Lo único que pedimos es el cuestionario médico; si marcas alguna condición, te pediremos un certificado de tu médico." },
    { p: "¿La certificación sirve en otros países?", r: "Sí. Es la misma credencial que se entrega en cualquier centro del mundo y no vence, aunque si pasas mucho tiempo sin bucear te recomendamos una inmersión de repaso." }
  ],

  // Equipo. Déjalo vacío ( [] ) hasta tener nombres y fotos reales; mientras tanto la sección no se muestra.
  // Ejemplo: { nombre: "Ana Pérez", rol: "Instructora", desc: "Bucea desde 2009. Da los cursos iniciales y los de apnea.", foto: "img/ana.jpg" }
  equipo: [],

  // Dónde bucean. "para" dice a quién le sirve el sitio.
  sitios: [
    { nombre: "La bahía", prof: "6 a 12 m", para: "Bautismos y primeras inmersiones", texto: "Protegida del viento, fondo de arena y bosque de algas. Acá hacemos casi todas las salidas del curso inicial." },
    { nombre: "La pared", prof: "12 a 30 m", para: "Buzos certificados", texto: "Una pared vertical de fiordo con anémonas, estrellas y esponjas de colores. La visibilidad varía mucho con la marea." },
    { nombre: "El naufragio", prof: "18 a 28 m", para: "Nivel avanzado o con guía", texto: "Un casco de unos 40 metros. Se recorre por fuera; no entramos." },
    { nombre: "El lago", prof: "5 a 25 m", para: "Apnea y práctica de flotabilidad", texto: "Agua dulce, sin corriente y con buena visibilidad. Lo usamos para apnea y para entrenar antes de ir al mar." }
  ]
};

/* ---------- 2. Cursos ----------
   nivel: "Inicial", "Apnea", "Avanzado", "Especialidad" o "Profesional"
   icono: mask, bubbles, depth, wave, lifebuoy, tank, flag, gauge, compass
   destacado: true para que aparezca en el inicio
   precio: texto libre ("$250.000", "Consultar", etc.)
   cover: "deep" (azul oscuro), "sand" (arena) o "" (claro)
*/
window.CURSOS = [
  {
    id: "bautismo", nombre: "Bautismo de buceo", nivel: "Inicial", icono: "bubbles", cover: "", destacado: true,
    resumen: "Para probar. Medio día, sin experiencia previa, con un instructor solo para ti.",
    duracion: "Medio día", inmersiones: "1", profundidad: "6 m", precio: "Consultar",
    requisitos: ["Tener 10 años o más", "Saber nadar", "Completar el cuestionario médico"],
    incluye: ["Charla de unos 30 minutos", "Todo el equipo", "Una inmersión acompañado por un instructor", "Fotos de la salida"],
    pasos: ["Charla: cómo respirar del regulador, cómo destapar los oídos y las tres señales básicas", "Práctica donde se hace pie", "Inmersión hasta 6 metros, el instructor a tu lado todo el tiempo"]
  },
  {
    id: "apnea-1", nombre: "Apnea nivel 1", nivel: "Apnea", icono: "depth", cover: "", destacado: true,
    resumen: "Bucear a pulmón con seguridad: respiración, relajación y técnica de descenso.",
    duracion: "2 días", inmersiones: "2 piscina + 2 mar", profundidad: "Hasta 16 m", precio: "Consultar",
    requisitos: ["Tener 16 años o más", "Saber nadar", "Cuestionario médico"],
    incluye: ["Teoría de respiración y fisiología", "Sesiones de piscina (estática y dinámica)", "Dos salidas al mar con boya y cabo", "Traje, aletas largas y lastre", "Certificación"],
    pasos: ["Respiración y relajación en seco", "Apnea estática y dinámica en piscina", "Pato, compensación y descenso por el cabo en el mar", "Seguridad y rescate de compañero"]
  },
  {
    id: "apnea-2", nombre: "Apnea nivel 2", nivel: "Apnea", icono: "depth", cover: "deep", destacado: false,
    resumen: "Más profundidad y más control. Compensación avanzada y entrenamiento.",
    duracion: "3 días", inmersiones: "2 piscina + 4 mar", profundidad: "Hasta 24 m", precio: "Consultar",
    requisitos: ["Apnea nivel 1 o equivalente", "Tener 18 años o más"],
    incluye: ["Compensación Frenzel", "Peso constante y libre inmersión", "Plan de entrenamiento", "Equipo completo", "Certificación"],
    pasos: ["Repaso y evaluación inicial", "Compensación avanzada y caída libre", "Sesiones progresivas de profundidad", "Rescate desde profundidad y evaluación"]
  },
  {
    id: "open-water", nombre: "Open Water Diver", nivel: "Inicial", icono: "mask", cover: "", destacado: true,
    resumen: "El curso inicial. Al terminar puedes bucear hasta 18 metros en cualquier parte del mundo.",
    duracion: "3 a 4 días", inmersiones: "4 + piscina", profundidad: "18 m", precio: "Consultar",
    requisitos: ["Tener 10 años o más", "Nadar 200 metros y flotar 10 minutos, sin tiempo", "Cuestionario médico"],
    incluye: ["Material de estudio digital", "Sesiones de piscina", "Cuatro inmersiones en el mar", "Equipo completo", "Credencial internacional"],
    pasos: ["Teoría, en línea o con nosotros", "Habilidades en piscina: vaciar la máscara, recuperar el regulador, controlar la flotabilidad", "Cuatro inmersiones en el mar aplicando lo mismo", "Examen escrito y entrega de la credencial"]
  },
  {
    id: "advanced", nombre: "Advanced Open Water", nivel: "Avanzado", icono: "wave", cover: "deep", destacado: true,
    resumen: "Cinco inmersiones distintas para llegar a 30 metros y afinar la flotabilidad.",
    duracion: "2 días", inmersiones: "5", profundidad: "30 m", precio: "Consultar",
    requisitos: ["Open Water o equivalente", "Tener 12 años o más"],
    incluye: ["Inmersión profunda y de navegación, obligatorias", "Tres a elección: flotabilidad, nocturna, naufragio, fotografía o deriva", "Equipo completo", "Credencial"],
    pasos: ["Repaso corto de teoría antes de cada inmersión", "Inmersión profunda, hasta 30 metros", "Navegación con brújula", "Las tres que elijas"]
  },
  {
    id: "rescue", nombre: "Rescue Diver", nivel: "Avanzado", icono: "lifebuoy", cover: "deep", destacado: false,
    resumen: "Prevenir problemas y ayudar a otros buzos. Es el curso que más cambia la manera de bucear.",
    duracion: "3 días", inmersiones: "Escenarios en el agua", profundidad: "—", precio: "Consultar",
    requisitos: ["Advanced Open Water", "Primeros auxilios y RCP vigentes (también lo dictamos)"],
    incluye: ["Teoría de autorrescate y rescate", "Escenarios prácticos en piscina y mar", "Credencial"],
    pasos: ["Autorrescate y manejo del estrés", "Ayudar a un buzo cansado o en pánico", "Buscar un buzo perdido", "Rescate de buzo inconsciente y traslado a la orilla"]
  },
  {
    id: "nitrox", nombre: "Nitrox", nivel: "Especialidad", icono: "tank", cover: "sand", destacado: false,
    resumen: "Más tiempo de fondo y menos cansancio con mezclas de aire enriquecido.",
    duracion: "1 día", inmersiones: "Opcional 2", profundidad: "Según mezcla", precio: "Consultar",
    requisitos: ["Open Water", "Tener 12 años o más"],
    incluye: ["Teoría", "Uso del analizador de oxígeno", "Credencial"],
    pasos: ["Qué es el nitrox y por qué ayuda", "Límites de profundidad según la mezcla", "Analizar y rotular un tanque"]
  },
  {
    id: "profundo", nombre: "Buceo profundo", nivel: "Especialidad", icono: "gauge", cover: "deep", destacado: false,
    resumen: "Planificar y hacer inmersiones hasta 40 metros.",
    duracion: "2 días", inmersiones: "4", profundidad: "40 m", precio: "Consultar",
    requisitos: ["Advanced Open Water", "Tener 15 años o más"],
    incluye: ["Teoría de narcosis y consumo", "Cuatro inmersiones progresivas", "Credencial"],
    pasos: ["Planificación de gas y límites", "Inmersiones escalonadas: 24, 30, 36 y 40 metros", "Paradas de seguridad y manejo de emergencias"]
  },
  {
    id: "divemaster", nombre: "Divemaster", nivel: "Profesional", icono: "compass", cover: "deep", destacado: false,
    resumen: "El primer nivel profesional. Guiar buzos certificados y asistir a instructores.",
    duracion: "4 a 8 semanas", inmersiones: "Mínimo 60 registradas al terminar", profundidad: "40 m", precio: "Consultar",
    requisitos: ["Rescue Diver", "Primeros auxilios vigentes", "40 inmersiones registradas al empezar", "Tener 18 años", "Certificado médico"],
    incluye: ["Teoría de física, fisiología y manejo de grupos", "Prácticas asistiendo cursos reales", "Evaluación de habilidades y natación", "Credencial profesional"],
    pasos: ["Teoría y exámenes", "Habilidades acuáticas y demostración de técnicas", "Prácticas guiando y asistiendo en cursos"]
  }
];

/* ---------- 3. Recursos ----------
   tipo: "Guía", "Checklist", "Tabla" o "Video"
   icono: hand, check, ear, gear, ruler, compass, play, book
   Para una guía: "contenido" es una lista de bloques { h: "subtítulo", p: "párrafo" }.
   Para señales: "signos" es una lista { ic, nombre, desc } (ic es el emoji de la mano).
   Para una tabla: "tabla" tiene "cabecera" y "filas".
   Para un video: "youtube" es el código del video (lo que va después de v= en el enlace).
*/
window.RECURSOS = [
  {
    id: "senales", tipo: "Guía", nombre: "Señales de mano", icono: "hand", cover: "",
    resumen: "Las señales básicas que hay que reconocer sin pensar.",
    intro: "Bajo el agua no se puede hablar. Estas señales son las mismas en todo el mundo. Cuando tu compañero te haga una, respóndele con la misma para confirmar que entendiste.",
    signos: [
      { ic: "👌", nombre: "OK / ¿Todo bien?", desc: "Pregunta y respuesta. No uses el pulgar arriba para esto." },
      { ic: "👍", nombre: "Subir", desc: "Terminar la inmersión y ascender." },
      { ic: "👎", nombre: "Bajar", desc: "Descender o seguir bajando." },
      { ic: "✋", nombre: "Alto / Espera", desc: "Detenerse y quedarse en el lugar." },
      { ic: "🫱", nombre: "Algo anda mal", desc: "Mano plana balanceándose. Después se señala qué." },
      { ic: "👆", nombre: "Mira / Allá", desc: "Señalar con el índice lo que se quiere mostrar." },
      { ic: "✊", nombre: "Poco aire (reserva)", desc: "Puño cerrado contra el pecho. Avisa que llegaste a la reserva." },
      { ic: "🫳", nombre: "Sin aire", desc: "Mano plana cortando el cuello. Es emergencia: compartir aire." },
      { ic: "👂", nombre: "No puedo igualar", desc: "Señalar la oreja. Subir un poco y volver a intentar." },
      { ic: "🫶", nombre: "Juntos", desc: "Índices juntos. Mantenerse cerca del compañero." }
    ]
  },
  {
    id: "checklist", tipo: "Checklist", nombre: "Chequeo antes de entrar al agua", icono: "check", cover: "sand",
    resumen: "La revisión de compañero en cinco pasos, siempre en el mismo orden.",
    intro: "Antes de cada inmersión revisa a tu compañero y deja que te revise. Se hace siempre igual para no olvidar nada.",
    contenido: [
      { h: "1. Chaleco", p: "Inflar y desinflar con el botón. Probar la purga. Saber dónde están las válvulas de descarga del compañero." },
      { h: "2. Lastre", p: "Confirmar que lleva el peso correcto y que el sistema de liberación rápida está libre. Saber cómo soltarlo." },
      { h: "3. Hebillas y correas", p: "Chaleco ajustado, tanque firme (levantarlo y sacudirlo), correas de aletas y máscara en su lugar." },
      { h: "4. Aire", p: "Tanque completamente abierto. Respirar del regulador principal y del alternativo mirando el manómetro: la aguja no debe moverse." },
      { h: "5. Revisión final", p: "Máscara, aletas, computador encendido, linterna si hace falta. Acordar la señal de entrada." }
    ]
  },
  {
    id: "equalizar", tipo: "Guía", nombre: "Cómo igualar los oídos", icono: "ear", cover: "",
    resumen: "Lo que más cuesta al principio, explicado paso a paso.",
    intro: "Al bajar, la presión del agua empuja el tímpano hacia adentro. Igualar es mandar aire al oído medio para compensar. Hay que hacerlo antes de sentir dolor, no después.",
    contenido: [
      { h: "Temprano y seguido", p: "La primera vez en la superficie, y después cada metro de descenso. Si esperas a sentir molestia, ya es tarde." },
      { h: "Maniobra de Valsalva", p: "Pinzar la nariz y soplar suave con la boca cerrada. Suave: nunca a la fuerza." },
      { h: "Si no iguala", p: "Sube medio metro, mira hacia arriba estirando el cuello, traga o mueve la mandíbula y vuelve a intentar. Si sigue sin igualar, se termina el descenso. No pasa nada, se intenta otro día." },
      { h: "Nunca resfriado", p: "Con la nariz congestionada el aire no llega al oído medio y puedes dañarte el tímpano. Los descongestionantes pueden pasar su efecto bajo el agua." }
    ]
  },
  {
    id: "equipo", tipo: "Guía", nombre: "El equipo básico", icono: "gear", cover: "sand",
    resumen: "Qué es cada cosa y qué conviene comprar primero.",
    intro: "En los cursos te prestamos todo. Si después decides comprar, este es el orden que recomendamos.",
    contenido: [
      { h: "Máscara, snorkel y aletas", p: "Lo primero que conviene tener propio. La máscara tiene que sellar en tu cara sin la correa puesta. No es cara y marca la diferencia." },
      { h: "Traje", p: "Acá, 7 milímetros con capucha como mínimo. Un traje a tu medida mantiene mucho mejor el calor que uno prestado." },
      { h: "Computador de buceo", p: "Te dice profundidad, tiempo y cuánto puedes quedarte sin paradas obligatorias. Vale más que cualquier otro accesorio." },
      { h: "Regulador y chaleco", p: "Son los más caros y los que más mantención requieren. Al principio conviene arrendarlos." },
      { h: "Accesorios", p: "Linterna, boya de señalización, cortalíneas y pizarra. La boya es obligatoria en nuestras salidas en bote." }
    ]
  },
  {
    id: "tabla-presion", tipo: "Tabla", nombre: "Presión y volumen según profundidad", icono: "ruler", cover: "deep",
    resumen: "Lo que le pasa al aire a medida que bajas.",
    intro: "Cada 10 metros de agua de mar suman una atmósfera de presión. El aire se comprime, ocupa menos y consumes más tanque. Por eso una inmersión a 30 metros dura mucho menos que una a 10.",
    tabla: {
      cabecera: ["Profundidad", "Presión total", "Volumen del aire", "Consumo relativo"],
      filas: [
        ["Superficie", "1 ATA", "1", "x1"],
        ["10 m", "2 ATA", "1/2", "x2"],
        ["20 m", "3 ATA", "1/3", "x3"],
        ["30 m", "4 ATA", "1/4", "x4"],
        ["40 m", "5 ATA", "1/5", "x5"]
      ]
    }
  },
  {
    id: "planificacion", tipo: "Guía", nombre: "Reglas que repetimos siempre", icono: "compass", cover: "deep",
    resumen: "Las que escucharás en cada salida.",
    intro: "Se planifica la inmersión y se bucea el plan. Estas son las reglas que no negociamos.",
    contenido: [
      { h: "Nunca contener la respiración", p: "Respirar siempre de forma lenta y continua. Es la regla más importante del buceo con tanque." },
      { h: "Subir despacio", p: "Máximo 9 metros por minuto, más lento que tus burbujas más chicas. Parada de seguridad de 3 minutos a 5 metros." },
      { h: "Lo profundo primero", p: "La parte más profunda de la inmersión va al principio; después se va subiendo de a poco." },
      { h: "Reserva de aire", p: "Se empieza a subir con 70 bar y se llega a la superficie con al menos 50." },
      { h: "Siempre en pareja", p: "Nadie bucea solo. Si pierdes a tu compañero, lo buscas un minuto y subes." },
      { h: "Después de bucear", p: "Nada de vuelos ni pasos de cordillera hasta 18 horas después de la última inmersión. Toma agua y descansa." }
    ]
  },
  {
    id: "video-flotabilidad", tipo: "Video", nombre: "Flotabilidad neutra", icono: "play", cover: "deep",
    resumen: "Video corto para ver antes de la segunda salida.",
    youtube: ""    // pega aquí el código del video de YouTube, por ejemplo "dQw4w9WgXcQ"
  }
];
