/* =========================================================
   EXPEDIENTE DOOMSDAY · AVT — EQUIPOS, GLOSARIO Y TRIVIA (35 PREGUNTAS)
   Actualizado: Wong, Namora, Sometidos por Doom + Etiquetas de Universo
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
      universe: "Tierra-616",
      lastSeen: "Capitán América: Un Nuevo Mundo (2025)",
      role: "Lidera la reconstrucción oficial de los Vengadores en Tierra-616, disputa el nombre con los Nuevos Vengadores y choca inicialmente con Cíclope."
    },
    {
      name: "Thor",
      faction: "vengadores",
      factionLabel: "Los Vengadores",
      universe: "Tierra-616",
      lastSeen: "Amor y Trueno (2022)",
      role: "Adopta un tono más grave y guerrero, despierta rayos dorados ligados a la Odinforce y busca proteger a su hija Love mientras intenta unir frentes."
    },
    {
      name: "Joaquín Torres (Falcon)",
      faction: "vengadores",
      factionLabel: "Los Vengadores",
      universe: "Tierra-616",
      lastSeen: "Capitán América: Un Nuevo Mundo (2025)",
      role: "Compañero directo de Sam Wilson en el ala aérea y operativa de los Vengadores."
    },
    {
      name: "Scott Lang (Ant-Man)",
      faction: "vengadores",
      factionLabel: "Los Vengadores",
      universe: "Tierra-616",
      lastSeen: "Ant-Man y la Avispa: Quantumania (2023)",
      role: "Veterano con experiencia en realidades cuánticas; en los avances aparece la preocupación por su hija Cassie."
    },
    {
      name: "Shang-Chi",
      faction: "vengadores",
      factionLabel: "Los Vengadores",
      universe: "Tierra-616",
      lastSeen: "Shang-Chi y la Leyenda de los Diez Anillos (2021)",
      role: "Porta los Diez Anillos —cuyo origen misterioso sigue resonando en el multiverso— y protagoniza duelos cuerpo a cuerpo (como frente a Gambito)."
    },

    // 2. Nuevos Vengadores (Thunderbolts*)
    {
      name: "Yelena Belova",
      faction: "nuevos_vengadores",
      factionLabel: "Nuevos Vengadores*",
      universe: "Tierra-616",
      lastSeen: "Thunderbolts* (2025)",
      role: "Pilar emocional y táctica del equipo tras contener al Vacío; defiende la legitimidad del grupo frente a Sam Wilson y choca con Mística."
    },
    {
      name: "Bucky Barnes",
      faction: "nuevos_vengadores",
      factionLabel: "Nuevos Vengadores*",
      universe: "Tierra-616",
      lastSeen: "Thunderbolts* (2025)",
      role: "Puente entre los viejos Vengadores y el nuevo escuadrón; su reencuentro con Steve Rogers promete una de las cargas emocionales más fuertes."
    },
    {
      name: "John Walker (U.S. Agent)",
      faction: "nuevos_vengadores",
      factionLabel: "Nuevos Vengadores*",
      universe: "Tierra-616",
      lastSeen: "Thunderbolts* (2025)",
      role: "Combate de choque y fricción constante con las decisiones de liderazgo dentro del grupo."
    },
    {
      name: "Guardián Rojo (Alexei)",
      faction: "nuevos_vengadores",
      factionLabel: "Nuevos Vengadores*",
      universe: "Tierra-616",
      lastSeen: "Thunderbolts* (2025)",
      role: "Aporta el corazón, la impulsividad y el contrapunto cómico/familiar junto a Yelena."
    },
    {
      name: "Ghost (Ava Starr)",
      faction: "nuevos_vengadores",
      factionLabel: "Nuevos Vengadores*",
      universe: "Tierra-616",
      lastSeen: "Thunderbolts* (2025)",
      role: "Especialista en intangibilidad e infiltración en misiones de alto riesgo."
    },
    {
      name: "Bob Reynolds (Sentry)",
      faction: "nuevos_vengadores",
      factionLabel: "Nuevos Vengadores*",
      universe: "Tierra-616",
      lastSeen: "Thunderbolts* (2025)",
      role: "Un poder casi divino equilibrado en un hilo frágil; clave si la batalla escala a nivel cósmico o si Doom intenta despertar al Vacío."
    },

    // 3. Los Cuatro Fantásticos (Tierra-828)
    {
      name: "Reed Richards (Sr. Fantástico)",
      faction: "cuatro_fantasticos",
      factionLabel: "4 Fantásticos (828)",
      universe: "Tierra-828",
      lastSeen: "Los Cuatro Fantásticos: Primeros Pasos (2025)",
      role: "Mente científica de Tierra-828 y antiguo compañero universitario de Victor von Doom; conoce de cerca el peligro de las incursiones y el poder de su hijo."
    },
    {
      name: "Sue Storm (Mujer Invisible)",
      faction: "cuatro_fantasticos",
      factionLabel: "4 Fantásticos (828)",
      universe: "Tierra-828",
      lastSeen: "Los Cuatro Fantásticos: Primeros Pasos (2025)",
      role: "Escudo y fuerza protectora de la familia; en los avances se la ve conteniendo masas colosales de agua/energía y defendiendo a Franklin."
    },
    {
      name: "Johnny Storm (Antorcha Humana)",
      faction: "cuatro_fantasticos",
      factionLabel: "4 Fantásticos (828)",
      universe: "Tierra-828",
      lastSeen: "Los Cuatro Fantásticos: Primeros Pasos (2025)",
      role: "Impulso aéreo y ofensivo de la Primera Familia en territorio desconocido."
    },
    {
      name: "Ben Grimm (La Mole)",
      faction: "cuatro_fantasticos",
      factionLabel: "4 Fantásticos (828)",
      universe: "Tierra-828",
      lastSeen: "Los Cuatro Fantásticos: Primeros Pasos (2025)",
      role: "Fuerza bruta, lealtad y calidez humana frente al caos multiversal."
    },
    {
      name: "Franklin Richards",
      faction: "cuatro_fantasticos",
      factionLabel: "4 Fantásticos (828)",
      universe: "Tierra-828",
      lastSeen: "Post-créditos de 4 Fantásticos: Primeros Pasos (2025)",
      role: "Hijo de Reed y Sue con potencial cósmico descomunal; ya recibió la visita directa de Doctor Doom en su habitación."
    },

    // 4. X-Men y Hermandad (Tierra-10005)
    {
      name: "Charles Xavier (Profesor X)",
      faction: "xmen",
      factionLabel: "X-Men y Hermandad",
      universe: "Tierra-10005",
      lastSeen: "Universo clásico mutante / Mencionado en The Marvels (2023)",
      role: "Guía de los mutantes (Patrick Stewart) en un universo amenazado por la colisión con otras realidades."
    },
    {
      name: "Magneto (Erik Lehnsherr)",
      faction: "xmen",
      factionLabel: "X-Men y Hermandad",
      universe: "Tierra-10005",
      lastSeen: "Universo clásico mutante",
      role: "Fuerza magnética monumental (Ian McKellen) y figura clave entre la supervivencia mutante y el choque con el resto del multiverso."
    },
    {
      name: "Cíclope (Scott Summers)",
      faction: "xmen",
      factionLabel: "X-Men y Hermandad",
      universe: "Tierra-10005",
      lastSeen: "Universo clásico mutante · Tráiler de Doomsday",
      role: "Líder de campo de los X-Men (James Marsden); protagoniza el choque directo con Capitán América y lanza el grito de guerra mutante."
    },
    {
      name: "Bestia (Hank McCoy)",
      faction: "xmen",
      factionLabel: "X-Men y Hermandad",
      universe: "Tierra-10005",
      lastSeen: "The Marvels (2023) · Escena Post-Créditos",
      role: "Genio científico y médico de la Mansión X (Kelsey Grammer); fue quien atendió a Monica Rambeau tras cruzar la grieta dimensional."
    },
    {
      name: "Mística (Raven Darkhölme)",
      faction: "xmen",
      factionLabel: "X-Men y Hermandad",
      universe: "Tierra-10005",
      lastSeen: "Universo clásico mutante · Tráiler de Doomsday",
      role: "Experta en infiltración y combate cuerpo a cuerpo (Rebecca Romijn); protagoniza un intenso duelo frente a Yelena Belova."
    },
    {
      name: "Rondador Nocturno (Nightcrawler)",
      faction: "xmen",
      factionLabel: "X-Men y Hermandad",
      universe: "Tierra-10005",
      lastSeen: "Universo clásico mutante · Confirmado",
      role: "Mutante teletransportador (Alan Cumming) clave en las maniobras tácticas de rescate durante la incursión."
    },
    {
      name: "Gambito (Remy LeBeau)",
      faction: "xmen",
      factionLabel: "X-Men y Hermandad",
      universe: "Tierra-10005",
      lastSeen: "Deadpool & Wolverine (2024)",
      role: "Maestro de la energía cinética (Channing Tatum); cruza caminos y habilidades directamente con Shang-Chi."
    },
    {
      name: "Deadpool y Wolverine",
      faction: "xmen",
      factionLabel: "X-Men y Hermandad",
      universe: "Tierra-10005",
      lastSeen: "Deadpool & Wolverine (2024)",
      role: "Dúo de Tierra-10005 que sobrevivió al Destripador Temporal y al Vacío; piezas clave del cruce multiversal rumbo a Secret Wars."
    },

    // 5. Wakanda y Talokan
    {
      name: "Shuri (Pantera Negra)",
      faction: "wakanda_talokan",
      factionLabel: "Wakanda y Talokan",
      universe: "Tierra-616",
      lastSeen: "Pantera Negra: Wakanda por Siempre (2022)",
      role: "Soberana científica y protectora de Wakanda; lidera la respuesta tecnológica de vibranium ante la crisis multiversal."
    },
    {
      name: "M'Baku",
      faction: "wakanda_talokan",
      factionLabel: "Wakanda y Talokan",
      universe: "Tierra-616",
      lastSeen: "Pantera Negra: Wakanda por Siempre (2022)",
      role: "Líder de la tribu Jabari y pilar político y militar de Wakanda junto a Shuri en el frente de batalla."
    },
    {
      name: "Namor",
      faction: "wakanda_talokan",
      factionLabel: "Wakanda y Talokan",
      universe: "Tierra-616",
      lastSeen: "Pantera Negra: Wakanda por Siempre (2022)",
      role: "Soberano de Talokan (K'uk'ulkan); su fuerza sobrehumana y dominio marino resultan vitales cuando las incursiones golpean los océanos."
    },
    {
      name: "Namora",
      faction: "wakanda_talokan",
      factionLabel: "Wakanda y Talokan",
      universe: "Tierra-616",
      lastSeen: "Pantera Negra: Wakanda por Siempre (2022)",
      role: "Comandante guerrera de Talokan confirmada en el frente junto a Namor y Attuma."
    },

    // 6. AVT y Aliados Independientes
    {
      name: "Steve Rogers (Regreso / Nomad)",
      faction: "avt_aliados",
      factionLabel: "Aliado Independiente · Nomad",
      universe: "Rama Alterna / Tierra-616",
      lastSeen: "Endgame (2019) · Visto en tráiler de Doomsday",
      role: "No pertenece al equipo de Sam Wilson: regresa por cuenta propia desde su línea alterna junto a Peggy y su hijo cuando Los Cuatro Fantásticos lo buscan."
    },
    {
      name: "White Vision",
      faction: "avt_aliados",
      factionLabel: "Aliado Independiente",
      universe: "Tierra-616",
      lastSeen: "VisionQuest (2026)",
      role: "Opera fuera de los Vengadores oficiales tras VisionQuest; su búsqueda de identidad y memoria lo conecta directo con Wanda y la crisis de Doom."
    },
    {
      name: "Wong (Sanctum Sanctorum)",
      faction: "avt_aliados",
      factionLabel: "Aliado Místico",
      universe: "Tierra-616",
      lastSeen: "Spider-Man: Brand New Day (2026)",
      role: "Guardián del Sanctum Sanctorum junto a Doctor Strange; testigo directo del ataque místico de Doom al investigar las incursiones."
    },
    {
      name: "Loki (Dios de las Historias)",
      faction: "avt_aliados",
      factionLabel: "AVT y Aliados",
      universe: "Fin de los Tiempos",
      lastSeen: "Loki Temporada 2 (2023)",
      role: "Sostiene con vida las líneas temporales como Yggdrasil; su trono es el centro gravitacional de toda amenaza a la estructura del multiverso."
    },
    {
      name: "Sylvie (Variante de Loki)",
      faction: "avt_aliados",
      factionLabel: "AVT y Aliados",
      universe: "Multiverso / AVT",
      lastSeen: "Loki Temporada 2 (2023)",
      role: "La variante que liberó el libre albedrío al eliminar a Aquel que permanece; pieza clave en torno al árbol temporal."
    },
    {
      name: "Mobius y Ouroboros (AVT)",
      faction: "avt_aliados",
      factionLabel: "AVT y Aliados",
      universe: "AVT",
      lastSeen: "Loki Temporada 2 (2023)",
      role: "Operativos de la AVT encargados de rastrear anomalías temporales y contener desbordes multiversales."
    },
    {
      name: "Peggy Carter",
      faction: "avt_aliados",
      factionLabel: "AVT y Aliados",
      universe: "Rama Alterna",
      lastSeen: "Endgame (2019) · Tráiler de Doomsday",
      role: "Comparte la vida alterna con Steve Rogers y su hijo hasta que la llegada de Los Cuatro Fantásticos altera su realidad."
    },
    {
      name: "Love (Hija de Thor)",
      faction: "avt_aliados",
      factionLabel: "AVT y Aliados",
      universe: "Tierra-616",
      lastSeen: "Thor: Amor y Trueno (2022)",
      role: "Hija adoptiva de Thor nacida de Eternidad; la principal motivación de Thor para desatar todo el poder de la Odinforce."
    },
    {
      name: "Kate Bishop",
      faction: "avt_aliados",
      factionLabel: "Nueva Generación · Secret Wars",
      universe: "Tierra-616",
      lastSeen: "Hawkeye (2021) / The Marvels (2023)",
      role: "Arquera sucesora de Clint Barton; aparece observando el choque de dos mundos en el cielo de Nueva York rumbo a Secret Wars."
    },
    {
      name: "Cassie Lang",
      faction: "avt_aliados",
      factionLabel: "Nueva Generación · Secret Wars",
      universe: "Tierra-616",
      lastSeen: "Ant-Man y la Avispa: Quantumania (2023)",
      role: "Hija de Scott Lang con traje cuántico; en los avances aparece cautiva, siendo el detonante personal de Ant-Man."
    },

    // 7. Fuerza de Doom (Confirmados + Sometidos / Capturados)
    {
      name: "Victor von Doom (Doctor Doom)",
      faction: "doom",
      factionLabel: "Fuerza de Doom · Confirmado",
      universe: "Tierra-828",
      lastSeen: "Post-créditos de 4 Fantásticos: Primeros Pasos (2025)",
      role: "Gobernante de Latveria en Tierra-828, genio científico y hechicero. Ejecuta un plan quirúrgico para neutralizar a quienes pueden frenar las incursiones."
    },
    {
      name: "Brujas Latverianas, Centinelas y Doombots",
      faction: "doom",
      factionLabel: "Fuerza de Doom · Confirmado",
      universe: "Tierra-828 / Multiverso",
      lastSeen: "Avances de Doomsday (2026)",
      role: "El ejército tecnológico y místico de Doom: Doombots, hechiceras encapuchadas y Centinelas gigantes desplegados contra héroes y mutantes."
    },
    {
      name: "Wanda Maximoff (Bruja Escarlata)",
      faction: "doom",
      factionLabel: "Sometida / Órbita de Doom",
      universe: "Tierra-616",
      lastSeen: "VisionQuest (2026)",
      role: "Señalada como la figura de túnica roja junto a Doom; su magia del caos sería clave para moldear la realidad tras el colapso multiversal."
    },
    {
      name: "Doctor Strange",
      faction: "doom",
      factionLabel: "Sometido / Capturado por Doom",
      universe: "Tierra-616",
      lastSeen: "Spider-Man: Brand New Day (2026)",
      role: "Interceptado por un ataque místico verde de Doom junto a Wong cuando intentaba frenar la colisión de universos."
    },
    {
      name: "Capitana Marvel (Carol Danvers)",
      faction: "doom",
      factionLabel: "Sometida / Capturada por Doom",
      universe: "Tierra-616",
      lastSeen: "The Marvels (2023) / Escena extendida 2026",
      role: "Neutralizada de forma preventiva por Doom para impedir que su energía cósmica interfiera en el choque entre realidades."
    },
    {
      name: "Hulk (Bruce Banner)",
      faction: "doom",
      factionLabel: "Sometido / Controlado por Doom",
      universe: "Tierra-616",
      lastSeen: "Spider-Man: Brand New Day / Avances (2026)",
      role: "Tras los eventos de 2026, Doom manipula o neutraliza el poder gamma de Banner para eliminarlo como obstáculo."
    },
    {
      name: "Clea",
      faction: "doom",
      factionLabel: "Misterio · Dimensión Oscura",
      universe: "Dimensión Oscura",
      lastSeen: "Multiverse of Madness (2022)",
      role: "Los rumores la vinculan con el círculo místico de Doom o con el pacto de Doctor Strange en la Dimensión Oscura para frenar las incursiones."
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
      name: "Monica Rambeau",
      status: "Atrapada en Tierra-10005",
      note: "Quedó en la Mansión X tras The Marvels mientras Carol intentaba rescatarla; es el puente humano entre Tierra-616 y los X-Men."
    },
    {
      name: "Nick Fury",
      status: "Confirmado para Secret Wars (2027)",
      note: "Samuel L. Jackson confirmó que queda fuera de Avengers: Doomsday, reservando su regreso estratégico para la batalla total de Secret Wars."
    },
    {
      name: "Tormenta (Ororo Munroe)",
      status: "Gran incógnita mutante",
      note: "Halle Berry figura entre las mayores incógnitas del bando X-Men; su aparición junto a Xavier y Magneto podría ser una sorpresa clave o reserva para Secret Wars."
    },
    {
      name: "Jean Grey (Fénix)",
      status: "Gran incógnita mutante",
      note: "No figura en la alineación clásica de X-Men anunciada para Doomsday, lo que la convierte en una carta guardada de altísimo poder para Secret Wars."
    },
    {
      name: "Clint Barton (Hawkeye)",
      status: "Fuera del anuncio inicial",
      note: "Confirmó su ausencia en la primera oleada de Doomsday, apuntando directo a reunirse con Kate Bishop en Secret Wars."
    },
    {
      name: "Ms. Marvel (Kamala Khan)",
      status: "Nueva generación · Secret Wars",
      note: "Sus brazaletes cuánticos resonaron con los Diez Anillos de Shang-Chi; pieza central de los jóvenes héroes rumbo a Secret Wars."
    },
    {
      name: "America Chavez",
      status: "Portales multiversales · Secret Wars",
      note: "Su capacidad única para abrir portales entre universos la convierte en un objetivo estratégico vital para Secret Wars."
    },
    {
      name: "Happy Hogan",
      status: "Ausente de alto impacto emocional",
      note: "Tras perder a Tony Stark en Endgame, su reacción ante el rostro de Victor von Doom (Robert Downey Jr.) sería uno de los momentos más duros en Tierra-616."
    },
    {
      name: "Daredevil y Moon Knight",
      status: "Defensores urbanos en reserva",
      note: "Ausentes de la primera oleada oficial, con posibilidades de defender Tierra-616 del ataque de los Doombots o sumarse en Secret Wars."
    },
    {
      name: "Guardianes de la Galaxia",
      status: "Frente cósmico en reserva",
      note: "Con un conflicto que escala a lo multiversal y a la Odinforce, todos miran si habrá cameos o regreso completo en Secret Wars."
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
      term: "Tierra-10005",
      category: "Realidades",
      def: "Realidad clásica de los X-Men, Deadpool y Wolverine que entra en curso de colisión con Tierra-616 y Tierra-828."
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
      id: "q01",
      q: "¿Qué era realmente el Telar del Tiempo en la Temporada 2 de Loki?",
      options: [
        "Una batería infinita creada por la AVT",
        "Un mecanismo de seguridad diseñado para destruir las ramas y dejar solo una línea temporal",
        "Un portal directo hacia el reino de Latveria"
      ],
      answer: 1,
      explain: "El Telar no estaba hecho para sostener ramas infinitas, sino para destruirlas si se desbordaban, dejando viva solo la Sagrada Línea."
    },
    {
      id: "q02",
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
      id: "q03",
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
      id: "q04",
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
      id: "q05",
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
      id: "q06",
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
      id: "q07",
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
      id: "q08",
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
      id: "q09",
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
      id: "q10",
      q: "¿Dónde está programada la función de Andrés y Marty para ver Avengers: Doomsday?",
      options: [
        "Miércoles 16 de diciembre en Casablanca",
        "Sábado 19 de diciembre a las 13:40 hrs en Cinépolis Plaza Egaña (Sala 4, D-7 y D-8)",
        "Domingo 20 de diciembre en el Costanera Center"
      ],
      answer: 1,
      explain: "¡La misión oficial es el sábado 19 de diciembre a las 13:40 hrs en Cinépolis Plaza Egaña, Sala 4, asientos D-7 y D-8!"
    },
    {
      id: "q11",
      q: "¿Quién atiende a Monica Rambeau en la enfermería de la Mansión X en The Marvels?",
      options: [
        "Bestia (Hank McCoy)",
        "Cíclope (Scott Summers)",
        "Ouroboros (O.B.)"
      ],
      answer: 0,
      explain: "Bestia (interpretado por Kelsey Grammer) examina a Monica y menciona al Profesor Charles Xavier."
    },
    {
      id: "q12",
      q: "¿Cómo se llama la bestia de nube temporal que custodia El Vacío al final del tiempo?",
      options: [
        "Alioth",
        "Galactus",
        "Eternidad"
      ],
      answer: 0,
      explain: "Alioth devora toda materia y energía podada por la AVT hasta que Loki y Sylvie logran encantarlo."
    },
    {
      id: "q13",
      q: "¿Qué relación tenían Reed Richards y Victor von Doom en Tierra-828?",
      options: [
        "Fueron compañeros universitarios",
        "Eran hermanos adoptivos en Asgard",
        "Trabajaron juntos como agentes de la AVT"
      ],
      answer: 0,
      explain: "Al igual que en los cómics, Reed y Victor estudiaron juntos antes de seguir caminos opuestos."
    },
    {
      id: "q14",
      q: "¿Qué advertencia recibe Sam Wilson en la escena post-créditos de Capitán América: Un Nuevo Mundo?",
      options: [
        "Samuel Sterns (El Líder) le advierte sobre una inminente colisión con otros mundos",
        "Nick Fury le ordena disolver los Vengadores",
        "Namor declara la guerra a Nueva York"
      ],
      answer: 0,
      explain: "Desde La Balsa, Sterns calcula que pronto tendrán que defender su mundo de otros universos."
    },
    {
      id: "q15",
      q: "¿Qué es un 'Ser Ancla' según Deadpool & Wolverine?",
      options: [
        "Un personaje cuya muerte provoca la lenta desintegración de su universo",
        "El primer Vengador de cada línea temporal",
        "Un dispositivo de viaje cuántico creado por Tony Stark"
      ],
      answer: 0,
      explain: "Cada universo tiene un Ser Ancla que estabiliza su existencia; en Tierra-10005 era el Logan original."
    },
    {
      id: "q16",
      q: "¿Quién asesina a Aquel que permanece al final de la Temporada 1 de Loki?",
      options: [
        "Sylvie",
        "Loki L1130",
        "Ravonna Renslayer"
      ],
      answer: 0,
      explain: "Sylvie lo apuñala para devolver el libre albedrío, desatando la ramificación infinita del multiverso."
    },
    {
      id: "q17",
      q: "¿Cuál es la mitad oscura de Bob Reynolds (Sentry) que los Nuevos Vengadores debieron contener?",
      options: [
        "El Vacío (The Void)",
        "Ultrón",
        "El Duende Verde"
      ],
      answer: 0,
      explain: "Bob alberga tanto el poder solar de Sentry como la sombra destructiva conocida como El Vacío."
    },
    {
      id: "q18",
      q: "¿Qué héroe del UCM tiene unos brazaletes que emitieron una señal conectada con los Diez Anillos de Shang-Chi?",
      options: [
        "Ms. Marvel (Kamala Khan)",
        "Kate Bishop",
        "America Chavez"
      ],
      answer: 0,
      explain: "Los brazaletes cuánticos de Kamala Khan están vinculados a la misma baliza misteriosa de los Diez Anillos."
    },
    {
      id: "q19",
      q: "¿Con quién se enfrenta Gambito (Channing Tatum) en los avances de Avengers: Doomsday?",
      options: [
        "Con Shang-Chi",
        "Con Bucky Barnes",
        "Con Johnny Storm"
      ],
      answer: 0,
      explain: "Uno de los duelos destacados del choque inicial muestra a Gambito enfrentando a Shang-Chi."
    },
    {
      id: "q20",
      q: "¿Qué villano cósmico atacó Tierra-828 en Los Cuatro Fantásticos: Primeros Pasos buscando a Franklin Richards?",
      options: [
        "Galactus (junto a Silver Surfer / Shalla-Bal)",
        "Thanos",
        "Kang el Conquistador"
      ],
      answer: 0,
      explain: "Galactus y su heraldo Shalla-Bal amenazaron Tierra-828 antes de ser detenidos por la Primera Familia."
    },
    {
      id: "q21",
      q: "¿Qué hace Wanda Maximoff al final de Doctor Strange en el Multiverso de la Locura?",
      options: [
        "Derrumba el Monte Wundagore sobre sí misma para destruir el Darkhold en todas las realidades",
        "Se convierte en la nueva Hechicera Suprema de Kamar-Taj",
        "Viaja a Tierra-828 para gobernar Latveria"
      ],
      answer: 0,
      explain: "Wanda destruye todos los ejemplares del Darkhold en el multiverso antes de su misterioso regreso."
    },
    {
      id: "q22",
      q: "¿Cómo se llama la hija adoptiva de Thor a quien protege con todo su poder?",
      options: [
        "Love",
        "Hela",
        "Sif"
      ],
      answer: 0,
      explain: "Thor adoptó a Love al final de Thor: Amor y Trueno."
    },
    {
      id: "q23",
      q: "¿Cuál es el poder único de America Chavez dentro del multiverso?",
      options: [
        "Abrir portales con forma de estrella hacia otros universos",
        "Controlar el metal vibranium con la mente",
        "Viajar al pasado sin crear ramas temporales"
      ],
      answer: 0,
      explain: "America Chavez no tiene variantes y puede abrir portales físicos entre distintas realidades."
    },
    {
      id: "q24",
      q: "¿Qué actor interpreta a Bestia (Hank McCoy) en la escena post-créditos de The Marvels y en Doomsday?",
      options: [
        "Kelsey Grammer",
        "Nicholas Hoult",
        "Patrick Stewart"
      ],
      answer: 0,
      explain: "Kelsey Grammer retomó su icónico papel de Bestia de la trilogía original de X-Men."
    },
    {
      id: "q25",
      q: "¿Qué grito clásico lanza Cíclope cuando los héroes unen fuerzas frente a los Centinelas y Doom?",
      options: [
        "\"¡A mí, mis X-Men!\"",
        "\"¡Vengadores, unidos!\"",
        "\"¡Por Asgard y Midgard!\""
      ],
      answer: 0,
      explain: "Scott Summers lidera la carga mutante con el clásico grito de los cómics y la serie animada."
    },
    {
      id: "q26",
      q: "¿Cuáles son las tres Tierras que entran en curso de colisión según la sinopsis oficial de Doomsday?",
      options: [
        "Tierra-616, Tierra-828 y Tierra-10005",
        "Tierra-616, Tierra-838 y Tierra-199999",
        "Tierra-1, Tierra-2 y Tierra-Prime"
      ],
      answer: 0,
      explain: "El triángulo de colisión enfrenta a Tierra-616 (Vengadores), Tierra-828 (4 Fantásticos) y Tierra-10005 (X-Men)."
    },
    {
      id: "q27",
      q: "Según confirmó Kevin Feige, ¿quién es realmente el personaje que interpreta Robert Downey Jr.?",
      options: [
        "Victor von Doom, gobernante de Latveria en Tierra-828 (no una variante de Tony Stark)",
        "Una inteligencia artificial creada por Ultrón",
        "Un clon de Tony Stark fabricado por la AVT"
      ],
      answer: 0,
      explain: "Es auténticamente Victor von Doom, aunque su parecido físico con Tony Stark golpea emocionalmente a los héroes."
    },
    {
      id: "q28",
      q: "¿Qué pérdida personal marca la psicología de Victor von Doom según los hermanos Russo?",
      options: [
        "La pérdida de su propio hijo",
        "La destrucción de Asgard",
        "El exilio en el Reino Cuántico"
      ],
      answer: 0,
      explain: "Haber perdido a su hijo explica su fijación con Franklin Richards y los hijos de los Vengadores."
    },
    {
      id: "q29",
      q: "¿Quién acompañaba a Doctor Strange cuando fueron interceptados por el ataque verde de Doom?",
      options: [
        "Wong",
        "Ned Leeds",
        "Mordo"
      ],
      answer: 0,
      explain: "Wong estaba investigando las anomalías multiversales junto a Strange en el Sanctum Sanctorum."
    },
    {
      id: "q30",
      q: "¿Quién fue el antagonista principal en Capitán América: Un Nuevo Mundo (2025) antes de ser encerrado en La Balsa?",
      options: [
        "Thaddeus 'Thunderbolt' Ross convertido en Red Hulk",
        "El Barón Zemo",
        "Taskmaster"
      ],
      answer: 0,
      explain: "Sam Wilson logró contener a Red Hulk, dejando al gobierno sin control sobre los Vengadores."
    },
    {
      id: "q31",
      q: "¿Cómo se llama el reino submarino gobernado por Namor y defendido por Namora y Attuma?",
      options: [
        "Talokan",
        "Atlantis",
        "Kamar-Taj"
      ],
      answer: 0,
      explain: "Talokan es la civilización submarina impulsada por vibranium que mantiene una tregua con Wakanda."
    },
    {
      id: "q32",
      q: "¿Qué película de diciembre de 2027 continúa directamente los eventos de Avengers: Doomsday?",
      options: [
        "Avengers: Secret Wars",
        "Avengers: La Dinastía de Kang",
        "Avengers: Eternidad"
      ],
      answer: 0,
      explain: "Doomsday es la primera mitad del cierre de la Saga del Multiverso, que culmina en Avengers: Secret Wars."
    },
    {
      id: "q33",
      q: "¿Quién funciona como el eje emocional de los Nuevos Vengadores tras los sucesos de Thunderbolts*?",
      options: [
        "Yelena Belova",
        "John Walker",
        "El Líder"
      ],
      answer: 0,
      explain: "Kevin Feige destacó a Yelena como el corazón táctico y humano del nuevo equipo."
    },
    {
      id: "q34",
      q: "¿Con quién combate Mística (Rebecca Romijn) en los avances de Avengers: Doomsday?",
      options: [
        "Con Yelena Belova",
        "Con Sue Storm",
        "Con Shuri"
      ],
      answer: 0,
      explain: "Los avances muestran un duelo mano a mano entre Mística y Yelena Belova."
    },
    {
      id: "q35",
      q: "¿Quién entregó los Diez Anillos a Shang-Chi antes de morir frente al Morador en la Oscuridad?",
      options: [
        "Su padre, Xu Wenwu (El Mandarín)",
        "El Anciano de Kamar-Taj",
        "Katy Chen"
      ],
      answer: 0,
      explain: "Wenwu cedió los anillos a su hijo en Ta Lo para salvarlo antes de caer."
    }
  ]
};