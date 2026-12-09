/* =========================================================
   EXPEDIENTE DOOMSDAY · AVT — EQUIPOS, GLOSARIO Y TRIVIA
   Actualizado: Facciones corregidas + Equipo de Doom ampliado
   ========================================================= */

window.DATA_EQUIPOS = {
  factions: [
    { id: "todos", label: "Todos los bloques" },
    { id: "vengadores", label: "Los Vengadores" },
    { id: "nuevos_vengadores", label: "Nuevos Vengadores*" },
    { id: "cuatro_fantasticos", label: "4 Fantásticos (828)" },
    { id: "xmen", label: "X-Men y Hermandad" },
    { id: "wakanda_talokan", label: "Wakanda y Talokan" },
    { id: "avt_aliados", label: "AVT y Aliados" },
    { id: "doom", label: "Fuerza de Doom" }
  ],

  characters: [
    // 1. Los Vengadores (Equipo de Sam Wilson)
    {
      name: "Sam Wilson (Capitán América)",
      faction: "vengadores",
      factionLabel: "Los Vengadores",
      lastSeen: "Capitán América: Un Nuevo Mundo (2025)",
      role: "Lidera la reconstrucción oficial de los Vengadores en Tierra-616, disputa el nombre con los Nuevos Vengadores y choca inicialmente con Cíclope."
    },
    {
      name: "Thor",
      faction: "vengadores",
      factionLabel: "Los Vengadores",
      lastSeen: "Amor y Trueno (2022)",
      role: "Adopta un tono más grave y guerrero, despierta rayos dorados ligados a la Odinforce y busca proteger a su hija Love mientras intenta unir frentes."
    },
    {
      name: "Joaquín Torres (Falcon)",
      faction: "vengadores",
      factionLabel: "Los Vengadores",
      lastSeen: "Capitán América: Un Nuevo Mundo (2025)",
      role: "Compañero directo de Sam Wilson en el ala aérea y operativa de los Vengadores."
    },
    {
      name: "Scott Lang (Ant-Man)",
      faction: "vengadores",
      factionLabel: "Los Vengadores",
      lastSeen: "Ant-Man y la Avispa: Quantumania (2023)",
      role: "Veterano con experiencia en realidades cuánticas; en los avances aparece la preocupación por su hija Cassie."
    },
    {
      name: "Shang-Chi",
      faction: "vengadores",
      factionLabel: "Los Vengadores",
      lastSeen: "Shang-Chi y la Leyenda de los Diez Anillos (2021)",
      role: "Porta los Diez Anillos —cuyo origen misterioso sigue resonando en el multiverso— y protagoniza duelos cuerpo a cuerpo (como frente a Gambito)."
    },

    // 2. Nuevos Vengadores (Thunderbolts*)
    {
      name: "Yelena Belova",
      faction: "nuevos_vengadores",
      factionLabel: "Nuevos Vengadores*",
      lastSeen: "Thunderbolts* (2025)",
      role: "Pilar emocional y táctica del equipo tras contener al Vacío; defiende la legitimidad del grupo frente a Sam Wilson y choca con Mística."
    },
    {
      name: "Bucky Barnes",
      faction: "nuevos_vengadores",
      factionLabel: "Nuevos Vengadores*",
      lastSeen: "Thunderbolts* (2025)",
      role: "Puente entre los viejos Vengadores y el nuevo escuadrón; su reencuentro con Steve Rogers promete una de las cargas emocionales más fuertes."
    },
    {
      name: "John Walker (U.S. Agent)",
      faction: "nuevos_vengadores",
      factionLabel: "Nuevos Vengadores*",
      lastSeen: "Thunderbolts* (2025)",
      role: "Combate de choque y fricción constante con las decisiones de liderazgo dentro del grupo."
    },
    {
      name: "Guardián Rojo (Alexei)",
      faction: "nuevos_vengadores",
      factionLabel: "Nuevos Vengadores*",
      lastSeen: "Thunderbolts* (2025)",
      role: "Aporta el corazón, la impulsividad y el contrapunto cómico/familiar junto a Yelena."
    },
    {
      name: "Ghost (Ava Starr)",
      faction: "nuevos_vengadores",
      factionLabel: "Nuevos Vengadores*",
      lastSeen: "Thunderbolts* (2025)",
      role: "Especialista en intangibilidad e infiltración en misiones de alto riesgo."
    },
    {
      name: "Bob Reynolds (Sentry)",
      faction: "nuevos_vengadores",
      factionLabel: "Nuevos Vengadores*",
      lastSeen: "Thunderbolts* (2025)",
      role: "Un poder casi divino equilibrado en un hilo frágil; clave si la batalla escala a nivel cósmico o si Doom intenta despertar al Vacío."
    },

    // 3. Los Cuatro Fantásticos (Tierra-828)
    {
      name: "Reed Richards (Sr. Fantástico)",
      faction: "cuatro_fantasticos",
      factionLabel: "4 Fantásticos (828)",
      lastSeen: "Los Cuatro Fantásticos: Primeros Pasos (2025)",
      role: "Mente científica de Tierra-828 y antiguo compañero universitario de Victor von Doom; conoce de cerca el peligro de las incursiones y el poder de su hijo."
    },
    {
      name: "Sue Storm (Mujer Invisible)",
      faction: "cuatro_fantasticos",
      factionLabel: "4 Fantásticos (828)",
      lastSeen: "Los Cuatro Fantásticos: Primeros Pasos (2025)",
      role: "Escudo y fuerza protectora de la familia; en los avances se la ve conteniendo masas colosales de agua/energía y defendiendo a Franklin."
    },
    {
      name: "Johnny Storm (Antorcha Humana)",
      faction: "cuatro_fantasticos",
      factionLabel: "4 Fantásticos (828)",
      lastSeen: "Los Cuatro Fantásticos: Primeros Pasos (2025)",
      role: "Impulso aéreo y ofensivo de la Primera Familia en territorio desconocido."
    },
    {
      name: "Ben Grimm (La Mole)",
      faction: "cuatro_fantasticos",
      factionLabel: "4 Fantásticos (828)",
      lastSeen: "Los Cuatro Fantásticos: Primeros Pasos (2025)",
      role: "Fuerza bruta, lealtad y calidez humana frente al caos multiversal."
    },
    {
      name: "Franklin Richards",
      faction: "cuatro_fantasticos",
      factionLabel: "4 Fantásticos (828)",
      lastSeen: "Post-créditos de 4 Fantásticos: Primeros Pasos (2025)",
      role: "Hijo de Reed y Sue con potencial cósmico descomunal; ya recibió la visita directa de Doctor Doom en su habitación."
    },

    // 4. X-Men y Hermandad
    {
      name: "Charles Xavier (Profesor X)",
      faction: "xmen",
      factionLabel: "X-Men y Hermandad",
      lastSeen: "Universo clásico mutante / Mencionado en The Marvels (2023)",
      role: "Guía de los mutantes en un universo amenazado por la colisión con otras realidades."
    },
    {
      name: "Cíclope (Scott Summers)",
      faction: "xmen",
      factionLabel: "X-Men y Hermandad",
      lastSeen: "Universo clásico mutante · Tráiler de Doomsday",
      role: "Líder de campo de los X-Men; protagoniza el choque directo con Capitán América (Sam Wilson) y lanza el grito de guerra mutante en los avances."
    },
    {
      name: "Magneto (Erik Lehnsherr)",
      faction: "xmen",
      factionLabel: "X-Men y Hermandad",
      lastSeen: "Universo clásico mutante",
      role: "Fuerza magnética monumental y figura ambigua entre la supervivencia mutante y el choque con el resto del multiverso."
    },
    {
      name: "Bestia, Rondador Nocturno, Gambito y Mística",
      faction: "xmen",
      factionLabel: "X-Men y Hermandad",
      lastSeen: "The Marvels (2023) / Universo mutante · Tráiler",
      role: "Núcleo operativo mutante: Bestia en el frente científico/médico, Rondador en teletransporte, Gambito en duelo con Shang-Chi y Mística enfrentando a Yelena."
    },
    {
      name: "Deadpool y Wolverine",
      faction: "xmen",
      factionLabel: "X-Men y Hermandad",
      lastSeen: "Deadpool & Wolverine (2024)",
      role: "Dúo de Tierra-10005 que sobrevivió al Destripador Temporal y al Vacío; piezas clave del cruce multiversal rumbo a Secret Wars."
    },

    // 5. Wakanda y Talokan
    {
      name: "Shuri (Pantera Negra) y M'Baku",
      faction: "wakanda_talokan",
      factionLabel: "Wakanda y Talokan",
      lastSeen: "Pantera Negra: Wakanda por Siempre (2022)",
      role: "Defienden el vibranium y la soberanía de Wakanda mientras evalúan alianzas en medio de una crisis que supera las fronteras de su nación."
    },
    {
      name: "Namor, Namora y Attuma",
      faction: "wakanda_talokan",
      factionLabel: "Wakanda y Talokan",
      lastSeen: "Pantera Negra: Wakanda por Siempre (2022)",
      role: "Guerreros de Talokan con fuerza sobrehumana y rencores históricos sin resolver; pieza clave ante amenazas marítimas o de incursión."
    },

    // 6. AVT y Aliados Independientes (sin pertenecer al equipo de Sam Wilson)
    {
      name: "Steve Rogers (Regreso / Nomad)",
      faction: "avt_aliados",
      factionLabel: "Aliado Independiente · Nomad",
      lastSeen: "Endgame (2019) · Visto en tráiler de Doomsday",
      role: "No pertenece al equipo de Sam Wilson: regresa por cuenta propia desde su línea alterna junto a Peggy y su hijo cuando Los Cuatro Fantásticos van a buscarlo."
    },
    {
      name: "White Vision",
      faction: "avt_aliados",
      factionLabel: "Aliado Independiente",
      lastSeen: "VisionQuest (2026)",
      role: "Opera fuera de los Vengadores oficiales tras VisionQuest; su búsqueda de identidad y memoria lo conecta directo con Wanda y la crisis de Doom."
    },
    {
      name: "Loki (Dios de las Historias)",
      faction: "avt_aliados",
      factionLabel: "AVT y Aliados",
      lastSeen: "Loki Temporada 2 (2023)",
      role: "Sostiene con vida las líneas temporales como Yggdrasil; su trono es el centro gravitacional de toda amenaza a la estructura del multiverso."
    },
    {
      name: "Sylvie (Variante de Loki)",
      faction: "avt_aliados",
      factionLabel: "AVT y Aliados",
      lastSeen: "Loki Temporada 2 (2023)",
      role: "La variante que liberó el libre albedrío al eliminar a Aquel que permanece; aliada clave (y rumorada entre las figuras encapuchadas) en torno al árbol temporal."
    },
    {
      name: "Mobius y Ouroboros (AVT)",
      faction: "avt_aliados",
      factionLabel: "AVT y Aliados",
      lastSeen: "Loki Temporada 2 (2023)",
      role: "Operativos de la AVT encargados de rastrear anomalías temporales y contener desbordes multiversales."
    },
    {
      name: "Peggy Carter, Cassie Lang, Kate Bishop y Love",
      faction: "avt_aliados",
      factionLabel: "AVT y Aliados",
      lastSeen: "Endgame / Quantumania / Hawkeye / Amor y Trueno",
      role: "Vínculos afectivos y nueva generación: Peggy en el pasado alterno con Steve, Cassie cautiva, Kate observando dos mundos en el cielo y Love junto a Thor."
    },

    // 7. Fuerza de Doom (Confirmados + Rumores clave de aliados/cautivos)
    {
      name: "Victor von Doom (Doctor Doom)",
      faction: "doom",
      factionLabel: "Fuerza de Doom · Confirmado",
      lastSeen: "Post-créditos de 4 Fantásticos: Primeros Pasos (2025)",
      role: "Gobernante de Latveria en Tierra-828, genio científico y hechicero. Ejecuta un plan quirúrgico para neutralizar a quienes pueden frenar las incursiones."
    },
    {
      name: "Brujas Latverianas, Centinelas y Doombots",
      faction: "doom",
      factionLabel: "Fuerza de Doom · Confirmado",
      lastSeen: "Avances de Doomsday (2026)",
      role: "El ejército tecnológico y místico de Doom: Doombots, hechiceras encapuchadas y Centinelas gigantes desplegados contra héroes y mutantes."
    },
    {
      name: "Wanda Maximoff (Bruja Escarlata)",
      faction: "doom",
      factionLabel: "Fuerza de Doom · Rumor fuerte",
      lastSeen: "Pistas en VisionQuest (2026)",
      role: "Señalada como la figura de túnica roja junto a Doom; su magia del caos sería clave para moldear la realidad tras el colapso multiversal."
    },
    {
      name: "Clea",
      faction: "doom",
      factionLabel: "Fuerza de Doom · Rumor / Misterio",
      lastSeen: "Multiverse of Madness (2022)",
      role: "Los rumores la vinculan con la hechicera de túnica púrpura del círculo de Doom o con el pacto místico de Doctor Strange para contener las incursiones."
    },
    {
      name: "Hulk (Controlado / Neutralizado)",
      faction: "doom",
      factionLabel: "Fuerza de Doom · Rumor de tráiler",
      lastSeen: "Spider-Man: Brand New Day / Avances (2026)",
      role: "Tras los eventos recientes de 2026, fuertes teorías apuntan a que Doom manipula o neutraliza el poder gamma de Banner para usarlo en su tablero."
    }
  ],

  tensions: [
    {
      title: "1. Vengadores (Sam Wilson) vs. Nuevos Vengadores (Yelena y compañía)",
      desc: "Dos equipos que reclaman la herencia y el nombre de Los Vengadores en medio de una crisis que no da espacio para egos ni disputas de marca."
    },
    {
      title: "2. Reed Richards vs. Victor von Doom",
      desc: "Antiguos compañeros de estudios en Tierra-828 que representan dos formas opuestas de responder ante el colapso del multiverso: contención y familia vs. dominio absoluto."
    },
    {
      title: "3. Vengadores vs. X-Men",
      desc: "Desconfianza mutua ante realidades que chocan y se amenazan unas a otras antes de entender que el verdadero enemigo está en otro lado."
    },
    {
      title: "4. Wakanda y Talokan bajo presión multiversal",
      desc: "Una paz frágil puesta a prueba cuando el peligro ya no viene solo de la superficie o del océano, sino de otras dimensiones."
    },
    {
      title: "5. El rostro de Doom y la memoria de Tony Stark",
      desc: "El impacto emocional y táctico que genera ver el rostro de Robert Downey Jr. detrás de la máscara de Doom ante quienes lucharon junto a Tony."
    }
  ],

  missing: [
    {
      name: "Doctor Strange y Clea",
      status: "Frente místico en suspenso",
      note: "Tras partir hacia la Dimensión Oscura para detener una incursión, su paradero y posible negociación con Doom son una de las mayores incógnitas."
    },
    {
      name: "Spider-Man (Peter Parker)",
      status: "Tras Brand New Day (2026)",
      note: "Uno de los héroes centrales de Tierra-616; su cruce directo con la amenaza de Doom o su salto hacia Secret Wars es tema obligado en las apuestas."
    },
    {
      name: "Tobey Maguire y Andrew Garfield (Spider-Man)",
      status: "Rumoreados / Reserva Secret Wars",
      note: "Fuera de la lista oficial igual que ocurrió con Steve Rogers antes del tráiler; son los cameos arácnidos más esperados del multiverso."
    },
    {
      name: "Capitana Marvel y Monica Rambeau",
      status: "Frente cósmico / Objetivo de Doom",
      note: "Monica quedó atrapada en la Mansión X en The Marvels mientras Carol intenta cruzar de vuelta; los rumores indican que Doom buscó neutralizarla primero."
    },
    {
      name: "Jean Grey (Fénix)",
      status: "Gran ausente mutante",
      note: "No figura en la alineación clásica de X-Men anunciada para Doomsday, lo que la convierte en una carta guardada de altísimo poder para Secret Wars."
    },
    {
      name: "Clint Barton y America Chavez",
      status: "Fuera del anuncio inicial",
      note: "Hawkeye confirmó su ausencia en esta entrega, mientras el poder de America Chavez para abrir portales multiversales apunta directo a Secret Wars."
    },
    {
      name: "Ms. Marvel y Wiccan",
      status: "Nueva generación / Campeones",
      note: "Los brazaletes de Kamala resonaron con los Diez Anillos y los hijos de Wanda reaparecen en el arco mágico rumbo a la guerra multiversal."
    },
    {
      name: "Daredevil y Moon Knight",
      status: "Defensores urbanos en reserva",
      note: "Ausentes de la primera oleada oficial, con posibilidades de defender Tierra-616 del ataque de los Doombots o sumarse en Secret Wars."
    },
    {
      name: "Guardianes de la Galaxia y She-Hulk",
      status: "Frentes cósmico y gamma por aclarar",
      note: "Con un conflicto que escala a lo multiversal y a la Odinforce, todos miran si habrá cameos o reservas para Secret Wars."
    }
  ],

  glossary: [
    {
      term: "Incursión",
      category: "Multiverso",
      def: "Choque catastrófico entre dos universos que debilita la realidad y amenaza con destruir uno o ambos mundos si no se detiene a tiempo."
    },
    {
      term: "Yggdrasil (Dios de las Historias)",
      category: "Loki T2",
      def: "El árbol cósmico formado por las infinitas líneas temporales que Loki sostiene con vida desde el Fin de los Tiempos tras destruir el Telar."
    },
    {
      term: "Odinforce",
      category: "Poder / Asgard",
      def: "Energía cósmica ancestral asociada a los reyes de Asgard y manifestada en los rayos dorados de Thor en los avances."
    },
    {
      term: "Tierra-828",
      category: "Realidades",
      def: "Universo retrofuturista donde habitan Los Cuatro Fantásticos y Victor von Doom antes de cruzar hacia otras realidades."
    },
    {
      term: "Latveria",
      category: "Geografía / Doom",
      def: "Nación soberana gobernada por Victor von Doom, base de su poder científico, político y de sus Brujas Latverianas."
    },
    {
      term: "Ser Ancla",
      category: "Reglas del Multiverso",
      def: "Figura central cuya existencia estabiliza una línea temporal; su pérdida acelera el deterioro de ese universo."
    },
    {
      term: "Battleworld / Secret Wars",
      category: "Horizonte 2027",
      def: "El escenario de fragmentos de realidades fusionadas que conecta directamente a Doomsday con la siguiente película de los Vengadores."
    }
  ],

  trivia: [
    {
      q: "¿Qué era realmente el Telar del Tiempo en la Temporada 2 de Loki?",
      options: [
        "Una batería infinita creada por la AVT",
        "Un mecanismo de seguridad diseñado para destruir las ramas y dejar solo una línea temporal",
        "Un portal directo hacia el reino de Latveria"
      ],
      answer: 1,
      explain: "El Telar no estaba hecho para sostener ramas infinitas, sino para podarlas/destruirlas si se desbordaban, dejando viva solo la Sagrada Línea."
    },
    {
      q: "¿Qué hace Loki al final de la Temporada 2 de Loki?",
      options: [
        "Destruye el Telar y toma las ramas temporales para sostenerlas como un árbol cósmico (Yggdrasil)",
        "Borra los recuerdos de Mobius y sella la AVT para siempre",
        "Entrega el trono a Aquel que permanece"
      ],
      answer: 0,
      explain: "Loki asume el rol del Dios de las Historias y da vida a las ramas temporales formando Yggdrasil."
    },
    {
      q: "¿Qué ocurre en la escena post-créditos de Thunderbolts*?",
      options: [
        "Llega una nave interdimensional con el emblema de Los Cuatro Fantásticos",
        "Aparece Doctor Doom reconstruyendo la Torre de los Vengadores",
        "Mobius viaja a Wakanda en busca de Shuri"
      ],
      answer: 0,
      explain: "Una nave del '4' entra en escena en medio de la discusión sobre el nombre de Los Vengadores."
    },
    {
      q: "¿A quién se acerca Victor von Doom en la escena post-créditos de Los Cuatro Fantásticos: Primeros Pasos?",
      options: [
        "A Franklin Richards, el hijo de Reed y Sue",
        "A Namor en las profundidades de Talokan",
        "A Scott Lang en el Reino Cuántico"
      ],
      answer: 0,
      explain: "Doom aparece de espaldas con su capa y máscara cerca del pequeño Franklin Richards."
    },
    {
      q: "¿De qué universo proviene la Primera Familia en Los Cuatro Fantásticos: Primeros Pasos?",
      options: [
        "De Tierra-828",
        "De Tierra-616",
        "Del Vacío al final del tiempo"
      ],
      answer: 0,
      explain: "Los Cuatro Fantásticos pertenecen a la Tierra-828."
    },
    {
      q: "¿Qué representa el brillo dorado de los rayos de Thor en los avances de Doomsday?",
      options: [
        "Un fallo de su martillo Mjolnir",
        "La energía cósmica de la Odinforce",
        "Un hechizo de las Brujas Latverianas"
      ],
      answer: 1,
      explain: "En los cómics y avances, la energía dorada remite a la Odinforce."
    },
    {
      q: "¿Cuál es la frase que dice Steve Rogers en el tráiler al hablar de su pasado?",
      options: [
        "\"Vengadores, unidos por última vez\"",
        "\"Éramos seis. Nos llamaban Los Vengadores\"",
        "\"El tiempo siempre cobra su precio\""
      ],
      answer: 1,
      explain: "Steve confiesa su historia frente a su hijo con esa frase cargada de memoria."
    },
    {
      q: "¿Qué son las Incursiones en el multiverso?",
      options: [
        "Colisiones entre universos que amenazan con destruir uno o ambos mundos",
        "Viajes cortos dentro de una misma línea temporal",
        "Entrenamientos de la AVT en el Vacío"
      ],
      answer: 0,
      explain: "Una incursión ocurre cuando dos realidades chocan y ponen en peligro la supervivencia de los mundos involucrados."
    },
    {
      q: "¿Qué dos grupos disputan el nombre de 'Los Vengadores' tras los sucesos de 2025?",
      options: [
        "El equipo de Sam Wilson y los Nuevos Vengadores (Thunderbolts*)",
        "Los X-Men y los Cuatro Fantásticos",
        "Wakanda y Talokan"
      ],
      answer: 0,
      explain: "Sam Wilson arma su equipo mientras Yelena y compañía quedan presentados como Nuevos Vengadores."
    },
    {
      q: "¿Dónde está programada la función de Andrés y Marty para ver Avengers: Doomsday?",
      options: [
        "Miércoles 16 de diciembre en Casablanca",
        "Sábado 19 de diciembre a las 13:40 hrs en Cinépolis Plaza Egaña (Sala 4, D-7 y D-8)",
        "Domingo 20 de diciembre en el Costanera Center"
      ],
      answer: 1,
      explain: "¡La misión oficial es el sábado 19 de diciembre a las 13:40 hrs en Cinépolis Plaza Egaña, Sala 4, asientos D-7 y D-8!"
    }
  ]
};