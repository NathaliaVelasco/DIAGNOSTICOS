/* El Árbol · Diagnóstico de clima y cultura organizacional · Simoné
   Definición única del instrumento: la usan la encuesta (index.html) y el tablero (resultados.html).
   Si cambias una pregunta, cámbiala aquí y ambas páginas se actualizan. */
window.ARBOL = {
  version: '2026-12',
  likert: ['Totalmente en desacuerdo', 'En desacuerdo', 'Ni de acuerdo ni en desacuerdo', 'De acuerdo', 'Totalmente de acuerdo'],
  secciones: [
    {
      id: 'raices', titulo: 'Las Raíces', sub: 'De dónde vienes en este árbol',
      texto: 'Solo cuatro datos generales, en rangos, para leer los resultados por grupos. Ninguno permite identificarte.',
      preguntas: [
        { id: 'rol', tipo: 'single', t: '¿Cuál es tu rol?', ops: ['Administrativo', 'Operativo'] },
        { id: 'proceso', tipo: 'single', t: '¿A qué proceso perteneces?', ops: ['Financiero', 'Comercial', 'Producción', 'Compras', 'Administración', 'Contable', 'Creativo', 'Mercadeo', 'Logístico'] },
        { id: 'gen', tipo: 'single', t: '¿En qué rango está tu año de nacimiento?', ops: ['Antes de 1965', '1965 a 1980', '1981 a 1996', '1997 o después'],
          etiquetas: ['Baby Boomers', 'Generación X', 'Millennials', 'Generación Z'] },
        { id: 'antig', tipo: 'single', t: '¿Cuánto tiempo llevas en la empresa?', ops: ['Menos de 1 año', '1 a 3 años', '3 a 5 años', '5 a 10 años', 'Más de 10 años'] }
      ]
    },
    {
      id: 'tronco', titulo: 'I. El Tronco', sub: 'Los pilares que sostienen la cultura',
      texto: 'Los momentos clave, los valores compartidos, las emociones que predominan, los recursos disponibles y las amenazas que enfrentan como equipo.',
      preguntas: [
        { id: 'q1', tipo: 'multi', n: 3, hasta: true, t: 'Hitos históricos. Selecciona hasta 3 que hayan marcado un antes y un después en la empresa.',
          ops: ['Expansión y crecimiento', 'Superación de una crisis (financiera, de talento humano u otra)', 'Cambio de liderazgo (nuevo gerente o CEO)', 'Lanzamiento de un producto o servicio innovador', 'Fusión o adquisición clave', 'Política ambiental o de sostenibilidad', 'Reconocimiento público o premio importante', 'Fortalecimiento comercial', 'Reestructuración del organigrama'] },
        { id: 'q2', tipo: 'multi', n: 4, t: 'Valores organizacionales. Elige los 4 que mejor definen el día a día en la empresa.',
          ops: ['Honestidad', 'Responsabilidad', 'Responsabilidad social', 'Calidad y excelencia', 'Respeto y diversidad', 'Trabajo en equipo', 'Innovación', 'Compromiso', 'Transparencia e integridad', 'Solidaridad', 'Profesionalismo', 'Adaptabilidad'] },
        { id: 'q3', tipo: 'multi', n: 4, t: 'Emociones predominantes. ¿Cuáles predominan en el ambiente laboral? Elige 4.',
          ops: ['Alegría', 'Agradecimiento', 'Generosidad', 'Esperanza', 'Confianza', 'Serenidad', 'Satisfacción', 'Frustración', 'Ansiedad', 'Miedo', 'Envidia', 'Resentimiento', 'Tristeza', 'Ira'],
          negativas: ['Frustración', 'Ansiedad', 'Miedo', 'Envidia', 'Resentimiento', 'Tristeza', 'Ira'] },
        { id: 'q4', tipo: 'multi', n: 3, t: 'Recursos clave. Elige los 3 más valiosos de la empresa.',
          ops: ['Talento y relaciones humanas', 'Tecnología avanzada', 'Infraestructura física (oficinas, equipos)', 'Procesos eficientes', 'Presupuesto sólido', 'Red de contactos y aliados', 'Gestión empresarial y de liderazgo'] },
        { id: 'q5', tipo: 'multi', n: 3, t: 'Amenazas críticas. ¿Cuáles son las 3 mayores amenazas?',
          ops: ['Inestabilidad económica', 'Factores políticos y sociales', 'Factores regulatorios', 'Competencia agresiva y desleal', 'Factores ambientales', 'Atraso tecnológico', 'Relación con proveedores', 'Pérdida de talento clave'] }
      ]
    },
    {
      id: 'hojas', titulo: 'II. Las Hojas', sub: 'Las palabras y creencias que alimentan la cultura',
      texto: 'Los mitos, imaginarios y discursos que moldean la identidad del equipo y su visión de futuro.',
      preguntas: [
        { id: 'q6', tipo: 'multi', n: 3, hasta: true, t: 'Frases recurrentes. Selecciona hasta 3 que escuches con frecuencia.',
          ops: ['"Póngase la camiseta"', '"Todo es para ayer"', '"Siempre se ha hecho así"', '"Aquí se trabaja bajo presión"', '"Somos una familia"', '"Innovar o morir"', '"El cliente siempre tiene la razón"', '"El que manda, manda, aunque mande mal"', '"Árbol que nace torcido nunca endereza"', '"Todo se puede lograr"', '"Solo basta con soñarlo para poder crearlo"', '"Nada es imposible"'] },
        { id: 'q7', tipo: 'multi', n: 2, t: 'Rituales positivos. ¿Cuáles de estas prácticas fortalecen a tu equipo? Elige 2.',
          ops: ['Reuniones semanales de coordinación', 'Celebración de metas cumplidas', 'Aprendizaje o capacitación continua', 'Retroalimentación constructiva', 'Actividades de integración (ej.: almuerzos en equipo)', 'Programas de bienestar según área, cargo o edad', 'Bonos de alimentación, bienestar o entretenimiento', 'Beneficios en salud (medicina prepagada, planes complementarios, prevención)'] }
      ]
    },
    {
      id: 'parasitos', titulo: 'III. Los Parásitos', sub: 'Lo que asfixia el crecimiento',
      texto: 'Hábitos y mecanismos de control que, si no se gestionan, obstaculizan el bienestar y el desarrollo humano y colectivo.',
      preguntas: [
        { id: 'q8', tipo: 'multi', n: 3, t: 'Hábitos negativos. Elige las 3 prácticas más perjudiciales.',
          ops: ['Chismes o rumores', 'Impuntualidad crónica', 'Falta de empatía entre áreas', 'Procesos obsoletos o desorganización', 'Comunicación agresiva o pasivo-agresiva', 'Resistencia al cambio', 'Falta de comunicación interna', 'Liderazgos autoritarios y piramidales'] },
        { id: 'q9', tipo: 'multi', n: 2, t: 'Sistemas de control. ¿Cuáles de estos métodos se usan para gestionar al personal? Elige 2.',
          ops: ['Evaluación de desempeño formal', 'Seguimiento diario de tareas', 'Retroalimentación 360°', 'Vigilancia estricta (cámaras, reportes)', 'Sanciones disciplinarias', 'Despidos continuos y poco justificados'] }
      ]
    },
    {
      id: 'aguila', titulo: 'IV. El Águila', sub: 'Liderazgo y cercanía',
      texto: 'El águila marca el rumbo del vuelo. Piensa en tu jefe directo e indica qué tan de acuerdo estás con cada afirmación.',
      indice: 'Índice Águila',
      preguntas: [
        { id: 'aguila', tipo: 'likert', items: [
          { id: 'q10', t: 'Mi líder directo me brinda retroalimentación clara y oportuna sobre mi desempeño.' },
          { id: 'q11', t: 'Puedo expresar mis ideas o desacuerdos a mi líder sin temor a represalias.' },
          { id: 'q12', t: 'Mi líder se preocupa genuinamente por mi bienestar y mi desarrollo profesional.' },
          { id: 'q13', t: 'Mi líder comunica con claridad las prioridades y lo que espera de mí.' },
          { id: 'q14', t: 'Mi líder reconoce mi trabajo cuando lo hago bien.' },
          { id: 'q15', t: 'Mi líder es coherente: lo que dice coincide con lo que hace.' },
          { id: 'q16', t: 'Mi líder trata a todas las personas del equipo con justicia, sin favoritismos.' }
        ] },
        { id: 'q17', tipo: 'single', t: '¿Cómo vuela el águila de tu equipo? Elige la imagen que mejor describe a tu líder la mayor parte del tiempo.',
          ops: ['Águila que guía', 'Oso que protege', 'Búho que acompaña', 'Halcón que vigila', 'Avestruz que se esconde', 'Pavo real que brilla solo', 'Pájaro de paso'],
          desc: ['Tiene visión, marca el rumbo y explica el porqué.', 'Cuida al equipo y da la cara por él.', 'Escucha, analiza y decide con calma.', 'Controla de cerca y se enfoca en los errores.', 'Evita los conflictos y las decisiones difíciles.', 'Cuida su imagen y se queda con el crédito.', 'Casi no está presente en el día a día del equipo.'],
          negativas: ['Halcón que vigila', 'Avestruz que se esconde', 'Pavo real que brilla solo', 'Pájaro de paso'] }
      ]
    },
    {
      id: 'savia', titulo: 'V. La Savia', sub: 'Carga laboral y bienestar',
      texto: 'La savia recorre el árbol y lo mantiene vivo. Indica si tu ritmo de trabajo te nutre o te desgasta.',
      indice: 'Índice Savia',
      preguntas: [
        { id: 'savia', tipo: 'likert', items: [
          { id: 'q18', t: 'Mi carga de trabajo es manejable dentro de mi jornada laboral.' },
          { id: 'q19', t: 'La empresa respeta mis espacios de descanso y mi equilibrio entre vida personal y laboral.' },
          { id: 'q20', t: 'En mi día a día cuento con un ambiente seguro para hablar si me siento sobrepasado/a o agotado/a.' },
          { id: 'q21', t: 'Cuento con las herramientas y los recursos necesarios para hacer bien mi trabajo.' },
          { id: 'q22', t: 'Las metas que me asignan son realistas para el tiempo y los recursos disponibles.' },
          { id: 'q23', t: 'Puedo cumplir con mi trabajo sin extender mi jornada ni usar mis días de descanso.' },
          { id: 'q24', t: 'Al terminar la semana me queda energía para mi vida personal.' }
        ] },
        { id: 'q25', tipo: 'single', t: 'En el último mes, ¿con qué frecuencia te has sentido agotado/a por el trabajo?',
          ops: ['Nunca', 'Rara vez', 'Algunas veces', 'Con frecuencia', 'Siempre'] }
      ]
    },
    {
      id: 'animales', titulo: 'VI. Los Habitantes', sub: 'Cómo te ves tú dentro del árbol',
      texto: 'Cada árbol tiene sus habitantes. No pienses en el equipo: piensa en ti, en cómo actúas y te sientes hoy en la empresa.',
      preguntas: [
        { id: 'q26', tipo: 'animal', t: '¿Qué habitante del árbol eres tú en tu trabajo? Elige 1.',
          ops: ['Águila', 'Búho', 'Colibrí', 'Tucán', 'Guacamaya', 'Carpintero', 'Ardilla', 'Abeja', 'Hormiga', 'Mono', 'Perezoso', 'Camaleón', 'Oso de anteojos', 'Mariposa', 'Araña', 'Paloma'],
          desc: ['Miro lejos, marco el rumbo y decido rápido.', 'Observo, analizo y decido con datos y calma.', 'Llevo energía e ideas de un lado a otro; no me quedo quieto/a.', 'Comunico, conecto y animo; me hago notar.', 'Soy expresivo/a y sociable; trabajo mejor en grupo.', 'Persisto y soy metódico/a hasta que el trabajo queda hecho.', 'Planifico y guardo recursos; siempre tengo un plan B.', 'Trabajo con disciplina y orden para el colectivo.', 'Sostengo el día a día con constancia, sin hacer ruido.', 'Soy ágil y recursivo/a; encuentro salidas creativas.', 'Voy a mi ritmo y cuido mi energía; no me dejo apresurar.', 'Me adapto rápido y leo bien el ambiente.', 'Protejo a los míos y doy la cara por el equipo.', 'Estoy en transformación; vivo un momento de cambio.', 'Tejo redes; conozco a todos y sé cómo funciona todo.', 'Busco la armonía; concilio y evito los conflictos.'] },
        { id: 'q27', tipo: 'color', t: '¿Qué color te representa hoy en tu trabajo? Elige 1.',
          ops: ['Rojo', 'Naranja', 'Amarillo', 'Verde', 'Azul', 'Índigo', 'Violeta', 'Rosa', 'Dorado'],
          hex: ['#d7263d', '#f26b21', '#f5c400', '#2e9e4f', '#1e88e5', '#283593', '#7b3fa0', '#f28cb1', '#b8892d'],
          desc: ['Energía, acción e independencia. Necesito autonomía o me aburro.', 'Entusiasmo y emoción. Disfruto el contacto humano y lo sensorial.', 'Curiosidad y razón. Necesito retos que me estimulen la mente.', 'Equilibrio y calma. Necesito mi propio espacio y estabilidad.', 'Comunicación. Necesito expresarme y sentirme escuchado/a.', 'Intuición y profundidad. Observo más de lo que digo.', 'Creatividad e imaginación. Me mueven las ideas nuevas.', 'Calidez y optimismo. Veo lo mejor de cada persona.', 'Guía y logro. Me gusta enseñar y valoro el reconocimiento.'] }
      ]
    },
    {
      id: 'frutos', titulo: 'VII. Los Frutos', sub: 'Pertenencia, sentido y futuro',
      texto: 'Los frutos son lo que el árbol entrega cuando está sano. Indica qué tan de acuerdo estás con cada afirmación.',
      indice: 'Índice Frutos',
      preguntas: [
        { id: 'frutos', tipo: 'likert', items: [
          { id: 'q28', t: 'Sé cómo mi trabajo contribuye a los objetivos de la empresa.' },
          { id: 'q29', t: 'Los valores que la empresa dice tener se viven en el día a día.' },
          { id: 'q30', t: 'La comunicación entre áreas fluye y la información me llega a tiempo.' },
          { id: 'q31', t: 'Mi trabajo es reconocido cuando aporto resultados.' },
          { id: 'q32', t: 'Tengo oportunidades reales de aprender y crecer aquí.' },
          { id: 'q33', t: 'Me veo trabajando en esta empresa dentro de un año.' }
        ] },
        { id: 'q34', tipo: 'nps', t: 'Del 0 al 10, ¿qué tan probable es que recomiendes esta empresa a un amigo o familiar como lugar para trabajar?' },
        { id: 'q35', tipo: 'text', opcional: true, t: 'Si pudieras cambiar una sola cosa para que este árbol crezca más sano, ¿cuál sería?',
          ayuda: 'Opcional. Por favor no escribas nombres de personas.' }
      ]
    }
  ]
};
