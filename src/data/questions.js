// Banco normalizado del simulador: 200 preguntas
// Distribución: 40 preguntas por cada uno de los 5 módulos
// Compatible con: import { questions } from './data/questions'

export const questions = [
  {
    "id": "BIM-001",
    "category": "Fundamentos BIM",
    "question": "¿Qué describe mejor BIM?",
    "options": [
      "Una aplicación de modelado 3D",
      "Una representación digital compartida de un activo para apoyar decisiones",
      "Un formato propietario",
      "Una técnica de renderizado"
    ],
    "correctAnswer": 1,
    "explanation": "BIM facilita diseño, construcción y operación mediante una representación digital compartida."
  },
  {
    "id": "BIM-002",
    "category": "Gestión de la información",
    "question": "¿Qué incluye el PIM?",
    "options": [
      "Licencias de software",
      "Solo modelos geométricos",
      "Documentos como planos, informes y manuales",
      "Solo el BEP"
    ],
    "correctAnswer": 2,
    "explanation": "El Modelo de Información del Proyecto incluye modelos, datos y documentación del proyecto."
  },
  {
    "id": "BIM-003",
    "category": "Gestión de la información",
    "question": "¿Qué significa AIM?",
    "options": [
      "Modelo de Información del Activo",
      "Mantenimiento Automatizado del Inventario",
      "Administración Integrada del Modelo",
      "Análisis de Información del Modelo"
    ],
    "correctAnswer": 0,
    "explanation": "AIM significa Modelo de Información del Activo y se utiliza principalmente durante la operación."
  },
  {
    "id": "BIM-004",
    "category": "Gestión de la información",
    "question": "Según ISO 19650-1, la Etapa 1 utiliza principalmente:",
    "options": [
      "2D y 3D",
      "Solo openBIM",
      "Modelos federados",
      "Gemelos digitales"
    ],
    "correctAnswer": 0,
    "explanation": "La Etapa 1 se asocia al trabajo 2D y 3D con gestión de información limitada."
  },
  {
    "id": "BIM-005",
    "category": "Fundamentos BIM",
    "question": "¿Qué caracteriza la Etapa 2 de madurez?",
    "options": [
      "Solo CAD 2D",
      "Aplicación de ISO 19650-1 y 2 y funciones de gestión de información",
      "Un único software obligatorio",
      "Ausencia de CDE"
    ],
    "correctAnswer": 1,
    "explanation": "La Etapa 2 incorpora modelos coordinados y funciones formales de gestión de información."
  },
  {
    "id": "BIM-006",
    "category": "Fundamentos BIM",
    "question": "¿Qué es LOD?",
    "options": [
      "Level of Data",
      "Level of Drawing",
      "Level of Development",
      "List of Documents"
    ],
    "correctAnswer": 2,
    "explanation": "LOD es Level of Development, el grado de desarrollo de un elemento del modelo."
  },
  {
    "id": "BIM-007",
    "category": "Fundamentos BIM",
    "question": "¿Qué permite el LOD a los autores?",
    "options": [
      "Definir para qué pueden utilizarse sus modelos",
      "Restringir automáticamente accesos",
      "Eliminar requisitos",
      "Convertir cualquier archivo a IFC"
    ],
    "correctAnswer": 0,
    "explanation": "Permite comunicar la utilidad y las limitaciones de los elementos modelados."
  },
  {
    "id": "BIM-008",
    "category": "Gestión de la información",
    "question": "¿Qué puede modificar el AIM durante la operación?",
    "options": [
      "Un evento desencadenante",
      "Un cambio de color",
      "Una reunión comercial",
      "Una licencia CAD"
    ],
    "correctAnswer": 0,
    "explanation": "Los eventos desencadenantes pueden iniciar actividades operativas y modificar el modelo de información."
  },
  {
    "id": "BIM-009",
    "category": "Fundamentos BIM",
    "question": "¿Cómo se denomina una colección coordinada de modelos?",
    "options": [
      "Modelo aislado",
      "Modelo federado",
      "Modelo renderizado",
      "Modelo propietario"
    ],
    "correctAnswer": 1,
    "explanation": "Un modelo federado reúne varios modelos de información coordinados."
  },
  {
    "id": "BIM-010",
    "category": "Fundamentos BIM",
    "question": "¿Por qué avanzó la adopción de BIM?",
    "options": [
      "Por una mayor conciencia de la ineficacia del sector",
      "Por eliminar todos los contratos",
      "Por el aumento de renders",
      "Por sustituir la construcción"
    ],
    "correctAnswer": 0,
    "explanation": "La fragmentación y los problemas de productividad impulsaron la adopción de BIM."
  },
  {
    "id": "BIM-011",
    "category": "Implantación BIM",
    "question": "La colaboración digital ayuda a:",
    "options": [
      "Entregar la información correcta a la persona adecuada en el momento oportuno",
      "Eliminar todos los agentes",
      "Trabajar sin requisitos",
      "Evitar cualquier reunión"
    ],
    "correctAnswer": 0,
    "explanation": "Su objetivo es mejorar el flujo de información y la toma de decisiones."
  },
  {
    "id": "BIM-012",
    "category": "Fundamentos BIM",
    "question": "¿Durante qué periodo puede utilizarse BIM?",
    "options": [
      "Solo diseño",
      "Solo construcción",
      "Durante todo el ciclo de vida",
      "Solo operación"
    ],
    "correctAnswer": 2,
    "explanation": "BIM aporta valor desde la planificación hasta la operación y el fin de vida."
  },
  {
    "id": "BIM-013",
    "category": "Beneficios de BIM",
    "question": "¿Qué puede ayudar a predecir retrasos?",
    "options": [
      "IFC por sí solo",
      "Planificación 4D basada en modelos",
      "Presupuestos más ajustados",
      "Más correos electrónicos"
    ],
    "correctAnswer": 1,
    "explanation": "BIM 4D vincula el modelo con el tiempo para analizar la planificación."
  },
  {
    "id": "BIM-014",
    "category": "Implantación BIM",
    "question": "¿Qué reduce la colaboración BIM?",
    "options": [
      "La variedad arquitectónica",
      "La fragmentación de los flujos de trabajo",
      "La información disponible",
      "La responsabilidad"
    ],
    "correctAnswer": 1,
    "explanation": "La colaboración integra procesos y reduce silos de información."
  },
  {
    "id": "BIM-015",
    "category": "Beneficios de BIM",
    "question": "¿Qué beneficio aporta BIM a propietarios y operadores?",
    "options": [
      "Elimina el mantenimiento",
      "Integra requisitos operacionales desde fases tempranas",
      "Elimina aprobaciones",
      "Obliga a usar un proveedor"
    ],
    "correctAnswer": 1,
    "explanation": "Incorporar requisitos operacionales en diseño mejora el valor durante la operación."
  },
  {
    "id": "BIM-016",
    "category": "Gestión de la información",
    "question": "¿Cómo se mitiga una mala gestión de información?",
    "options": [
      "Acelerando la obra",
      "Con requisitos claramente definidos por el cliente",
      "Eliminando coordinación",
      "Usando solo PDF"
    ],
    "correctAnswer": 1,
    "explanation": "Los requisitos claros definen qué información se necesita, cuándo y para qué."
  },
  {
    "id": "BIM-017",
    "category": "Implantación BIM",
    "question": "¿Qué debe evaluar una auditoría de servicios TI?",
    "options": [
      "Solo software 3D",
      "Software, servidores y redes",
      "Solo proveedores CDE",
      "Solo planos 2D"
    ],
    "correctAnswer": 1,
    "explanation": "La evaluación de capacidad tecnológica incluye infraestructura, software, servidores y redes."
  },
  {
    "id": "BIM-018",
    "category": "Gestión de la información",
    "question": "¿Cómo debe entregarse la información?",
    "options": [
      "Por correos ad hoc",
      "Cuando el autor quiera",
      "Mediante intercambios predefinidos",
      "Solo al final"
    ],
    "correctAnswer": 2,
    "explanation": "Los intercambios deben planificarse conforme a los requisitos de información."
  },
  {
    "id": "BIM-019",
    "category": "Gestión de la información",
    "question": "¿Para qué proyecto es relevante un BEP?",
    "options": [
      "Solo proyectos complejos",
      "Solo construcción",
      "Para cualquier proyecto, adaptado a su complejidad",
      "Solo diseño"
    ],
    "correctAnswer": 2,
    "explanation": "El BEP organiza la ejecución BIM y debe ser proporcional a las necesidades del proyecto."
  },
  {
    "id": "BIM-020",
    "category": "Gestión de la información",
    "question": "¿Quién crea habitualmente los EIR iniciales?",
    "options": [
      "El adjudicador o alguien designado por él",
      "Cada modelador",
      "El proveedor de software",
      "Solo el coordinador BIM"
    ],
    "correctAnswer": 0,
    "explanation": "El adjudicador define los requisitos de intercambio de información."
  },
  {
    "id": "BIM-021",
    "category": "Gestión de la información",
    "question": "¿Qué debe registrar un CDE?",
    "options": [
      "Solo la versión vigente",
      "Cambios y revisiones de archivos",
      "Solo modelos 3D",
      "Únicamente correos"
    ],
    "correctAnswer": 1,
    "explanation": "El control de versiones y revisiones reduce el riesgo de usar información desactualizada."
  },
  {
    "id": "BIM-022",
    "category": "Gestión de la información",
    "question": "¿Qué debe incluir un BEP?",
    "options": [
      "Flujos de coordinación e intercambio",
      "La fecha de demolición únicamente",
      "Solo licencias",
      "Los OIR completos como sustituto"
    ],
    "correctAnswer": 0,
    "explanation": "El BEP describe métodos, responsabilidades, coordinación e intercambio de información."
  },
  {
    "id": "BIM-023",
    "category": "Implantación BIM",
    "question": "¿Cómo puede evaluarse la capacidad BIM de la cadena de suministro?",
    "options": [
      "Con cuestionarios de precalificación",
      "Solo revisando finanzas",
      "Con un test de dibujo",
      "Comprobando que existe correo"
    ],
    "correctAnswer": 0,
    "explanation": "La aptitud y capacidad pueden evaluarse antes de adjudicar mediante cuestionarios o entrevistas."
  },
  {
    "id": "BIM-024",
    "category": "Gestión de la información",
    "question": "¿Quién acuerda el BEP?",
    "options": [
      "Solo el adjudicador",
      "Solo diseño",
      "Las partes implicadas en la ejecución estratégica",
      "Solo operaciones"
    ],
    "correctAnswer": 2,
    "explanation": "El BEP requiere acuerdo y coordinación entre las partes relevantes."
  },
  {
    "id": "BIM-025",
    "category": "Gestión de la información",
    "question": "¿Qué contiene el estado archivado de un CDE?",
    "options": [
      "Trabajo en curso actual",
      "Un diario o registro de información intercambiada",
      "Solo archivos eliminados",
      "Solo modelos nativos"
    ],
    "correctAnswer": 1,
    "explanation": "El archivo conserva el historial y registro de los intercambios."
  },
  {
    "id": "BIM-026",
    "category": "Gestión de la información",
    "question": "¿Qué debe indicar el MIDP?",
    "options": [
      "Quién entrega qué información y cuándo",
      "Solo el software",
      "El coste del edificio",
      "Solo incidencias"
    ],
    "correctAnswer": 0,
    "explanation": "El plan maestro de entrega identifica responsables, contenidos y fechas."
  },
  {
    "id": "BIM-027",
    "category": "Gestión de la información",
    "question": "¿Qué serie regula la gestión de información entre adjudicador y adjudicatarios?",
    "options": [
      "ISO 55000",
      "ISO 41000",
      "ISO 19650",
      "ISO 12006 únicamente"
    ],
    "correctAnswer": 2,
    "explanation": "La serie ISO 19650 establece conceptos y procesos de gestión de información BIM."
  },
  {
    "id": "BIM-028",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué es IFC?",
    "options": [
      "Un estándar ISO abierto y neutral para intercambiar datos",
      "Un software",
      "Un sistema de correo",
      "Un contrato"
    ],
    "correctAnswer": 0,
    "explanation": "IFC permite intercambiar información del entorno construido entre aplicaciones."
  },
  {
    "id": "BIM-029",
    "category": "openBIM y buildingSMART",
    "question": "¿Para qué se usa principalmente IFC?",
    "options": [
      "Editar geometría nativa",
      "Coordinar modelos e intercambiar información",
      "Gestionar nóminas",
      "Crear contratos"
    ],
    "correctAnswer": 1,
    "explanation": "IFC apoya coordinación, intercambio y conservación de información a largo plazo."
  },
  {
    "id": "BIM-030",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué es una MVD?",
    "options": [
      "Una alternativa a IFC",
      "Un subconjunto o vista filtrada del esquema IFC",
      "Un programa de modelado",
      "Un contrato digital"
    ],
    "correctAnswer": 1,
    "explanation": "Una Model View Definition selecciona la parte de IFC necesaria para un intercambio."
  },
  {
    "id": "BIM-031",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué es BCF?",
    "options": [
      "BIM Collaboration Format",
      "Building Contract Form",
      "Base Classification File",
      "BIM Calculation Framework"
    ],
    "correctAnswer": 0,
    "explanation": "BCF permite comunicar incidencias basadas en modelos entre aplicaciones."
  },
  {
    "id": "BIM-032",
    "category": "openBIM y buildingSMART",
    "question": "¿Dónde se editan normalmente los BCF?",
    "options": [
      "En herramientas de coordinación",
      "Solo en hojas de cálculo",
      "En un editor de texto obligatorio",
      "En software financiero"
    ],
    "correctAnswer": 0,
    "explanation": "Las herramientas de coordinación gestionan incidencias BCF vinculadas al modelo."
  },
  {
    "id": "BIM-033",
    "category": "openBIM y buildingSMART",
    "question": "¿Para qué sirve bSDD?",
    "options": [
      "Identificar universalmente objetos y propiedades",
      "Crear renders",
      "Planificar costes",
      "Sustituir IFC"
    ],
    "correctAnswer": 0,
    "explanation": "buildingSMART Data Dictionary ofrece vocabularios y definiciones compartidas."
  },
  {
    "id": "BIM-034",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué contiene bSDD?",
    "options": [
      "Una biblioteca de objetos y atributos",
      "Solo proyectos terminados",
      "Contratos tipo",
      "Modelos geométricos completos"
    ],
    "correctAnswer": 0,
    "explanation": "bSDD estructura conceptos, objetos, propiedades y relaciones."
  },
  {
    "id": "BIM-035",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué caracteriza openBIM?",
    "options": [
      "Un único proveedor",
      "Colaboración neutral respecto a proveedores y estándares abiertos",
      "Software gratuito obligatorio",
      "Solo archivos IFC"
    ],
    "correctAnswer": 1,
    "explanation": "openBIM promueve flujos abiertos, interoperables y no propietarios."
  },
  {
    "id": "BIM-036",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué ventaja ofrece openBIM?",
    "options": [
      "Usar varias aplicaciones en un proyecto",
      "Eliminar requisitos",
      "Evitar la coordinación",
      "Convertir todo en PDF"
    ],
    "correctAnswer": 0,
    "explanation": "Permite elegir herramientas diversas manteniendo intercambios interoperables."
  },
  {
    "id": "BIM-037",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué es IDS?",
    "options": [
      "Una especificación interpretable por ordenador de requisitos de información",
      "Un visor 3D",
      "Un formato de render",
      "Un contrato"
    ],
    "correctAnswer": 0,
    "explanation": "IDS define objetos, clasificaciones, propiedades, valores y unidades requeridos."
  },
  {
    "id": "BIM-038",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué hace openCDE?",
    "options": [
      "Conecta aplicaciones con CDE mediante APIs",
      "Sustituye el CDE",
      "Solo convierte IFC",
      "Gestiona nóminas"
    ],
    "correctAnswer": 0,
    "explanation": "Las open APIs permiten compartir documentos desde distintas aplicaciones."
  },
  {
    "id": "BIM-039",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué aporta el servicio UCM?",
    "options": [
      "Compartir casos de uso y mejores prácticas",
      "Ocultar experiencias",
      "Crear software propietario",
      "Eliminar requisitos"
    ],
    "correctAnswer": 0,
    "explanation": "Use Case Management hace accesibles casos de uso y prácticas del sector."
  },
  {
    "id": "BIM-040",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué es IDM?",
    "options": [
      "Un manual que describe procesos y requisitos de intercambio",
      "Un software",
      "Un modelo geométrico",
      "Un CDE"
    ],
    "correctAnswer": 0,
    "explanation": "Information Delivery Manual especifica procesos, participantes e información necesaria."
  },
  {
    "id": "BIM-041",
    "category": "Implantación BIM",
    "question": "¿Qué riesgo existe si BIM no se alinea con la estrategia empresarial?",
    "options": [
      "Una inversión desperdiciada",
      "Más interoperabilidad",
      "Menor necesidad de formación",
      "Eliminación de costes"
    ],
    "correctAnswer": 0,
    "explanation": "Sin alineación estratégica, la inversión puede no generar beneficios organizativos."
  },
  {
    "id": "BIM-042",
    "category": "Implantación BIM",
    "question": "¿Qué beneficio organizativo aporta BIM?",
    "options": [
      "Racionalizar y mejorar procesos internos",
      "Eliminar personal",
      "Evitar colaboración",
      "Suprimir mantenimiento"
    ],
    "correctAnswer": 0,
    "explanation": "La implantación debe mejorar procesos, información y toma de decisiones."
  },
  {
    "id": "BIM-043",
    "category": "Implantación BIM",
    "question": "¿Qué reto habitual plantea adoptar BIM?",
    "options": [
      "Costes de software y formación",
      "Exceso de estándares comunes",
      "Ausencia de datos",
      "Eliminación de cambios"
    ],
    "correctAnswer": 0,
    "explanation": "La tecnología, formación, capacidades y gestión del cambio son retos habituales."
  },
  {
    "id": "BIM-044",
    "category": "Implantación BIM",
    "question": "¿Cómo puede medirse la madurez BIM?",
    "options": [
      "Evaluando capacidades de trabajadores y recursos",
      "Solo por ingresos",
      "Por número de renders",
      "Por tamaño de oficina"
    ],
    "correctAnswer": 0,
    "explanation": "La evaluación combina personas, procesos, información y tecnología."
  },
  {
    "id": "BIM-045",
    "category": "Implantación BIM",
    "question": "¿Qué debe aportar un plan estratégico BIM?",
    "options": [
      "Un punto de referencia para medir el progreso",
      "Solo una lista de software",
      "Una reducción automática de plantilla",
      "Un modelo IFC"
    ],
    "correctAnswer": 0,
    "explanation": "La estrategia permite evaluar, alinear objetivos y mejorar la madurez."
  },
  {
    "id": "BIM-046",
    "category": "Implantación BIM",
    "question": "¿Qué pueden incluir las normas de seguridad de datos?",
    "options": [
      "Gestión de derechos de acceso a servidores o nube",
      "Copias solo en discos personales",
      "Enviar modelos solo por email",
      "Acceso libre universal"
    ],
    "correctAnswer": 0,
    "explanation": "El control de acceso es una medida básica de seguridad de información."
  },
  {
    "id": "BIM-047",
    "category": "Implantación BIM",
    "question": "¿Qué debe hacerse con las medidas de seguridad?",
    "options": [
      "Probarlas para verificar que funcionan y están actualizadas",
      "Probarlas solo tras una brecha",
      "No revisarlas",
      "Delegarlas al modelador"
    ],
    "correctAnswer": 0,
    "explanation": "Las medidas requieren pruebas y revisión continua."
  },
  {
    "id": "BIM-048",
    "category": "Implantación BIM",
    "question": "¿Qué tres ámbitos se evalúan al implantar BIM?",
    "options": [
      "Personas, procesos y tecnología",
      "Diseño, color y render",
      "Coste, venta y marketing",
      "Correo, PDF y CAD"
    ],
    "correctAnswer": 0,
    "explanation": "La capacidad BIM depende del equilibrio entre personas, procesos y tecnología."
  },
  {
    "id": "BIM-049",
    "category": "Gestión de la información",
    "question": "¿Qué función tiene el CDE?",
    "options": [
      "Ser la fuente acordada para reunir, gestionar y distribuir información",
      "Guardar solo modelos finales",
      "Sustituir el BEP",
      "Eliminar responsabilidades"
    ],
    "correctAnswer": 0,
    "explanation": "El CDE aplica un procedimiento acordado para gestionar contenedores de información."
  },
  {
    "id": "BIM-050",
    "category": "Gestión de la información",
    "question": "¿Quién conserva la responsabilidad sobre un contenedor en el CDE?",
    "options": [
      "La organización que lo produjo",
      "El proveedor del CDE",
      "Cualquier usuario",
      "Nadie"
    ],
    "correctAnswer": 0,
    "explanation": "Compartir información en el CDE no transfiere automáticamente la responsabilidad de autoría."
  },
  {
    "id": "BIM-051",
    "category": "Gestión de la información",
    "question": "¿Qué tipo de información puede incluir el PIM según ISO 19650?",
    "options": [
      "Información geométrica",
      "Solo licencias",
      "Correos electrónicos",
      "Datos financieros privados"
    ],
    "correctAnswer": 0,
    "explanation": "El PIM puede contener información geométrica, alfanumérica y documentación."
  },
  {
    "id": "BIM-052",
    "category": "Fundamentos BIM",
    "question": "¿Cuál es la finalidad principal de un modelo de información de la construcción?",
    "options": [
      "Contener información del proyecto o activo",
      "Crear únicamente visualizaciones",
      "Guardar archivos en el escritorio",
      "Sustituir los contratos"
    ],
    "correctAnswer": 0,
    "explanation": "Un modelo de información integra información relevante para apoyar procesos y decisiones."
  },
  {
    "id": "BIM-053",
    "category": "Fundamentos BIM",
    "question": "¿En qué fase se utiliza principalmente el AIM?",
    "options": [
      "Operaciones",
      "Solo diseño conceptual",
      "Licitación exclusivamente",
      "Fabricación de software"
    ],
    "correctAnswer": 0,
    "explanation": "El AIM apoya la gestión del activo durante la fase de operación."
  },
  {
    "id": "BIM-054",
    "category": "Implantación BIM",
    "question": "¿Qué valor estratégico puede incluir el AIM?",
    "options": [
      "Costes de mantenimiento e información del propietario",
      "Solo colores del modelo",
      "Publicidad inmobiliaria",
      "Licencias de modelado"
    ],
    "correctAnswer": 0,
    "explanation": "El AIM reúne información útil para operar, mantener y gestionar el activo."
  },
  {
    "id": "BIM-055",
    "category": "Gestión de la información",
    "question": "¿Cómo se denomina el flujo de creación de información durante un proyecto?",
    "options": [
      "Ciclo de entrega de la información",
      "Programa de marketing",
      "Flujo CAD",
      "Registro económico"
    ],
    "correctAnswer": 0,
    "explanation": "ISO 19650 representa la producción e intercambio mediante el ciclo de entrega de información."
  },
  {
    "id": "BIM-056",
    "category": "Implantación BIM",
    "question": "¿Qué inicia actividades de operación y mantenimiento?",
    "options": [
      "Eventos desencadenantes",
      "Cambios estéticos",
      "Reuniones semanales",
      "Renders"
    ],
    "correctAnswer": 0,
    "explanation": "Un evento desencadenante puede generar nuevas necesidades de información y actuación."
  },
  {
    "id": "BIM-057",
    "category": "Gestión de la información",
    "question": "¿Qué parte de ISO 19650 trata conceptos y principios?",
    "options": [
      "ISO 19650-1",
      "ISO 19650-3",
      "ISO 19650-5",
      "ISO 19650-6"
    ],
    "correctAnswer": 0,
    "explanation": "La Parte 1 establece conceptos y principios."
  },
  {
    "id": "BIM-058",
    "category": "Gestión de la información",
    "question": "¿Qué parte de ISO 19650 trata la fase de desarrollo?",
    "options": [
      "ISO 19650-2",
      "ISO 19650-1",
      "ISO 19650-4",
      "ISO 19650-6"
    ],
    "correctAnswer": 0,
    "explanation": "La Parte 2 se aplica al proceso de gestión de información durante el desarrollo."
  },
  {
    "id": "BIM-059",
    "category": "Gestión de la información",
    "question": "¿Qué parte de ISO 19650 trata la fase de operación?",
    "options": [
      "ISO 19650-3",
      "ISO 19650-2",
      "ISO 19650-4",
      "ISO 19650-5"
    ],
    "correctAnswer": 0,
    "explanation": "La Parte 3 aborda la gestión de información durante la operación."
  },
  {
    "id": "BIM-060",
    "category": "Gestión de la información",
    "question": "¿Qué parte de ISO 19650 se centra en el intercambio de información?",
    "options": [
      "ISO 19650-4",
      "ISO 19650-1",
      "ISO 19650-3",
      "ISO 19650-6"
    ],
    "correctAnswer": 0,
    "explanation": "La Parte 4 desarrolla criterios y procesos para intercambios de información."
  },
  {
    "id": "BIM-061",
    "category": "Gestión de la información",
    "question": "¿Qué parte de ISO 19650 se centra en seguridad de la información?",
    "options": [
      "ISO 19650-5",
      "ISO 19650-2",
      "ISO 19650-3",
      "ISO 19650-4"
    ],
    "correctAnswer": 0,
    "explanation": "La Parte 5 define un enfoque de seguridad para la gestión de información."
  },
  {
    "id": "BIM-062",
    "category": "Gestión de la información",
    "question": "¿Qué parte de ISO 19650 trata información de seguridad y salud?",
    "options": [
      "ISO 19650-6",
      "ISO 19650-1",
      "ISO 19650-2",
      "ISO 19650-5"
    ],
    "correctAnswer": 0,
    "explanation": "La Parte 6 se ocupa de información de seguridad y salud."
  },
  {
    "id": "BIM-063",
    "category": "Beneficios de BIM",
    "question": "¿Qué problema caracteriza al sector tradicional de construcción?",
    "options": [
      "Alto grado de fragmentación",
      "Exceso de productividad",
      "Ausencia de agentes",
      "Exceso de interoperabilidad"
    ],
    "correctAnswer": 0,
    "explanation": "La fragmentación provoca silos, mala comunicación y coordinación insuficiente."
  },
  {
    "id": "BIM-064",
    "category": "Implantación BIM",
    "question": "¿Qué facilita una buena colaboración digital?",
    "options": [
      "Una mejor toma de decisiones",
      "Eliminar responsabilidades",
      "Trabajar sin requisitos",
      "Usar un único modelo obligatorio"
    ],
    "correctAnswer": 0,
    "explanation": "Información fiable y oportuna mejora la toma de decisiones."
  },
  {
    "id": "BIM-065",
    "category": "Gestión de la información",
    "question": "¿Qué pueden mejorar intercambios de información coherentes?",
    "options": [
      "Diseño, construcción y explotación",
      "Solo renderizado",
      "Solo contratación",
      "Únicamente ventas"
    ],
    "correctAnswer": 0,
    "explanation": "La coherencia de los intercambios beneficia varias fases del ciclo de vida."
  },
  {
    "id": "BIM-066",
    "category": "Beneficios de BIM",
    "question": "¿Qué beneficio puede aportar BIM a los propietarios?",
    "options": [
      "Reducción del tiempo de entrega",
      "Eliminar todas las aprobaciones",
      "Eliminar mantenimiento",
      "Evitar requisitos"
    ],
    "correctAnswer": 0,
    "explanation": "La coordinación y planificación pueden reducir plazos de entrega."
  },
  {
    "id": "BIM-067",
    "category": "Implantación BIM",
    "question": "¿Qué otro beneficio puede aportar BIM a los propietarios?",
    "options": [
      "Menores costes de mantenimiento",
      "Más silos de información",
      "Más documentación duplicada",
      "Dependencia obligatoria"
    ],
    "correctAnswer": 0,
    "explanation": "Información estructurada y fiable puede reducir costes de operación y mantenimiento."
  },
  {
    "id": "BIM-068",
    "category": "Implantación BIM",
    "question": "¿Cómo puede BIM apoyar la seguridad en obra?",
    "options": [
      "Mediante modelización logística 3D",
      "Eliminando responsables",
      "Usando solo hojas de cálculo",
      "Evitando planificar"
    ],
    "correctAnswer": 0,
    "explanation": "La simulación logística ayuda a estudiar accesos, zonas y secuencias seguras."
  },
  {
    "id": "BIM-069",
    "category": "Beneficios de BIM",
    "question": "¿Qué beneficio público puede aportar BIM?",
    "options": [
      "Desarrollo económico y sostenibilidad",
      "Menor participación",
      "Solo beneficios a corto plazo",
      "Bloqueo tecnológico"
    ],
    "correctAnswer": 0,
    "explanation": "La gestión digital de activos puede apoyar eficiencia, transparencia y sostenibilidad."
  },
  {
    "id": "BIM-070",
    "category": "Gestión de la información",
    "question": "¿Por qué deben definirse claramente las funciones de gestión de información?",
    "options": [
      "Cada agente tiene responsabilidades diferentes",
      "Todos hacen las mismas tareas",
      "El software asigna todo automáticamente",
      "No existen roles"
    ],
    "correctAnswer": 0,
    "explanation": "La claridad evita lagunas, duplicidades y ambigüedades."
  },
  {
    "id": "BIM-071",
    "category": "Gestión de la información",
    "question": "¿Quién debe aplicar los principios ISO 19650 para evitar procesos deficientes?",
    "options": [
      "Todos los agentes relevantes",
      "Solo el cliente",
      "Solo el modelador",
      "Solo el proveedor del CDE"
    ],
    "correctAnswer": 0,
    "explanation": "La gestión coherente requiere que el proceso sea compartido entre los participantes."
  },
  {
    "id": "BIM-072",
    "category": "Gestión de la información",
    "question": "¿Qué debería incluir un BEP respecto a la calidad?",
    "options": [
      "Procesos de control de calidad",
      "Solo renders",
      "Únicamente costes",
      "La eliminación de revisiones"
    ],
    "correctAnswer": 0,
    "explanation": "El BEP debe explicar cómo se comprobará y aprobará la información."
  },
  {
    "id": "BIM-073",
    "category": "Gestión de la información",
    "question": "¿De acuerdo con qué se crea el BEP?",
    "options": [
      "Los requisitos BIM e informativos del proyecto",
      "La marca del software",
      "La fecha de demolición",
      "Solo la experiencia del coordinador"
    ],
    "correctAnswer": 0,
    "explanation": "El BEP responde a los requisitos definidos para la contratación y entrega."
  },
  {
    "id": "BIM-074",
    "category": "Gestión de la información",
    "question": "¿Quién produce normalmente el BEP?",
    "options": [
      "El equipo de proyecto o adjudicatarios",
      "El fabricante del software",
      "Solo el propietario",
      "La autoridad tributaria"
    ],
    "correctAnswer": 0,
    "explanation": "Los adjudicatarios proponen cómo cumplirán los requisitos del adjudicador."
  },
  {
    "id": "BIM-075",
    "category": "Gestión de la información",
    "question": "¿El BEP debe permanecer estático?",
    "options": [
      "No, se actualiza durante las fases del proyecto",
      "Sí, nunca cambia",
      "Solo cambia tras la obra",
      "Desaparece al adjudicar"
    ],
    "correctAnswer": 0,
    "explanation": "El BEP evoluciona con el proyecto y sus acuerdos."
  },
  {
    "id": "BIM-076",
    "category": "Implantación BIM",
    "question": "¿Cómo se reduce el riesgo de modelos desactualizados?",
    "options": [
      "Con control de versiones",
      "Con newsletters",
      "Con más renders",
      "Eliminando archivos históricos"
    ],
    "correctAnswer": 0,
    "explanation": "El versionado permite identificar la información vigente y trazable."
  },
  {
    "id": "BIM-077",
    "category": "Gestión de la información",
    "question": "¿Qué especifican los EIR?",
    "options": [
      "Aspectos de gestión, comerciales y técnicos de la información",
      "Solo geometría",
      "Solo costes",
      "Únicamente software"
    ],
    "correctAnswer": 0,
    "explanation": "Los EIR concretan qué información debe intercambiarse y bajo qué condiciones."
  },
  {
    "id": "BIM-078",
    "category": "Implantación BIM",
    "question": "¿Quién planifica la producción de información?",
    "options": [
      "El adjudicatario principal y cada adjudicatario",
      "Solo el project manager",
      "Personal ajeno",
      "El proveedor del software"
    ],
    "correctAnswer": 0,
    "explanation": "La planificación se coordina en el equipo de desarrollo y sus equipos de trabajo."
  },
  {
    "id": "BIM-079",
    "category": "Implantación BIM",
    "question": "¿Cómo puede abordarse la falta de competencias BIM?",
    "options": [
      "Especificando necesidades de formación",
      "Comprando solo más software",
      "Eliminando requisitos",
      "Reduciendo coordinación"
    ],
    "correctAnswer": 0,
    "explanation": "La capacitación debe responder a las brechas de aptitud identificadas."
  },
  {
    "id": "BIM-080",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué elemento es central en un IDM?",
    "options": [
      "La definición de casos de uso",
      "Un panel financiero",
      "El AIM completo",
      "Una licencia IFC"
    ],
    "correctAnswer": 0,
    "explanation": "El caso de uso origina el análisis de procesos y requisitos de intercambio."
  },
  {
    "id": "BIM-081",
    "category": "Implantación BIM",
    "question": "¿Qué perspectiva protege los intereses de la comunidad durante el ciclo de vida?",
    "options": [
      "La perspectiva social de la gestión de información",
      "La perspectiva gráfica",
      "La perspectiva comercial únicamente",
      "La perspectiva del software"
    ],
    "correctAnswer": 0,
    "explanation": "La gestión de información también debe considerar resultados sociales."
  },
  {
    "id": "BIM-082",
    "category": "openBIM y buildingSMART",
    "question": "¿Cuál es el formato IFC más utilizado?",
    "options": [
      "STEP Physical File SPF",
      "ifcXML",
      "ifcZIP",
      "ifcOWL"
    ],
    "correctAnswer": 0,
    "explanation": "El formato STEP Physical File, normalmente .ifc, es el más difundido."
  },
  {
    "id": "BIM-083",
    "category": "openBIM y buildingSMART",
    "question": "¿Puede IFC generarse como XML?",
    "options": [
      "Sí, mediante ifcXML",
      "No, nunca",
      "Solo como DWG",
      "Solo como PDF"
    ],
    "correctAnswer": 0,
    "explanation": "IFC dispone de serializaciones, incluida XML."
  },
  {
    "id": "BIM-084",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué versión IFC sigue siendo habitual en uso?",
    "options": [
      "IFC2x3",
      "IFC6",
      "IFC5",
      "IFC1 únicamente"
    ],
    "correctAnswer": 0,
    "explanation": "IFC2x3 continúa presente en numerosos flujos, junto a IFC4."
  },
  {
    "id": "BIM-085",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué principio reconoce openBIM?",
    "options": [
      "Los formatos abiertos refuerzan la colaboración",
      "Todos deben usar el mismo software",
      "BCF sustituye a IFC",
      "Los datos no deben reutilizarse"
    ],
    "correctAnswer": 0,
    "explanation": "Los estándares abiertos mejoran transparencia, acceso e interoperabilidad."
  },
  {
    "id": "BIM-086",
    "category": "openBIM y buildingSMART",
    "question": "¿Cuál es un uso de IFC a largo plazo?",
    "options": [
      "Archivar información del proyecto",
      "Enviar correos",
      "Crear contratos laborales",
      "Gestionar usuarios"
    ],
    "correctAnswer": 0,
    "explanation": "IFC puede contribuir a conservar información independientemente del software nativo."
  },
  {
    "id": "BIM-087",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué comunica BCF entre aplicaciones?",
    "options": [
      "Incidencias basadas en modelos",
      "Modelos geométricos completos obligatoriamente",
      "Nóminas",
      "Licencias"
    ],
    "correctAnswer": 0,
    "explanation": "BCF transmite incidencias, comentarios, estados y puntos de vista vinculados al modelo."
  },
  {
    "id": "BIM-088",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué beneficio concreto ofrece BCF?",
    "options": [
      "Comunicar incidencias y cambios",
      "Eliminar reuniones automáticamente",
      "Sustituir el modelo IFC",
      "Crear presupuestos"
    ],
    "correctAnswer": 0,
    "explanation": "BCF estructura la coordinación sin tener que reenviar todo el modelo."
  },
  {
    "id": "BIM-089",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué organización desarrolla bSDD?",
    "options": [
      "buildingSMART",
      "ISO exclusivamente",
      "Un fabricante único",
      "La autoridad fiscal"
    ],
    "correctAnswer": 0,
    "explanation": "bSDD es un servicio de buildingSMART para vocabularios y propiedades."
  },
  {
    "id": "BIM-090",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué permiten las openAPIs de buildingSMART?",
    "options": [
      "Compartir documentos desde distintos programas",
      "Restringir datos a una plataforma",
      "Usar protocolos obsoletos",
      "Eliminar autenticación"
    ],
    "correctAnswer": 0,
    "explanation": "Las APIs abiertas conectan aplicaciones y servicios CDE."
  },
  {
    "id": "BIM-091",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué permite UCM de buildingSMART?",
    "options": [
      "Intercambiar mejores prácticas de manera accesible",
      "Aislar conocimiento",
      "Eliminar casos de uso",
      "Limitar metodologías"
    ],
    "correctAnswer": 0,
    "explanation": "UCM captura y comparte casos de uso y experiencias."
  },
  {
    "id": "BIM-092",
    "category": "openBIM y buildingSMART",
    "question": "¿Cuál es un resultado de los casos de uso UCM?",
    "options": [
      "Establecer un lenguaje común para BIM",
      "Obligar a una marca",
      "Eliminar objetivos",
      "Reducir la comunicación"
    ],
    "correctAnswer": 0,
    "explanation": "Una estructura uniforme mejora la comprensión entre la cadena de valor."
  },
  {
    "id": "BIM-093",
    "category": "openBIM y buildingSMART",
    "question": "¿Con qué estándares trabaja IDS?",
    "options": [
      "IFC y bSDD",
      "Solo PDF",
      "Solo DWG",
      "Únicamente BCF"
    ],
    "correctAnswer": 0,
    "explanation": "IDS complementa IFC y puede referenciar conceptos de bSDD."
  },
  {
    "id": "BIM-094",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué puede definir IDS?",
    "options": [
      "Objetos, clasificaciones, materiales, propiedades, valores y unidades",
      "Solo geometría",
      "Solo usuarios",
      "Solo costes"
    ],
    "correctAnswer": 0,
    "explanation": "IDS expresa requisitos verificables de información."
  },
  {
    "id": "BIM-095",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué tipo de validación facilita IDS?",
    "options": [
      "Validación automatizada de requisitos IFC",
      "Validación de contratos laborales",
      "Control financiero",
      "Renderizado"
    ],
    "correctAnswer": 0,
    "explanation": "Al ser interpretable por ordenador, IDS permite comprobar modelos automáticamente."
  },
  {
    "id": "BIM-096",
    "category": "Implantación BIM",
    "question": "¿Qué debe identificar una estrategia BIM corporativa?",
    "options": [
      "Los beneficios esperados de BIM",
      "Solo marcas de software",
      "Únicamente formatos gráficos",
      "La eliminación de formación"
    ],
    "correctAnswer": 0,
    "explanation": "La estrategia conecta inversión, objetivos y beneficios medibles."
  },
  {
    "id": "BIM-097",
    "category": "Implantación BIM",
    "question": "¿Qué puede generar una implantación BIM?",
    "options": [
      "Redefinir requisitos tecnológicos",
      "Eliminar actualizaciones",
      "Evitar seguridad laboral",
      "Reducir siempre el presupuesto"
    ],
    "correctAnswer": 0,
    "explanation": "Los nuevos procesos pueden exigir cambios en software, hardware, redes e integración."
  },
  {
    "id": "BIM-098",
    "category": "Implantación BIM",
    "question": "¿Qué procesos puede mejorar BIM en una organización?",
    "options": [
      "La eficiencia y racionalización interna",
      "Solo marketing",
      "Únicamente contratación",
      "Solo dibujo"
    ],
    "correctAnswer": 0,
    "explanation": "BIM debe relacionarse con procesos y objetivos empresariales."
  },
  {
    "id": "BIM-099",
    "category": "Beneficios de BIM",
    "question": "¿Qué ofrece BIM para la toma de decisiones?",
    "options": [
      "Pruebas de escenarios",
      "Decisiones sin datos",
      "Eliminación de alternativas",
      "Solo imágenes"
    ],
    "correctAnswer": 0,
    "explanation": "Los modelos permiten comparar escenarios y anticipar resultados."
  },
  {
    "id": "BIM-100",
    "category": "Implantación BIM",
    "question": "¿Qué desafío humano aparece en la adopción BIM?",
    "options": [
      "Resistencia de los empleados",
      "Exceso de colaboración",
      "Ausencia de cambios",
      "Demasiada interoperabilidad"
    ],
    "correctAnswer": 0,
    "explanation": "La gestión del cambio debe abordar hábitos, funciones y resistencia."
  },
  {
    "id": "BIM-101",
    "category": "Implantación BIM",
    "question": "¿Qué otro desafío de adopción BIM es frecuente?",
    "options": [
      "Encontrar recursos competentes",
      "Tener demasiados estándares",
      "No necesitar formación",
      "Ausencia total de tecnología"
    ],
    "correctAnswer": 0,
    "explanation": "La disponibilidad de personas con competencias adecuadas es crítica."
  },
  {
    "id": "BIM-102",
    "category": "Implantación BIM",
    "question": "¿Qué reto se relaciona con la información compartida?",
    "options": [
      "Seguridad e intercambio de datos",
      "El color de los modelos",
      "El tamaño de la oficina",
      "La publicidad"
    ],
    "correctAnswer": 0,
    "explanation": "Compartir información requiere controles, acuerdos y seguridad."
  },
  {
    "id": "BIM-103",
    "category": "Implantación BIM",
    "question": "Según el material, ¿qué fases resumen la adopción?",
    "options": [
      "Motivación, colaboración y capacitación",
      "Diseño, obra y ventas",
      "Análisis, entrega y cierre",
      "Compra, instalación y render"
    ],
    "correctAnswer": 0,
    "explanation": "La adopción necesita motivación, colaboración y desarrollo de capacidades."
  },
  {
    "id": "BIM-104",
    "category": "Fundamentos BIM",
    "question": "¿Qué debe comprender la dirección para digitalizar a escala?",
    "options": [
      "El potencial tecnológico y los cambios organizativos necesarios",
      "Solo el coste de licencias",
      "Solo modelado 3D",
      "Únicamente marketing"
    ],
    "correctAnswer": 0,
    "explanation": "El liderazgo debe alinear estructura, inversión, capacidades y cultura."
  },
  {
    "id": "BIM-105",
    "category": "Implantación BIM",
    "question": "¿Qué áreas incluye una implantación BIM organizativa?",
    "options": [
      "Estrategia, usos, procesos, información, infraestructura y personal",
      "Solo software y hardware",
      "Solo diseño y obra",
      "Solo contratos"
    ],
    "correctAnswer": 0,
    "explanation": "Una implantación completa combina objetivos, procesos, personas, datos y tecnología."
  },
  {
    "id": "BIM-106",
    "category": "Implantación BIM",
    "question": "¿Cuáles son los tres pasos de mejora de madurez BIM?",
    "options": [
      "Evaluar, alinear y mejorar",
      "Comprar, instalar y usar",
      "Diseñar, construir y vender",
      "Definir, exportar y archivar"
    ],
    "correctAnswer": 0,
    "explanation": "La organización evalúa su situación, alinea objetivos y desarrolla una estrategia de progreso."
  },
  {
    "id": "BIM-107",
    "category": "Implantación BIM",
    "question": "¿Qué necesita una adopción BIM creciente?",
    "options": [
      "Más colaboración y partes interesadas motivadas y capacitadas",
      "Menos comunicación",
      "Solo software propietario",
      "Eliminar formación"
    ],
    "correctAnswer": 0,
    "explanation": "El cambio depende de colaboración, motivación y capacidades."
  },
  {
    "id": "BIM-108",
    "category": "Gestión de la información",
    "question": "¿Qué constituye la base de la garantía de calidad BIM?",
    "options": [
      "Requisitos de información estructurados",
      "Modelos con más polígonos",
      "Más reuniones",
      "Una única aplicación"
    ],
    "correctAnswer": 0,
    "explanation": "Los requisitos permiten comprobar si la información entregada es adecuada."
  },
  {
    "id": "BIM-109",
    "category": "Fundamentos BIM",
    "question": "¿Con qué sistema puede alinearse la gestión de activos?",
    "options": [
      "ISO 55000",
      "ISO 19650-6 únicamente",
      "BCF",
      "MVD"
    ],
    "correctAnswer": 0,
    "explanation": "ISO 55000 aporta un marco de gestión de activos complementario."
  },
  {
    "id": "BIM-110",
    "category": "Gestión de la información",
    "question": "¿Qué debe hacer una política de calidad?",
    "options": [
      "Comunicar objetivos, responsabilidades y mejora continua",
      "Eliminar controles",
      "Limitar revisiones",
      "Depender solo del software"
    ],
    "correctAnswer": 0,
    "explanation": "La calidad necesita liderazgo, criterios, control y mejora continua."
  },
  {
    "id": "BIM-111",
    "category": "Implantación BIM",
    "question": "¿Qué información especifican los requisitos de seguridad?",
    "options": [
      "Información sensible y cómo crearla, usarla, almacenarla y eliminarla",
      "Solo geometría",
      "Solo presupuestos",
      "Únicamente contraseñas"
    ],
    "correctAnswer": 0,
    "explanation": "La seguridad cubre el ciclo de vida de la información sensible."
  },
  {
    "id": "BIM-112",
    "category": "Implantación BIM",
    "question": "¿Qué documento acompaña a los requisitos de seguridad?",
    "options": [
      "Plan de gestión de seguridad e incidentes",
      "Solo el BEP gráfico",
      "Un MVD",
      "Una licencia de software"
    ],
    "correctAnswer": 0,
    "explanation": "La gestión debe prever medidas y respuesta ante vulneraciones."
  },
  {
    "id": "BIM-113",
    "category": "Gestión de la información",
    "question": "¿Cuál es la función del adjudicatario principal?",
    "options": [
      "Coordinar la información entre adjudicatarios y adjudicador",
      "Sustituir a todos los autores",
      "Elegir siempre el software",
      "Gestionar únicamente costes"
    ],
    "correctAnswer": 0,
    "explanation": "El adjudicatario principal coordina la entrega de información del equipo."
  },
  {
    "id": "BIM-114",
    "category": "Gestión de la información",
    "question": "¿Qué es un contenedor de información?",
    "options": [
      "Información persistente y recuperable en un archivo, sistema o aplicación",
      "Solo una carpeta física",
      "Únicamente un modelo 3D",
      "Un contrato"
    ],
    "correctAnswer": 0,
    "explanation": "Puede ser un archivo, documento, modelo o conjunto de datos identificable de forma unívoca."
  },
  {
    "id": "BIM-115",
    "category": "Gestión de la información",
    "question": "¿Cómo debe identificarse un contenedor de información?",
    "options": [
      "De forma unívoca",
      "Solo por el autor",
      "Mediante un color",
      "Sin nomenclatura"
    ],
    "correctAnswer": 0,
    "explanation": "La identificación única facilita control, búsqueda, estado y trazabilidad."
  },
  {
    "id": "BIM-116",
    "category": "Gestión de la información",
    "question": "¿Qué acompaña a un CDE además de la plataforma?",
    "options": [
      "Un flujo de trabajo y procedimiento de gestión",
      "Solo almacenamiento",
      "Un renderizador",
      "Una lista de licencias"
    ],
    "correctAnswer": 0,
    "explanation": "El CDE es un proceso, no solamente una herramienta tecnológica."
  },
  {
    "id": "BIM-117",
    "category": "Fundamentos BIM",
    "question": "¿Qué debe indicar una matriz de responsabilidad de entrega?",
    "options": [
      "Qué, quién, cuándo, cómo y para quién se entrega",
      "Solo el formato",
      "Solo el coste",
      "Únicamente el software"
    ],
    "correctAnswer": 0,
    "explanation": "La matriz asigna responsabilidades y condiciones de entrega."
  },
  {
    "id": "BIM-118",
    "category": "Fundamentos BIM",
    "question": "¿Cuándo debería evaluarse la capacidad del equipo propuesto?",
    "options": [
      "Antes de la adjudicación",
      "Solo al cerrar el proyecto",
      "Después de la demolición",
      "Nunca"
    ],
    "correctAnswer": 0,
    "explanation": "La evaluación previa reduce el riesgo de contratar equipos sin capacidad suficiente."
  },
  {
    "id": "BIM-119",
    "category": "Fundamentos BIM",
    "question": "¿Qué evalúa cada equipo de trabajo antes de adjudicar?",
    "options": [
      "Capacidad para gestionar y producir información y TI disponible",
      "Solo ingresos",
      "Solo diseño gráfico",
      "Únicamente tamaño de plantilla"
    ],
    "correctAnswer": 0,
    "explanation": "La aptitud combina personas, procesos y tecnología."
  },
  {
    "id": "BIM-120",
    "category": "Gestión de la información",
    "question": "¿Qué debe contener el BEP sobre gestión de información?",
    "options": [
      "Personas responsables, estrategia y matriz de responsabilidades",
      "Solo una portada",
      "Únicamente calendario",
      "Solo lista de modelos"
    ],
    "correctAnswer": 0,
    "explanation": "El BEP establece la organización y métodos de producción de información."
  },
  {
    "id": "BIM-121",
    "category": "Gestión de la información",
    "question": "¿Qué objetivo tiene el BEP en fases tempranas?",
    "options": [
      "Estimular planificación y comunicación directa",
      "Eliminar reuniones",
      "Sustituir contratos",
      "Seleccionar un único software"
    ],
    "correctAnswer": 0,
    "explanation": "La planificación temprana alinea expectativas, responsabilidades y métodos."
  },
  {
    "id": "BIM-122",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué es buildingSMART International?",
    "options": [
      "Una organización internacional sin ánimo de lucro",
      "Un fabricante de software",
      "Una constructora",
      "Una autoridad fiscal"
    ],
    "correctAnswer": 0,
    "explanation": "buildingSMART impulsa estándares y servicios abiertos para activos construidos."
  },
  {
    "id": "BIM-123",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué promueve buildingSMART?",
    "options": [
      "Estándares abiertos para intercambio de información",
      "Dependencia de un proveedor",
      "Formatos cerrados",
      "Solo modelado geométrico"
    ],
    "correctAnswer": 0,
    "explanation": "Su misión incluye desarrollar y fomentar estándares openBIM."
  },
  {
    "id": "BIM-124",
    "category": "openBIM y buildingSMART",
    "question": "¿Cómo se define openBIM?",
    "options": [
      "Enfoque colaborativo basado en estándares y flujos abiertos",
      "Software gratuito",
      "Un formato único",
      "Un modelo federado"
    ],
    "correctAnswer": 0,
    "explanation": "openBIM es un enfoque de trabajo neutral respecto al proveedor."
  },
  {
    "id": "BIM-125",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué mejora openBIM en las licitaciones?",
    "options": [
      "Procesos más abiertos e inclusivos",
      "Bloqueo de proveedores",
      "Eliminación de requisitos",
      "Uso obligatorio de una aplicación"
    ],
    "correctAnswer": 0,
    "explanation": "Los estándares abiertos facilitan participación y competencia."
  },
  {
    "id": "BIM-126",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué favorece openBIM respecto a los datos?",
    "options": [
      "Su reutilización",
      "Su eliminación",
      "Su aislamiento",
      "Su dependencia de un autor"
    ],
    "correctAnswer": 0,
    "explanation": "Los datos abiertos y estructurados pueden reutilizarse en distintos procesos."
  },
  {
    "id": "BIM-127",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué describe una MVD respecto a IFC?",
    "options": [
      "Los datos necesarios para uno o más requisitos de intercambio",
      "Todo el esquema sin filtrar",
      "Un software",
      "Un contrato de licencia"
    ],
    "correctAnswer": 0,
    "explanation": "La MVD delimita qué parte del esquema se requiere para un caso de uso."
  },
  {
    "id": "BIM-128",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué ontología utiliza bSDD?",
    "options": [
      "ISO 12006-3",
      "ISO 55000",
      "ISO 19650-2",
      "ISO 9001"
    ],
    "correctAnswer": 0,
    "explanation": "bSDD usa ISO 12006-3 para estructurar conceptos del sector."
  },
  {
    "id": "BIM-129",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué objetivo tiene el UCM durante el ciclo de vida?",
    "options": [
      "Definir requisitos para casos de uso BIM",
      "Obligar a una fase única",
      "Eliminar objetivos",
      "Sustituir IFC"
    ],
    "correctAnswer": 0,
    "explanation": "Los casos de uso pueden aplicarse en planificación, diseño, construcción, operación y demolición."
  },
  {
    "id": "BIM-130",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué define un caso de uso BIM?",
    "options": [
      "Un objetivo claro y un resultado o beneficio específico",
      "Una marca de software",
      "Solo un modelo 3D",
      "Un contrato automático"
    ],
    "correctAnswer": 0,
    "explanation": "El caso de uso vincula necesidades, procesos, participantes e información."
  },
  {
    "id": "BIM-131",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué describe un IDM?",
    "options": [
      "Necesidades empresariales, procesos y requisitos de información",
      "Solo propiedades IFC",
      "Solo incidencias BCF",
      "Únicamente un CDE"
    ],
    "correctAnswer": 0,
    "explanation": "IDM documenta el proceso óptimo y la información necesaria en cada intercambio."
  },
  {
    "id": "BIM-132",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué API openCDE cubre control de versiones y autenticación?",
    "options": [
      "Foundations API",
      "Documents API",
      "BCF API únicamente",
      "IDS API"
    ],
    "correctAnswer": 0,
    "explanation": "Foundations API aporta funciones comunes para implementaciones CDE."
  },
  {
    "id": "BIM-133",
    "category": "openBIM y buildingSMART",
    "question": "¿Qué API openCDE agiliza carga y descarga de archivos?",
    "options": [
      "Documents API",
      "Foundations API",
      "MVD API",
      "AIM API"
    ],
    "correctAnswer": 0,
    "explanation": "Documents API gestiona documentos y sus metadatos."
  },
  {
    "id": "BIM-134",
    "category": "Implantación BIM",
    "question": "¿Qué debe relacionar un KPI BIM?",
    "options": [
      "Objetivos con resultados medibles",
      "Solo número de archivos",
      "Solo horas de modelado",
      "Únicamente licencias"
    ],
    "correctAnswer": 0,
    "explanation": "Los KPI permiten verificar si la implantación alcanza beneficios definidos."
  },
  {
    "id": "BIM-135",
    "category": "Implantación BIM",
    "question": "¿Qué puede ser un KPI BIM práctico?",
    "options": [
      "Reducir incidencias por proyecto",
      "Aumentar correos",
      "Comprar más software",
      "Crear más carpetas"
    ],
    "correctAnswer": 0,
    "explanation": "La reducción de incidencias puede medirse y vincularse a mejora de procesos."
  },
  {
    "id": "BIM-136",
    "category": "Implantación BIM",
    "question": "¿Qué otro KPI BIM puede utilizarse?",
    "options": [
      "Verificar cumplimiento de programas",
      "Número de colores",
      "Cantidad de reuniones sin objetivo",
      "Tamaño de archivos"
    ],
    "correctAnswer": 0,
    "explanation": "El cumplimiento de planificación permite evaluar resultados operativos."
  },
  {
    "id": "BIM-137",
    "category": "Implantación BIM",
    "question": "¿Qué integración puede apoyar una estrategia BIM?",
    "options": [
      "BIM y ERP",
      "BCF y correo únicamente",
      "PDF y papel",
      "Render y marketing"
    ],
    "correctAnswer": 0,
    "explanation": "Integrar sistemas de proyecto y gestión conecta información técnica y empresarial."
  },
  {
    "id": "BIM-138",
    "category": "Implantación BIM",
    "question": "¿Qué debe establecer la infraestructura BIM?",
    "options": [
      "Software, hardware, redes y espacios de trabajo necesarios",
      "Solo un visor",
      "Solo almacenamiento local",
      "Únicamente impresoras"
    ],
    "correctAnswer": 0,
    "explanation": "La infraestructura debe responder a los usos y procesos BIM definidos."
  },
  {
    "id": "BIM-139",
    "category": "Implantación BIM",
    "question": "¿Qué debe definir el ámbito de personal en una implantación BIM?",
    "options": [
      "Funciones, responsabilidades y formación",
      "Solo salarios",
      "Solo horarios",
      "Únicamente organigramas"
    ],
    "correctAnswer": 0,
    "explanation": "Las personas necesitan roles claros y capacitación adecuada."
  },
  {
    "id": "BIM-140",
    "category": "Implantación BIM",
    "question": "¿Por qué se prueban periódicamente las medidas de seguridad?",
    "options": [
      "Para asegurar su eficacia y actualización",
      "Solo por estética",
      "Para eliminar controles",
      "Únicamente tras cerrar el proyecto"
    ],
    "correctAnswer": 0,
    "explanation": "Las amenazas y configuraciones cambian, por lo que las medidas deben verificarse."
  },
  {
    "id": "BIM-141",
    "category": "Fundamentos BIM",
    "question": "¿Qué porcentaje mínimo exige el examen real según la guía aportada?",
    "options": [
      "75%",
      "50%",
      "60%",
      "90%"
    ],
    "correctAnswer": 0,
    "explanation": "La guía indica un mínimo del 75%, equivalente a 19 aciertos sobre 25 al redondear preguntas completas."
  },
  {
    "id": "BIM-142",
    "category": "Fundamentos BIM",
    "question": "¿Cuántas preguntas contiene el examen?",
    "options": [
      "25",
      "20",
      "30",
      "50"
    ],
    "correctAnswer": 0,
    "explanation": "El examen contiene 25 preguntas, cinco por cada uno de los cinco módulos."
  },
  {
    "id": "BIM-143",
    "category": "Fundamentos BIM",
    "question": "¿Cuánto tiempo hay para completar el examen?",
    "options": [
      "30 minutos",
      "25 minutos",
      "45 minutos",
      "60 minutos"
    ],
    "correctAnswer": 0,
    "explanation": "La guía establece una duración máxima de 30 minutos."
  },
  {
    "id": "BIM-144",
    "category": "Fundamentos BIM",
    "question": "¿Cuántas preguntas corresponden a cada módulo?",
    "options": [
      "5",
      "3",
      "10",
      "25"
    ],
    "correctAnswer": 0,
    "explanation": "Las 25 preguntas se distribuyen en cinco módulos con cinco preguntas cada uno."
  },
  {
    "id": "BIM-145",
    "category": "Fundamentos BIM",
    "question": "¿Qué significa que BIM sea un proceso colaborativo?",
    "options": [
      "Que distintos participantes producen, comparten y utilizan información coordinada",
      "Que todos trabajan en un único archivo simultáneamente",
      "Que solo existe un responsable del modelo",
      "Que no se requieren procedimientos de aprobación"
    ],
    "correctAnswer": 0,
    "explanation": "La colaboración BIM organiza la producción, intercambio y uso coordinado de información entre participantes."
  },
  {
    "id": "BIM-146",
    "category": "Fundamentos BIM",
    "question": "¿Qué diferencia principal existe entre BIM y CAD tradicional?",
    "options": [
      "CAD no puede representar geometría",
      "BIM gestiona objetos e información relacionada, no solo representación gráfica",
      "BIM solo sirve para crear renders",
      "CAD siempre contiene más propiedades"
    ],
    "correctAnswer": 1,
    "explanation": "BIM vincula objetos, propiedades y relaciones, mientras que CAD se centra principalmente en la representación gráfica."
  },
  {
    "id": "BIM-147",
    "category": "Fundamentos BIM",
    "question": "¿Qué dimensión BIM relaciona los elementos del modelo con el tiempo?",
    "options": [
      "5D",
      "3D",
      "4D",
      "6D"
    ],
    "correctAnswer": 2,
    "explanation": "4D añade la planificación temporal al modelo para analizar secuencias y actividades."
  },
  {
    "id": "BIM-148",
    "category": "Fundamentos BIM",
    "question": "¿Qué dimensión BIM se asocia habitualmente con mediciones y costes?",
    "options": [
      "5D",
      "2D",
      "4D",
      "7D"
    ],
    "correctAnswer": 0,
    "explanation": "5D vincula el modelo con cantidades, presupuestos y control económico."
  },
  {
    "id": "BIM-149",
    "category": "Fundamentos BIM",
    "question": "¿Qué es un objeto BIM?",
    "options": [
      "Una imagen renderizada",
      "Una entidad digital con geometría, propiedades y relaciones",
      "Un archivo PDF",
      "Una capa CAD sin atributos"
    ],
    "correctAnswer": 1,
    "explanation": "Un objeto BIM puede combinar representación geométrica, datos alfanuméricos, comportamiento y relaciones."
  },
  {
    "id": "BIM-150",
    "category": "Fundamentos BIM",
    "question": "¿Qué describe un modelo disciplinar?",
    "options": [
      "Un modelo creado para una disciplina o función determinada",
      "Un modelo sin responsable",
      "Un archivo que sustituye todos los documentos",
      "Un modelo utilizado únicamente en obra"
    ],
    "correctAnswer": 0,
    "explanation": "Arquitectura, estructuras e instalaciones suelen producir modelos disciplinares que posteriormente se coordinan."
  },
  {
    "id": "BIM-151",
    "category": "Fundamentos BIM",
    "question": "¿Qué es un modelo federado?",
    "options": [
      "Un archivo nativo obligatorio",
      "Una combinación coordinada de modelos de diferentes disciplinas",
      "Un modelo sin geometría",
      "Una copia de seguridad del CDE"
    ],
    "correctAnswer": 1,
    "explanation": "La federación reúne modelos disciplinares manteniendo su autoría y permitiendo coordinación conjunta."
  },
  {
    "id": "BIM-152",
    "category": "Fundamentos BIM",
    "question": "¿Cuál es un ejemplo de información alfanumérica de un elemento BIM?",
    "options": [
      "La posición de la cámara",
      "La resistencia al fuego",
      "La resolución del monitor",
      "El color del fondo de pantalla"
    ],
    "correctAnswer": 1,
    "explanation": "La resistencia al fuego es una propiedad alfanumérica asociable a un elemento."
  },
  {
    "id": "BIM-153",
    "category": "Fundamentos BIM",
    "question": "¿Qué expresa el nivel de necesidad de información?",
    "options": [
      "La cantidad y calidad de información adecuadas para un propósito",
      "El número de licencias necesarias",
      "La velocidad de exportación IFC",
      "La cantidad máxima de geometría posible"
    ],
    "correctAnswer": 0,
    "explanation": "El nivel de necesidad de información evita producir información insuficiente o excesiva para el uso previsto."
  },
  {
    "id": "BIM-154",
    "category": "Fundamentos BIM",
    "question": "¿Qué es la información geométrica en un modelo BIM?",
    "options": [
      "La representación de forma, tamaño y ubicación de elementos",
      "La lista de usuarios del proyecto",
      "El presupuesto contractual",
      "El historial de correos"
    ],
    "correctAnswer": 0,
    "explanation": "La información geométrica describe aspectos espaciales y físicos de los objetos."
  },
  {
    "id": "BIM-155",
    "category": "Fundamentos BIM",
    "question": "¿Qué es la información no geométrica?",
    "options": [
      "Solo imágenes 2D",
      "Propiedades, clasificaciones, relaciones y documentos vinculados",
      "Únicamente coordenadas",
      "Solo materiales visuales"
    ],
    "correctAnswer": 1,
    "explanation": "La información no geométrica incluye datos alfanuméricos y documentación necesaria para distintos usos."
  },
  {
    "id": "BIM-156",
    "category": "Fundamentos BIM",
    "question": "¿Cuál es el objetivo de coordinar modelos?",
    "options": [
      "Aumentar el tamaño de los archivos",
      "Identificar incompatibilidades y mejorar la integración entre disciplinas",
      "Eliminar la responsabilidad de los autores",
      "Convertir todos los modelos al mismo software"
    ],
    "correctAnswer": 1,
    "explanation": "La coordinación ayuda a localizar interferencias, inconsistencias y necesidades de ajuste."
  },
  {
    "id": "BIM-157",
    "category": "Fundamentos BIM",
    "question": "¿Qué es una interferencia o clash en coordinación BIM?",
    "options": [
      "Una incompatibilidad espacial o funcional entre elementos",
      "Una copia de un modelo",
      "Un error de contraseña",
      "Una propiedad IFC"
    ],
    "correctAnswer": 0,
    "explanation": "Una interferencia aparece cuando elementos o requisitos entran en conflicto espacial o funcional."
  },
  {
    "id": "BIM-158",
    "category": "Fundamentos BIM",
    "question": "¿Qué significa que la información BIM sea reutilizable?",
    "options": [
      "Que nunca debe actualizarse",
      "Que puede apoyar otros procesos sin volver a crearla desde cero",
      "Que solo puede abrirla el autor",
      "Que debe duplicarse para cada fase"
    ],
    "correctAnswer": 1,
    "explanation": "La información estructurada puede reutilizarse en coordinación, mediciones, planificación, operación y otros usos."
  },
  {
    "id": "BIM-159",
    "category": "Fundamentos BIM",
    "question": "¿Qué relación existe entre BIM y el ciclo de vida del activo?",
    "options": [
      "BIM se limita al diseño",
      "BIM puede apoyar planificación, diseño, construcción, operación y fin de vida",
      "BIM solo comienza al finalizar la obra",
      "BIM se utiliza únicamente en mantenimiento"
    ],
    "correctAnswer": 1,
    "explanation": "BIM puede aportar valor en múltiples fases del ciclo de vida del activo."
  },
  {
    "id": "BIM-160",
    "category": "Fundamentos BIM",
    "question": "¿Qué es un caso de uso BIM?",
    "options": [
      "Una aplicación concreta",
      "Una aplicación del proceso BIM para alcanzar un objetivo y resultado definidos",
      "Un tipo de archivo IFC",
      "Una reunión de coordinación"
    ],
    "correctAnswer": 1,
    "explanation": "Un caso de uso describe para qué se emplea BIM, qué información necesita y qué beneficio persigue."
  },
  {
    "id": "BIM-161",
    "category": "Fundamentos BIM",
    "question": "¿Qué papel tiene la clasificación de elementos?",
    "options": [
      "Organizar objetos mediante códigos y conceptos comunes",
      "Aumentar el detalle geométrico",
      "Eliminar propiedades",
      "Sustituir el modelo federado"
    ],
    "correctAnswer": 0,
    "explanation": "Los sistemas de clasificación facilitan identificación, agrupación, búsqueda e intercambio coherente."
  },
  {
    "id": "BIM-162",
    "category": "Fundamentos BIM",
    "question": "¿Qué significa interoperabilidad?",
    "options": [
      "La obligación de usar el mismo software",
      "La capacidad de distintos sistemas para intercambiar y utilizar información",
      "La creación de imágenes fotorrealistas",
      "La duplicación automática de archivos"
    ],
    "correctAnswer": 1,
    "explanation": "La interoperabilidad permite que herramientas diferentes compartan e interpreten información de manera útil."
  },
  {
    "id": "BIM-163",
    "category": "Fundamentos BIM",
    "question": "¿Qué es un gemelo digital en términos generales?",
    "options": [
      "Una copia idéntica de un archivo CAD",
      "Una representación digital conectada con datos o comportamiento de un activo",
      "Dos modelos IFC unidos",
      "Un render del proyecto"
    ],
    "correctAnswer": 1,
    "explanation": "Un gemelo digital integra información digital y datos del activo para apoyar análisis y decisiones."
  },
  {
    "id": "BIM-164",
    "category": "Fundamentos BIM",
    "question": "¿Cuál es la relación correcta entre BIM y el software?",
    "options": [
      "BIM es una única aplicación",
      "BIM es una metodología apoyada por diferentes herramientas",
      "BIM solo funciona con software gratuito",
      "BIM es exclusivamente un formato"
    ],
    "correctAnswer": 1,
    "explanation": "BIM no es un producto único; sus procesos pueden apoyarse en múltiples herramientas y estándares."
  },
  {
    "id": "BIM-165",
    "category": "Fundamentos BIM",
    "question": "¿Qué función tiene la validación de un modelo?",
    "options": [
      "Comprobar que la información satisface requisitos definidos",
      "Aumentar automáticamente el LOD",
      "Eliminar la revisión humana",
      "Convertir cualquier modelo a IFC"
    ],
    "correctAnswer": 0,
    "explanation": "Validar consiste en comprobar geometría, datos y reglas frente a criterios o requisitos establecidos."
  },
  {
    "id": "BIM-166",
    "category": "Fundamentos BIM",
    "question": "¿Por qué es importante definir el propósito de la información?",
    "options": [
      "Para determinar qué información se necesita y cómo se utilizará",
      "Para escoger siempre el archivo más grande",
      "Para evitar responsabilidades",
      "Para eliminar los intercambios"
    ],
    "correctAnswer": 0,
    "explanation": "El propósito orienta el nivel de información, los métodos de producción y los criterios de aceptación."
  },
  {
    "id": "BIM-167",
    "category": "Beneficios de BIM",
    "question": "¿Qué beneficio aporta detectar interferencias antes de la construcción?",
    "options": [
      "Reduce retrabajos y cambios en obra",
      "Elimina la coordinación",
      "Aumenta la fragmentación",
      "Sustituye el control de calidad"
    ],
    "correctAnswer": 0,
    "explanation": "Resolver interferencias en fases tempranas reduce cambios costosos durante la ejecución."
  },
  {
    "id": "BIM-168",
    "category": "Beneficios de BIM",
    "question": "¿Cómo puede BIM mejorar las mediciones?",
    "options": [
      "Extrayendo cantidades de información estructurada del modelo",
      "Impidiendo actualizar el presupuesto",
      "Eliminando la clasificación",
      "Usando únicamente imágenes"
    ],
    "correctAnswer": 0,
    "explanation": "Las cantidades vinculadas al modelo pueden actualizarse y trazarse con mayor consistencia."
  },
  {
    "id": "BIM-169",
    "category": "Beneficios de BIM",
    "question": "¿Qué beneficio ofrece la simulación 4D?",
    "options": [
      "Visualizar la secuencia constructiva y conflictos temporales",
      "Calcular automáticamente cualquier estructura",
      "Sustituir el contrato",
      "Eliminar actividades del programa"
    ],
    "correctAnswer": 0,
    "explanation": "4D relaciona actividades con componentes y permite comunicar y analizar la secuencia prevista."
  },
  {
    "id": "BIM-170",
    "category": "Beneficios de BIM",
    "question": "¿Cómo ayuda BIM a comparar alternativas de diseño?",
    "options": [
      "Permite evaluar escenarios con información coherente",
      "Impide modificar el diseño",
      "Obliga a elegir la opción más barata",
      "Elimina los requisitos del cliente"
    ],
    "correctAnswer": 0,
    "explanation": "Los modelos permiten comparar alternativas frente a criterios de coste, plazo, desempeño y uso."
  },
  {
    "id": "BIM-171",
    "category": "Beneficios de BIM",
    "question": "¿Qué ventaja aporta un modelo de información durante la operación?",
    "options": [
      "Acceso estructurado a datos de equipos y mantenimiento",
      "Elimina la necesidad de inspecciones",
      "Garantiza que nunca habrá averías",
      "Sustituye al personal de operación"
    ],
    "correctAnswer": 0,
    "explanation": "La información validada ayuda a localizar equipos, consultar propiedades y planificar mantenimiento."
  },
  {
    "id": "BIM-172",
    "category": "Beneficios de BIM",
    "question": "¿Qué beneficio aporta la visualización 3D a participantes no técnicos?",
    "options": [
      "Facilita comprender propuestas espaciales",
      "Elimina las decisiones del cliente",
      "Sustituye toda documentación contractual",
      "Evita definir requisitos"
    ],
    "correctAnswer": 0,
    "explanation": "La visualización mejora la comprensión y comunicación de propuestas complejas."
  },
  {
    "id": "BIM-173",
    "category": "Beneficios de BIM",
    "question": "¿Cómo puede BIM contribuir a la sostenibilidad?",
    "options": [
      "Apoyando análisis de alternativas, materiales y rendimiento",
      "Garantizando automáticamente una certificación",
      "Eliminando todo consumo energético",
      "Sustituyendo la evaluación ambiental"
    ],
    "correctAnswer": 0,
    "explanation": "BIM proporciona geometría y datos para evaluar rendimiento y comparar decisiones."
  },
  {
    "id": "BIM-174",
    "category": "Beneficios de BIM",
    "question": "¿Qué ventaja aporta una fuente coordinada de información?",
    "options": [
      "Reduce duplicidades y decisiones basadas en versiones incorrectas",
      "Evita cualquier revisión",
      "Elimina la autoría",
      "Impide compartir información"
    ],
    "correctAnswer": 0,
    "explanation": "El control de versiones y la coordinación reducen errores derivados de información inconsistente."
  },
  {
    "id": "BIM-175",
    "category": "Beneficios de BIM",
    "question": "¿Cómo puede BIM apoyar la prefabricación?",
    "options": [
      "Proporcionando información coordinada y precisa para fabricar y montar",
      "Eliminando tolerancias",
      "Sustituyendo la logística",
      "Impidiendo cambios de diseño"
    ],
    "correctAnswer": 0,
    "explanation": "La prefabricación se beneficia de modelos coordinados, detalle adecuado y planificación de montaje."
  },
  {
    "id": "BIM-176",
    "category": "Beneficios de BIM",
    "question": "¿Qué beneficio aporta vincular costes al modelo?",
    "options": [
      "Analizar el impacto económico de cambios de diseño",
      "Fijar costes sin mediciones",
      "Eliminar la validación del presupuesto",
      "Evitar clasificar elementos"
    ],
    "correctAnswer": 0,
    "explanation": "La vinculación 5D facilita actualizar cantidades y evaluar cómo los cambios afectan al presupuesto."
  },
  {
    "id": "BIM-177",
    "category": "Beneficios de BIM",
    "question": "¿Cómo puede BIM reducir errores de interpretación?",
    "options": [
      "Mediante información visual y alfanumérica coordinada",
      "Eliminando toda documentación",
      "Usando solo modelos nativos",
      "Evitando revisiones"
    ],
    "correctAnswer": 0,
    "explanation": "La combinación de visualización y datos estructurados mejora la claridad de la información."
  },
  {
    "id": "BIM-178",
    "category": "Beneficios de BIM",
    "question": "¿Qué beneficio aporta la planificación logística basada en modelos?",
    "options": [
      "Permite estudiar accesos, acopios, maquinaria y zonas de seguridad",
      "Elimina la necesidad de planificación",
      "Garantiza que no habrá incidentes",
      "Sustituye la dirección de obra"
    ],
    "correctAnswer": 0,
    "explanation": "Los modelos pueden apoyar el análisis espacial y temporal de la logística de obra."
  },
  {
    "id": "BIM-179",
    "category": "Beneficios de BIM",
    "question": "¿Cómo puede BIM mejorar la comunicación con el cliente?",
    "options": [
      "Mostrando alternativas y consecuencias de forma comprensible",
      "Eliminando sus requisitos",
      "Restringiendo la información",
      "Sustituyendo las aprobaciones"
    ],
    "correctAnswer": 0,
    "explanation": "La visualización y los datos ayudan a explicar opciones y facilitar decisiones informadas."
  },
  {
    "id": "BIM-180",
    "category": "Beneficios de BIM",
    "question": "¿Qué beneficio ofrece la trazabilidad de cambios?",
    "options": [
      "Permite conocer revisiones, responsables y evolución de la información",
      "Evita guardar versiones",
      "Elimina la necesidad de aprobar",
      "Impide comparar propuestas"
    ],
    "correctAnswer": 0,
    "explanation": "La trazabilidad facilita auditoría, coordinación y control de decisiones."
  },
  {
    "id": "BIM-181",
    "category": "Beneficios de BIM",
    "question": "¿Cómo puede BIM apoyar el control de calidad?",
    "options": [
      "Facilitando comprobaciones frente a requisitos y reglas",
      "Eliminando inspecciones automáticamente",
      "Sustituyendo todos los procedimientos",
      "Ocultando incidencias"
    ],
    "correctAnswer": 0,
    "explanation": "Los datos estructurados permiten realizar controles manuales y automatizados más consistentes."
  },
  {
    "id": "BIM-182",
    "category": "Beneficios de BIM",
    "question": "¿Qué ventaja aporta integrar requisitos operacionales desde el diseño?",
    "options": [
      "Mejora la utilidad de la información para operación y mantenimiento",
      "Elimina el AIM",
      "Impide cambios posteriores",
      "Reduce siempre la inversión inicial"
    ],
    "correctAnswer": 0,
    "explanation": "Considerar operación desde fases tempranas mejora la entrega y el valor del activo durante su uso."
  },
  {
    "id": "BIM-183",
    "category": "Beneficios de BIM",
    "question": "¿Cómo puede BIM reducir el riesgo de usar información obsoleta?",
    "options": [
      "Mediante control de estados, revisiones y versiones",
      "Eliminando el historial",
      "Copiando archivos en correos",
      "Usando nombres genéricos"
    ],
    "correctAnswer": 0,
    "explanation": "La gestión controlada de información facilita identificar qué versión está vigente."
  },
  {
    "id": "BIM-184",
    "category": "Beneficios de BIM",
    "question": "¿Qué beneficio aporta la coordinación interdisciplinar?",
    "options": [
      "Detecta incompatibilidades antes y mejora la integración del diseño",
      "Elimina todas las reuniones",
      "Transfiere toda responsabilidad",
      "Obliga a usar una sola herramienta"
    ],
    "correctAnswer": 0,
    "explanation": "La coordinación temprana reduce conflictos entre arquitectura, estructuras e instalaciones."
  },
  {
    "id": "BIM-185",
    "category": "Beneficios de BIM",
    "question": "¿Cómo puede BIM apoyar la estimación de plazos?",
    "options": [
      "Relacionando actividades con componentes y cantidades",
      "Sustituyendo el programa contractual",
      "Eliminando recursos",
      "Usando únicamente renders"
    ],
    "correctAnswer": 0,
    "explanation": "La relación entre modelo y planificación permite analizar duraciones, secuencias y dependencias."
  },
  {
    "id": "BIM-186",
    "category": "Beneficios de BIM",
    "question": "¿Qué beneficio aporta la extracción automatizada de cantidades?",
    "options": [
      "Mayor rapidez y consistencia si el modelo está correctamente estructurado",
      "Garantía de presupuesto exacto sin revisión",
      "Eliminación de clasificaciones",
      "Independencia total de la calidad del modelo"
    ],
    "correctAnswer": 0,
    "explanation": "La automatización mejora eficiencia, pero depende de modelado, clasificación y reglas correctas."
  },
  {
    "id": "BIM-187",
    "category": "Beneficios de BIM",
    "question": "¿Cómo ayuda BIM en rehabilitación o reforma?",
    "options": [
      "Facilita integrar información existente y evaluar intervenciones",
      "Elimina la necesidad de levantamientos",
      "Garantiza conocer elementos ocultos",
      "Sustituye las inspecciones del edificio"
    ],
    "correctAnswer": 0,
    "explanation": "Un modelo del estado existente puede apoyar análisis, coordinación y planificación de intervenciones."
  },
  {
    "id": "BIM-188",
    "category": "Beneficios de BIM",
    "question": "¿Qué ventaja ofrece el escaneo láser combinado con BIM?",
    "options": [
      "Capturar condiciones existentes y compararlas con el modelo",
      "Eliminar todos los errores de medición",
      "Crear automáticamente todos los datos del activo",
      "Sustituir cualquier validación"
    ],
    "correctAnswer": 0,
    "explanation": "Las nubes de puntos ayudan a documentar geometría existente y verificar desviaciones."
  },
  {
    "id": "BIM-189",
    "category": "Beneficios de BIM",
    "question": "¿Cómo puede BIM apoyar la gestión de espacios?",
    "options": [
      "Relacionando áreas, usos, ocupación y requisitos",
      "Eliminando la necesidad de planos",
      "Sustituyendo toda gestión inmobiliaria",
      "Impidiendo cambios de uso"
    ],
    "correctAnswer": 0,
    "explanation": "La información espacial puede apoyar planificación, ocupación y gestión de instalaciones."
  },
  {
    "id": "BIM-190",
    "category": "Beneficios de BIM",
    "question": "¿Qué beneficio aporta BIM a la seguridad y salud?",
    "options": [
      "Permite visualizar riesgos y planificar medidas preventivas",
      "Garantiza que no habrá accidentes",
      "Elimina al coordinador de seguridad",
      "Sustituye la normativa aplicable"
    ],
    "correctAnswer": 0,
    "explanation": "La simulación y visualización ayudan a identificar riesgos y comunicar medidas, sin sustituir la gestión preventiva."
  },
  {
    "id": "BIM-191",
    "category": "Beneficios de BIM",
    "question": "¿Cómo puede BIM mejorar la entrega al operador?",
    "options": [
      "Estructurando y validando información relevante del activo",
      "Entregando todos los archivos sin filtrar",
      "Eliminando manuales",
      "Sustituyendo el mantenimiento preventivo"
    ],
    "correctAnswer": 0,
    "explanation": "Una entrega orientada a requisitos operacionales facilita el uso posterior de la información."
  },
  {
    "id": "BIM-192",
    "category": "Beneficios de BIM",
    "question": "¿Qué ventaja aporta vincular documentación a objetos del modelo?",
    "options": [
      "Facilita localizar fichas, manuales y certificados relacionados",
      "Elimina el control documental",
      "Impide actualizar documentos",
      "Sustituye el CDE"
    ],
    "correctAnswer": 0,
    "explanation": "Los vínculos permiten acceder a documentación contextualizada desde elementos o sistemas."
  },
  {
    "id": "BIM-193",
    "category": "Beneficios de BIM",
    "question": "¿Cómo puede BIM favorecer la industrialización de la construcción?",
    "options": [
      "Apoyando estandarización, fabricación digital y montaje coordinado",
      "Eliminando tolerancias de fabricación",
      "Sustituyendo todos los oficios",
      "Impidiendo soluciones personalizadas"
    ],
    "correctAnswer": 0,
    "explanation": "La información digital coordinada facilita procesos de fabricación y montaje más controlados."
  },
  {
    "id": "BIM-194",
    "category": "Beneficios de BIM",
    "question": "¿Qué beneficio aporta analizar escenarios de mantenimiento?",
    "options": [
      "Comparar estrategias, frecuencias y efectos sobre el activo",
      "Eliminar todas las averías",
      "Sustituir datos reales",
      "Evitar actualizar el AIM"
    ],
    "correctAnswer": 0,
    "explanation": "La información del activo puede apoyar decisiones sobre mantenimiento y renovación."
  },
  {
    "id": "BIM-195",
    "category": "Beneficios de BIM",
    "question": "¿Cómo puede BIM mejorar la transparencia del proyecto?",
    "options": [
      "Facilitando acceso controlado a información trazable y comprensible",
      "Permitiendo cambiar datos sin registro",
      "Eliminando responsabilidades",
      "Usando archivos sin revisión"
    ],
    "correctAnswer": 0,
    "explanation": "La trazabilidad y los flujos controlados hacen más visibles el estado y la procedencia de la información."
  },
  {
    "id": "BIM-196",
    "category": "Beneficios de BIM",
    "question": "¿Qué beneficio aporta la detección de desviaciones entre obra y modelo?",
    "options": [
      "Permite identificar diferencias y tomar acciones correctivas",
      "Elimina la necesidad de tolerancias",
      "Garantiza ejecución perfecta",
      "Sustituye la supervisión"
    ],
    "correctAnswer": 0,
    "explanation": "La comparación con levantamientos o datos de obra ayuda a controlar lo ejecutado."
  },
  {
    "id": "BIM-197",
    "category": "Beneficios de BIM",
    "question": "¿Cómo puede BIM apoyar decisiones sobre el ciclo de vida?",
    "options": [
      "Integrando información de inversión, operación, mantenimiento y renovación",
      "Considerando solo el coste inicial",
      "Eliminando datos de operación",
      "Sustituyendo la estrategia del activo"
    ],
    "correctAnswer": 0,
    "explanation": "La visión de ciclo de vida permite evaluar decisiones más allá del coste inicial."
  },
  {
    "id": "BIM-198",
    "category": "Beneficios de BIM",
    "question": "¿Qué ventaja aporta un entorno colaborativo bien gestionado?",
    "options": [
      "Información más accesible, controlada y oportuna para los participantes autorizados",
      "Acceso sin restricciones para cualquier persona",
      "Eliminación de revisiones",
      "Duplicación automática de archivos"
    ],
    "correctAnswer": 0,
    "explanation": "Un entorno colaborativo facilita intercambio controlado y reduce pérdidas de información."
  },
  {
    "id": "BIM-199",
    "category": "Beneficios de BIM",
    "question": "¿Cómo puede BIM apoyar una mejor toma de decisiones?",
    "options": [
      "Proporcionando información contextualizada y escenarios comparables",
      "Eliminando la necesidad de criterios",
      "Garantizando una única solución válida",
      "Sustituyendo a los responsables"
    ],
    "correctAnswer": 0,
    "explanation": "Los modelos y datos ayudan a comprender consecuencias, pero la decisión sigue requiriendo criterios y responsables."
  },
  {
    "id": "BIM-200",
    "category": "Beneficios de BIM",
    "question": "¿Qué beneficio aporta reutilizar información entre fases?",
    "options": [
      "Reduce la recreación de datos y mejora la continuidad informativa",
      "Impide actualizar la información",
      "Elimina la validación en cada fase",
      "Obliga a conservar todos los datos sin filtrar"
    ],
    "correctAnswer": 0,
    "explanation": "Reutilizar información validada reduce duplicidad, aunque debe revisarse su adecuación al nuevo propósito."
  }
]

export default questions
