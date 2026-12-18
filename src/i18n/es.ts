import type { Dictionary } from "./pt";

export const es: Dictionary = {
  htmlLang: "es",
  languageName: "Español",
  meta: {
    title: "Henrique_dev",
    description:
      "Portafolio de Henrique Batista Veloso, desarrollador full stack en Belo Horizonte, Brasil. Proyectos en React, Vue, Node.js y PostgreSQL, de la base de datos al despliegue.",
  },
  nav: {
    label: "Secciones",
    languages: "Idioma",
    skip: "Saltar al contenido",
    projects: "Proyectos",
    experience: "Experiencia",
    contact: "Contacto",
  },
  hero: {
    lead: "Desarrollador full stack, de la base de datos al despliegue.",
    place: "Belo Horizonte, Brasil",
    portrait: "Retrato de Henrique sonriendo, impreso en trama coral y verde",
    projects: "Ver proyectos",
    contact: "Hablemos",
  },
  financas: {
    name: "Finanças\ndo Casal",
    summary:
      "Una app de finanzas para parejas que muestra cuánto queda libre para gastar en el mes, contando lo que todavía va a pasar.",
    points: [
      "El número principal sale del día más ajustado del futuro: los gastos previstos y las facturas de la tarjeta ya están incluidos.",
      "El motor de previsión está hecho de funciones puras, sin base de datos ni red, y cubierto por pruebas.",
      "El dinero siempre se guarda en centavos enteros, así las cuotas y los repartos cuadran.",
    ],
    status:
      "En línea, con registro solo por invitación. Las pantallas están en portugués y usan datos de ejemplo.",
    code: "Ver el código",
    screens: {
      home: "Pantalla de inicio en el móvil: monto libre para gastar, saldo total y lista de cuentas",
      entry: "Formulario de nuevo movimiento en el móvil",
      list: "Lista de movimientos del mes en el móvil",
    },
  },
  dojo: {
    name: "DSA\nDojo",
    summary:
      "Para estudiar estructuras de datos y algoritmos aprendiendo el razonamiento, no solo la respuesta.",
    points: [
      "Cada problema es una ficha de siete pasos, y cada paso solo se abre manteniendo pulsado el botón. La fricción es a propósito.",
      "El sitio corre en Vercel, la API en FastAPI en Render y la base de datos en Neon, con una prueba automática diaria.",
    ],
    status:
      "En línea, en portugués, con el primer problema completo. Ejecutar el código y el tutor de IA siguen en construcción.",
    open: "Abrir DSA Dojo",
    code: "Ver el código",
    screens: {
      problem:
        "Pantalla del problema Two Sum: pasos a la izquierda, editor de código y casos de prueba a la derecha",
      phone:
        "El mismo problema en el móvil, con un paso abierto y los siguientes cerrados",
    },
  },
  more: {
    title: "Otros proyectos",
    items: {
      labeddit:
        "Red social al estilo de Reddit, con publicaciones, comentarios y votos. Proyecto final del bootcamp de Labenu.",
      banco:
        "Banco ficticio en Node.js: crear cuenta, depositar, retirar y consultar el saldo. En curso.",
      toughts:
        "Sitio para publicar pensamientos, hecho en un curso de Node.js.",
    },
    all: "Todos los repositorios en GitHub",
  },
  experience: {
    title: "Experiencia",
    role: "Desarrollador full stack",
    company: "Épora Educacional",
    summary:
      "Desarrollo una plataforma educativa en producción, de la pantalla al servidor.",
    areas: [
      ["Front-end", "Vue 3 y Pinia"],
      ["Back-end", "Node.js, Express, Sequelize y MySQL"],
      ["Infraestructura", "Docker, GitHub Actions y AWS"],
      ["IA", "Integraciones con OpenAI"],
    ],
    educationTitle: "Formación",
    education: [
      ["Ingeniería de Software", "Carrera universitaria en curso"],
      ["Desarrollo web full stack", "Bootcamp de Labenu"],
    ],
    studyingTitle: "Estudiando ahora",
    studying: "Java, AWS DevOps y CI/CD",
  },
  contact: {
    title: "¿Hablamos?",
    summary: "Busco un puesto full stack y también acepto proyectos freelance.",
    email: "Correo",
    cv: "Currículum en PDF",
    portrait: "Detalle del retrato de Henrique",
    newTab: "(se abre en una pestaña nueva)",
    send: "Enviar un correo",
    copy: "Copiar",
    copied: "Dirección copiada",
    copyFailed: "No se pudo copiar el correo",
    top: "Volver arriba",
  },
  notFound: {
    title: "Página\nno encontrada",
    text: "Esta dirección no existe o cambió.",
    back: "Volver al inicio",
  },
};
