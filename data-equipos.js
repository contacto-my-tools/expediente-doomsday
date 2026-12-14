/* =========================================================
   EXPEDIENTE DOOMSDAY · AVT — EQUIPOS, GUARDIANES, IAs, GLOSARIO Y TRIVIA (60 PREGUNTAS)
   Archivo 5 de 5: Incluye Ironheart, X-23, Silver Surfer, Valentina + 60 preguntas (q01-q60)
   ========================================================= */

window.DATA_EQUIPOS = {
  factions: [
    { id: "todos", label: "Todos los bloques" },
    { id: "vengadores", label: "Los Vengadores" },
    { id: "nuevos_vengadores", label: "Nuevos Vengadores*" },
    { id: "cuatro_fantasticos", label: "4 Fantásticos (828)" },
    { id: "xmen", label: "X-Men y Mutantes" },
    { id: "wakanda_talokan", label: "Wakanda y Talokan" },
    { id: "avt_aliados", label: "AVT y Aliados" },
    { id: "guardianes_cosmos", label: "Guardianes y Cosmos" },
    { id: "ias_sistemas", label: "IAs y Sistemas" },
    { id: "doom", label: "Fuerza de Doom" }
  ],

  characters: [
    // ==================== 1. LOS VENGADORES (TIERRA-616) ====================
    {
      name: "Sam Wilson (Capitán América)",
      imgFile: "sam-wilson.jpg",
      faction: "vengadores",
      factionLabel: "Los Vengadores · Confirmado",
      universe: "Tierra-616",
      lastSeen: "Capitán América: Un Nuevo Mundo (2025)",
      role: "Lidera la reconstrucción oficial de los Vengadores tras contener a Red Hulk; disputa el nombre con los Nuevos Vengadores y choca inicialmente con Cíclope."
    },
    {
      name: "Thor",
      imgFile: "thor.jpg",
      faction: "vengadores",
      factionLabel: "Los Vengadores · Confirmado",
      universe: "Tierra-616",
      lastSeen: "Thor: Amor y Trueno (2022)",
      role: "Despierta los rayos dorados de la Odinforce para proteger a su hija Love y lidera el frente cósmico pese al impacto de ver el rostro de Doom."
    },
    {
      name: "Joaquín Torres (Falcon)",
      imgFile: "joaquin-torres.jpg",
      faction: "vengadores",
      factionLabel: "Los Vengadores · Confirmado",
      universe: "Tierra-616",
      lastSeen: "Capitán América: Un Nuevo Mundo (2025)",
      role: "Compañero táctico de Sam Wilson en el ala aérea de los Vengadores durante las incursiones."
    },
    {
      name: "Scott Lang (Ant-Man)",
      imgFile: "scott-lang.jpg",
      faction: "vengadores",
      factionLabel: "Los Vengadores · Confirmado",
      universe: "Tierra-616",
      lastSeen: "Ant-Man y la Avispa: Quantumania (2023)",
      role: "Veterano del Reino Cuántico; su lucha en Doomsday está marcada por el rescate de su hija Cassie Lang."
    },
    {
      name: "Shang-Chi",
      imgFile: "shang-chi.jpg",
      faction: "vengadores",
      factionLabel: "Los Vengadores · Confirmado",
      universe: "Tierra-616",
      lastSeen: "Shang-Chi y la Leyenda de los Diez Anillos (2021)",
      role: "Porta los Diez Anillos heredados de Wenwu —cuya baliza cósmica conecta con el multiverso— y protagoniza un duelo directo frente a Gambito."
    },
    {
      name: "James «Rhodey» Rhodes (War Machine)",
      imgFile: "war-machine.jpg",
      faction: "vengadores",
      factionLabel: "Legado Vengador · No confirmado",
      universe: "Tierra-616",
      lastSeen: "Invasión Secreta (2023)",
      role: "Mejor amigo de Tony Stark; aunque no figura en el primer reparto de Doomsday, su reacción ante el rostro de Victor von Doom es clave rumbo a Secret Wars."
    },

    // ==================== 2. NUEVOS VENGADORES (THUNDERBOLTS*) ====================
    {
      name: "Yelena Belova",
      imgFile: "yelena-belova.jpg",
      faction: "nuevos_vengadores",
      factionLabel: "Nuevos Vengadores* · Confirmada",
      universe: "Tierra-616",
      lastSeen: "Thunderbolts* (2025)",
      role: "Eje emocional y táctico del equipo tras contener al Vacío; defiende la legitimidad del grupo frente a Sam Wilson y combate cuerpo a cuerpo con Mística."
    },
    {
      name: "Bucky Barnes",
      imgFile: "bucky-barnes.jpg",
      faction: "nuevos_vengadores",
      factionLabel: "Nuevos Vengadores* · Confirmado",
      universe: "Tierra-616",
      lastSeen: "Thunderbolts* (2025)",
      role: "Puente entre los Vengadores originales y el nuevo escuadrón; protagoniza un emotivo reencuentro con Steve Rogers."
    },
    {
      name: "John Walker (U.S. Agent)",
      imgFile: "john-walker.jpg",
      faction: "nuevos_vengadores",
      factionLabel: "Nuevos Vengadores* · Confirmado",
      universe: "Tierra-616",
      lastSeen: "Thunderbolts* (2025)",
      role: "Soldado de choque en la primera línea de los Nuevos Vengadores durante la crisis multiversal."
    },
    {
      name: "Guardián Rojo (Alexei)",
      imgFile: "guardian-rojo.jpg",
      faction: "nuevos_vengadores",
      factionLabel: "Nuevos Vengadores* · Confirmado",
      universe: "Tierra-616",
      lastSeen: "Thunderbolts* (2025)",
      role: "Aporta fuerza bruta y respaldo incondicional a Yelena Belova en el frente de batalla."
    },
    {
      name: "Ghost (Ava Starr)",
      imgFile: "ghost.jpg",
      faction: "nuevos_vengadores",
      factionLabel: "Nuevos Vengadores* · Confirmada",
      universe: "Tierra-616",
      lastSeen: "Thunderbolts* (2025)",
      role: "Especialista en intangibilidad e infiltración contra instalaciones y Doombots."
    },
    {
      name: "Bob Reynolds (Sentry)",
      imgFile: "bob-reynolds.jpg",
      faction: "nuevos_vengadores",
      factionLabel: "Nuevos Vengadores* · Confirmado",
      universe: "Tierra-616",
      lastSeen: "Thunderbolts* (2025)",
      role: "Posee el poder solar de un millón de soles, pero lucha por mantener encerrado al Vacío para que Doom no lo manipule."
    },
    {
      name: "Valentina Allegra de Fontaine",
      imgFile: "valentina.jpg",
      faction: "nuevos_vengadores",
      factionLabel: "Nuevos Vengadores* · Directora CIA",
      universe: "Tierra-616",
      lastSeen: "Thunderbolts* (2025)",
      role: "Manipuló al escuadrón durante el proyecto Sentry y los presentó públicamente como los 'Nuevos Vengadores', provocando la fractura con Sam Wilson."
    },

    // ==================== 3. LOS CUATRO FANTÁSTICOS (TIERRA-828) ====================
    {
      name: "Reed Richards (Sr. Fantástico)",
      imgFile: "reed-richards.jpg",
      faction: "cuatro_fantasticos",
      factionLabel: "4 Fantásticos · Confirmado",
      universe: "Tierra-828",
      lastSeen: "Los Cuatro Fantásticos: Primeros Pasos (2025)",
      role: "Mente científica de Tierra-828 y antiguo compañero universitario de Victor von Doom; lidera el cruce hacia Tierra-616 para frenar las incursiones."
    },
    {
      name: "Sue Storm (Mujer Invisible)",
      imgFile: "sue-storm.jpg",
      faction: "cuatro_fantasticos",
      factionLabel: "4 Fantásticos · Confirmada",
      universe: "Tierra-828",
      lastSeen: "Los Cuatro Fantásticos: Primeros Pasos (2025)",
      role: "Escudo protector de la Primera Familia; despliega campos de fuerza colosales para defender a su hijo Franklin de Doom."
    },
    {
      name: "Johnny Storm (Antorcha Humana)",
      imgFile: "johnny-storm.jpg",
      faction: "cuatro_fantasticos",
      factionLabel: "4 Fantásticos · Confirmado",
      universe: "Tierra-828",
      lastSeen: "Los Cuatro Fantásticos: Primeros Pasos (2025)",
      role: "Vanguardia aérea de Los Cuatro Fantásticos en el enfrentamiento contra las fuerzas de Latveria."
    },
    {
      name: "Ben Grimm (La Mole)",
      imgFile: "ben-grimm.jpg",
      faction: "cuatro_fantasticos",
      factionLabel: "4 Fantásticos · Confirmado",
      universe: "Tierra-828",
      lastSeen: "Los Cuatro Fantásticos: Primeros Pasos (2025)",
      role: "Fuerza física inquebrantable de la Primera Familia en Tierra-616 y Tierra-828."
    },
    {
      name: "Franklin Richards",
      imgFile: "franklin-richards.jpg",
      faction: "cuatro_fantasticos",
      factionLabel: "4 Fantásticos · Confirmado",
      universe: "Tierra-828",
      lastSeen: "Post-créditos de 4 Fantásticos: Primeros Pasos (2025)",
      role: "Hijo de Reed y Sue con poder cósmico capaz de crear universos; objetivo central de Victor von Doom (participación involuntaria crítica)."
    },
    {
      name: "H.E.R.B.I.E.",
      imgFile: "herbie.jpg",
      faction: "cuatro_fantasticos",
      factionLabel: "4 Fantásticos · Confirmado",
      universe: "Tierra-828",
      lastSeen: "Los Cuatro Fantásticos: Primeros Pasos (2025)",
      role: "Asistente robótico del Edificio Baxter y protector doméstico de Franklin Richards en Tierra-828; apoya las operaciones de la Primera Familia."
    },
    {
      name: "Silver Surfer (Shalla-Bal)",
      imgFile: "silver-surfer.jpg",
      faction: "cuatro_fantasticos",
      factionLabel: "Cosmos 828 · Puente temático",
      universe: "Tierra-828",
      lastSeen: "Los Cuatro Fantásticos: Primeros Pasos (2025)",
      role: "Heraldo de Galactus que anunció su llegada a Tierra-828; su invasión obligó a revelar el poder cósmico de Franklin Richards ante Victor von Doom."
    },

    // ==================== 4. X-MEN Y MUTANTES (TIERRA-10005) ====================
    {
      name: "Charles Xavier (Profesor X)",
      imgFile: "charles-xavier.jpg",
      faction: "xmen",
      factionLabel: "X-Men · Confirmado",
      universe: "Tierra-10005",
      lastSeen: "Universo clásico mutante / Mencionado en The Marvels (2023)",
      role: "Guía telépata de los mutantes (Patrick Stewart) cuando Tierra-10005 entra en curso de colisión con Tierra-616."
    },
    {
      name: "Magneto (Erik Lehnsherr)",
      imgFile: "magneto.jpg",
      faction: "xmen",
      factionLabel: "X-Men / Hermandad · Confirmado",
      universe: "Tierra-10005",
      lastSeen: "Universo clásico mutante",
      role: "Amo del magnetismo (Ian McKellen); une fuerzas con Xavier para defender la supervivencia de los mutantes."
    },
    {
      name: "Cíclope (Scott Summers)",
      imgFile: "ciclope.jpg",
      faction: "xmen",
      factionLabel: "X-Men · Confirmado",
      universe: "Tierra-10005",
      lastSeen: "Avances de Avengers: Doomsday (2026)",
      role: "Líder de campo de los X-Men (James Marsden); choca con Capitán América y encabeza la carga mutante contra los Centinelas."
    },
    {
      name: "Bestia (Hank McCoy)",
      imgFile: "bestia.jpg",
      faction: "xmen",
      factionLabel: "X-Men · Confirmado",
      universe: "Tierra-10005",
      lastSeen: "The Marvels (2023) · Post-Créditos",
      role: "Genio científico de la Mansión X (Kelsey Grammer); analizó la grieta dimensional por la que cruzó Monica Rambeau."
    },
    {
      name: "Mística (Raven Darkhölme)",
      imgFile: "mistica.jpg",
      faction: "xmen",
      factionLabel: "X-Men / Hermandad · Confirmada",
      universe: "Tierra-10005",
      lastSeen: "Avances de Avengers: Doomsday (2026)",
      role: "Especialista en infiltración y combate (Rebecca Romijn); protagoniza un intenso duelo frente a Yelena Belova."
    },
    {
      name: "Rondador Nocturno (Nightcrawler)",
      imgFile: "rondador-nocturno.jpg",
      faction: "xmen",
      factionLabel: "X-Men · Confirmado",
      universe: "Tierra-10005",
      lastSeen: "Universo clásico mutante · Confirmado",
      role: "Mutante teletransportador (Alan Cumming) fundamental en rescates tácticos durante el colapso dimensional."
    },
    {
      name: "Gambito (Remy LeBeau)",
      imgFile: "gambito.jpg",
      faction: "xmen",
      factionLabel: "X-Men · Confirmado",
      universe: "Tierra-10005",
      lastSeen: "Deadpool & Wolverine (2024)",
      role: "Maestro de la energía cinética (Channing Tatum); se enfrenta directamente con Shang-Chi antes de la tregua."
    },
    {
      name: "Deadpool (Wade Wilson)",
      imgFile: "deadpool.jpg",
      faction: "xmen",
      factionLabel: "X-Men · Rumor fuerte / Secret Wars",
      universe: "Tierra-10005",
      lastSeen: "Deadpool & Wolverine (2024)",
      role: "Mercenario de Tierra-10005 que sobrevivió al Destripador Temporal y al Vacío; conoce las reglas de la AVT y es pieza clave rumbo a Secret Wars."
    },
    {
      name: "Wolverine (Logan)",
      imgFile: "wolverine.jpg",
      faction: "xmen",
      factionLabel: "X-Men · Rumor fuerte / Secret Wars",
      universe: "Tierra-10005",
      lastSeen: "Deadpool & Wolverine (2024)",
      role: "Variante veterana que estabilizó Tierra-10005 junto a Deadpool; las pistas promocionales lo sitúan como refuerzo clave en Doomsday y Secret Wars."
    },
    {
      name: "X-23 (Laura)",
      imgFile: "x-23.jpg",
      faction: "xmen",
      factionLabel: "X-Men · Rumor / Secret Wars",
      universe: "Tierra-10005",
      lastSeen: "Deadpool & Wolverine (2024)",
      role: "Rescatada de El Vacío y acogida en Tierra-10005 junto a Logan y Deadpool; forma parte de la nueva generación mutante rumbo a Secret Wars."
    },

    // ==================== 5. WAKANDA Y TALOKAN ====================
    {
      name: "Shuri (Pantera Negra)",
      imgFile: "shuri.jpg",
      faction: "wakanda_talokan",
      factionLabel: "Wakanda · Confirmada",
      universe: "Tierra-616",
      lastSeen: "Pantera Negra: Wakanda por Siempre (2022)",
      role: "Soberana científica y protectora de Wakanda; lidera la defensa con vibranium ante la crisis multiversal."
    },
    {
      name: "M'Baku",
      imgFile: "m-baku.jpg",
      faction: "wakanda_talokan",
      factionLabel: "Wakanda · Confirmado",
      universe: "Tierra-616",
      lastSeen: "Pantera Negra: Wakanda por Siempre (2022)",
      role: "Líder de la tribu Jabari y comandante militar de Wakanda junto a Shuri."
    },
    {
      name: "Okoye",
      imgFile: "okoye.jpg",
      faction: "wakanda_talokan",
      factionLabel: "Wakanda · No confirmada",
      universe: "Tierra-616",
      lastSeen: "Pantera Negra: Wakanda por Siempre (2022)",
      role: "General de las Dora Milaje y portadora de la armadura Ángel de Medianoche; respalda la alianza defensiva entre Wakanda y Talokan."
    },
    {
      name: "Namor",
      imgFile: "namor.jpg",
      faction: "wakanda_talokan",
      factionLabel: "Talokan · Confirmado",
      universe: "Tierra-616",
      lastSeen: "Pantera Negra: Wakanda por Siempre (2022)",
      role: "Soberano de Talokan (K'uk'ulkan); defiende los océanos de Tierra-616 cuando las incursiones alteran las mareas."
    },
    {
      name: "Namora",
      imgFile: "namora.jpg",
      faction: "wakanda_talokan",
      factionLabel: "Talokan · Confirmada",
      universe: "Tierra-616",
      lastSeen: "Pantera Negra: Wakanda por Siempre (2022)",
      role: "Comandante guerrera de Talokan confirmada en el frente junto a Namor."
    },

    // ==================== 6. AVT, MAGIA Y ALIADOS ====================
    {
      name: "Steve Rogers (Regreso / Nomad)",
      imgFile: "steve-rogers.jpg",
      faction: "avt_aliados",
      factionLabel: "Aliado · Confirmado",
      universe: "Rama Alterna / Tierra-616",
      lastSeen: "Avances de Avengers: Doomsday (2026)",
      role: "Regresa desde su línea temporal alterna junto a Peggy Carter cuando Los Cuatro Fantásticos acuden a él por el impacto de su 'vida robada'."
    },
    {
      name: "White Vision",
      imgFile: "white-vision.jpg",
      faction: "avt_aliados",
      factionLabel: "Aliado · Confirmado",
      universe: "Tierra-616",
      lastSeen: "VisionQuest (2026)",
      role: "Opera de forma independiente tras recuperar los recuerdos de Visión; su arco conecta directamente con Wanda y Billy Maximoff."
    },
    {
      name: "Wong (Sanctum Sanctorum)",
      imgFile: "wong.jpg",
      faction: "avt_aliados",
      factionLabel: "Aliado Místico · Confirmado",
      universe: "Tierra-616",
      lastSeen: "Spider-Man: Brand New Day (2026)",
      role: "Guardián del Sanctum Sanctorum; estaba junto a Doctor Strange investigando las incursiones cuando Doom atacó."
    },
    {
      name: "Loki (Dios de las Historias)",
      imgFile: "loki.jpg",
      faction: "avt_aliados",
      factionLabel: "AVT / Yggdrasil · Confirmado",
      universe: "Fin de los Tiempos",
      lastSeen: "Loki Temporada 2 (2023)",
      role: "Sostiene con vida todas las ramas temporales como Yggdrasil; su trono es el objetivo final de quien quiera reescribir el multiverso."
    },
    {
      name: "Sylvie (Variante de Loki)",
      imgFile: "sylvie.jpg",
      faction: "avt_aliados",
      factionLabel: "AVT / Multiverso · Rumor",
      universe: "Multiverso",
      lastSeen: "Loki Temporada 2 (2023)",
      role: "Al eliminar a Aquel que permanece desató el libre albedrío y la ramificación multiversal; pieza clave para auxiliar a Loki."
    },
    {
      name: "Mobius M. Mobius",
      imgFile: "mobius.jpg",
      faction: "avt_aliados",
      factionLabel: "AVT · Rumor / Aliado clave",
      universe: "AVT / Tierra-616",
      lastSeen: "Loki Temporada 2 (2023)",
      role: "Agente veterano de la AVT que ayudó a Loki a salvar las líneas temporales y monitoreó variantes de Kang antes del ascenso de Doom."
    },
    {
      name: "Ouroboros (O.B.)",
      imgFile: "ouroboros.jpg",
      faction: "avt_aliados",
      factionLabel: "AVT · Rumor / Soporte técnico",
      universe: "AVT",
      lastSeen: "Loki Temporada 2 (2023)",
      role: "Ingeniero jefe de la AVT que diseñó los sistemas de navegación temporal y reinició a Miss Minutes; clave para cruzar entre Tierras."
    },
    {
      name: "Riri Williams (Ironheart)",
      imgFile: "ironheart.jpg",
      faction: "avt_aliados",
      factionLabel: "Puente Ciencia/Magia · Secret Wars",
      universe: "Tierra-616",
      lastSeen: "Ironheart (2025)",
      role: "Genio tecnológica heredera del ingenio de Stark que enfrentó las artes oscuras de The Hood; puente temático entre armaduras y magia rumbo a Secret Wars."
    },
    {
      name: "Billy Maximoff (Wiccan)",
      imgFile: "billy-maximoff.jpg",
      faction: "avt_aliados",
      factionLabel: "Nueva Generación · Rumor Secret Wars",
      universe: "Tierra-616",
      lastSeen: "Agatha All Along (2024)",
      role: "Hijo de Wanda con inmenso poder mágico; su búsqueda de su hermano Tommy y de su madre conecta directo con la trama mágica de Doom y Secret Wars."
    },
    {
      name: "Tommy Maximoff (Speed)",
      imgFile: "tommy-maximoff.jpg",
      faction: "avt_aliados",
      factionLabel: "Nueva Generación · Rumor Secret Wars",
      universe: "Tierra-616",
      lastSeen: "Agatha All Along (2024)",
      role: "Hermano gemelo de Billy con supervelocidad reencarnado gracias al Sendero de las Brujas; pieza de la nueva generación rumbo a Secret Wars."
    },
    {
      name: "Peggy Carter",
      imgFile: "peggy-carter.jpg",
      faction: "avt_aliados",
      factionLabel: "Aliada · Confirmada",
      universe: "Rama Alterna",
      lastSeen: "Avances de Avengers: Doomsday (2026)",
      role: "Comparte la vida alterna con Steve Rogers y su hijo hasta que la llegada de Los Cuatro Fantásticos interrumpe su paz."
    },
    {
      name: "Love (Hija de Thor)",
      imgFile: "love.jpg",
      faction: "avt_aliados",
      factionLabel: "Aliada · Confirmada",
      universe: "Tierra-616",
      lastSeen: "Thor: Amor y Trueno (2022)",
      role: "Hija adoptiva de Thor nacida de Eternidad; motivo por el cual Thor desata todo el poder de la Odinforce."
    },
    {
      name: "Kate Bishop",
      imgFile: "kate-bishop.jpg",
      faction: "avt_aliados",
      factionLabel: "Nueva Generación · Rumor Secret Wars",
      universe: "Tierra-616",
      lastSeen: "The Marvels (2023)",
      role: "Sucesora de Hawkeye reclutada por Kamala Khan; apunta a liderar a los jóvenes héroes en Secret Wars."
    },
    {
      name: "Cassie Lang",
      imgFile: "cassie-lang.jpg",
      faction: "avt_aliados",
      factionLabel: "Nueva Generación · Confirmada",
      universe: "Tierra-616",
      lastSeen: "Ant-Man y la Avispa: Quantumania (2023)",
      role: "Hija de Scott Lang con traje cuántico; su captura en los avances impulsa la participación de Ant-Man."
    },

    // ==================== 7. GUARDIANES DE LA GALAXIA Y COSMOS ====================
    {
      name: "Star-Lord (Peter Quill)",
      imgFile: "star-lord.jpg",
      faction: "guardianes_cosmos",
      factionLabel: "Guardianes · Rumor / Secret Wars",
      universe: "Tierra-616",
      lastSeen: "Guardians of the Galaxy Vol. 3 (2023)",
      role: "Regresó a la Tierra para reencontrarse con su abuelo; al estar en Tierra-616 es el Guardián más cercano al epicentro de Doomsday."
    },
    {
      name: "Rocket Raccoon",
      imgFile: "rocket-raccoon.jpg",
      faction: "guardianes_cosmos",
      factionLabel: "Guardianes · Reserva Secret Wars",
      universe: "Cosmos / Knowhere",
      lastSeen: "Guardians of the Galaxy Vol. 3 (2023)",
      role: "Actual capitán de los nuevos Guardianes de la Galaxia tras derrotar al Alto Evolucionador; genio táctico y armamentístico."
    },
    {
      name: "Groot",
      imgFile: "groot.jpg",
      faction: "guardianes_cosmos",
      factionLabel: "Guardianes · Reserva Secret Wars",
      universe: "Cosmos / Knowhere",
      lastSeen: "Guardians of the Galaxy Vol. 3 (2023)",
      role: "Coloso vegetal y pilar inseparable de Rocket en la nueva alineación de los Guardianes."
    },
    {
      name: "Gamora",
      imgFile: "gamora.jpg",
      faction: "guardianes_cosmos",
      factionLabel: "Devastadores · No confirmada",
      universe: "Cosmos / Variante 2014",
      lastSeen: "Guardians of the Galaxy Vol. 3 (2023)",
      role: "Variante de 2014 que encontró su propia familia junto a los Devastadores; superviviente directa del choque temporal de Endgame."
    },
    {
      name: "Drax el Destructor",
      imgFile: "drax.jpg",
      faction: "guardianes_cosmos",
      factionLabel: "Knowhere · No confirmado",
      universe: "Cosmos / Knowhere",
      lastSeen: "Guardians of the Galaxy Vol. 3 (2023)",
      role: "Protector y figura paterna en Knowhere tras liberar a los niños creados por el Alto Evolucionador."
    },
    {
      name: "Mantis",
      imgFile: "mantis.jpg",
      faction: "guardianes_cosmos",
      factionLabel: "Cosmos · No confirmada",
      universe: "Cosmos",
      lastSeen: "Guardians of the Galaxy Vol. 3 (2023)",
      role: "Empática cósmica que emprendió su propio viaje de autodescubrimiento por el universo junto a los Abilisks."
    },
    {
      name: "Nébula",
      imgFile: "nebula.jpg",
      faction: "guardianes_cosmos",
      factionLabel: "Knowhere · No confirmada",
      universe: "Cosmos / Knowhere",
      lastSeen: "Guardians of the Galaxy Vol. 3 (2023)",
      role: "Líder administrativa y defensora de Knowhere; veterana de la batalla contra Thanos en Endgame."
    },
    {
      name: "Kraglin Obfonteri",
      imgFile: "kraglin.jpg",
      faction: "guardianes_cosmos",
      factionLabel: "Guardianes · Reserva Secret Wars",
      universe: "Cosmos / Knowhere",
      lastSeen: "Guardians of the Galaxy Vol. 3 (2023)",
      role: "Miembro activo de los nuevos Guardianes de Rocket y heredero de la flecha Yaka de Yondu."
    },
    {
      name: "Cosmo (el perro espacial)",
      imgFile: "cosmo.jpg",
      faction: "guardianes_cosmos",
      factionLabel: "Guardianes · Reserva Secret Wars",
      universe: "Cosmos / Knowhere",
      lastSeen: "Guardians of the Galaxy Vol. 3 (2023)",
      role: "Telépata de los nuevos Guardianes de Rocket con poderes telequinéticos."
    },
    {
      name: "Adam Warlock",
      imgFile: "adam-warlock.jpg",
      faction: "guardianes_cosmos",
      factionLabel: "Guardianes · Reserva Secret Wars",
      universe: "Cosmos / Knowhere",
      lastSeen: "Guardians of the Galaxy Vol. 3 (2023)",
      role: "Ser soberano de inmenso poder cósmico integrado en los nuevos Guardianes de Rocket."
    },
    {
      name: "Phyla",
      imgFile: "phyla.jpg",
      faction: "guardianes_cosmos",
      factionLabel: "Guardianes · Reserva Secret Wars",
      universe: "Cosmos / Knowhere",
      lastSeen: "Guardians of the Galaxy Vol. 3 (2023)",
      role: "Joven guerrera con manipulación de energía cósmica rescatada del Alto Evolucionador y entrenada por Rocket."
    },
    {
      name: "Blurp",
      imgFile: "blurp.jpg",
      faction: "guardianes_cosmos",
      factionLabel: "Guardianes · Mascota cósmica",
      universe: "Cosmos / Knowhere",
      lastSeen: "Guardians of the Galaxy Vol. 3 (2023)",
      role: "Inseparable compañero F'saki de Adam Warlock en las misiones de los Guardianes."
    },
    {
      name: "The Eternals (Los Eternos)",
      imgFile: "eternals.jpg",
      faction: "guardianes_cosmos",
      factionLabel: "Legado Cósmico · No confirmados",
      universe: "Tierra-616 / Cosmos",
      lastSeen: "Eternals (2021)",
      role: "Seres cósmicos creados por los Celestiales; el nacimiento fallido de Tiamut dejó el adamantium en Tierra-616 (clave en Capitán América: Un Nuevo Mundo)."
    },

    // ==================== 8. IAs Y SISTEMAS DEL UCM ====================
    {
      name: "Miss Minutes",
      imgFile: "miss-minutes.jpg",
      faction: "ias_sistemas",
      factionLabel: "IA de la AVT · Estado incierto",
      universe: "AVT",
      lastSeen: "Loki Temporada 2 (2023)",
      role: "IA con conciencia propia creada por Aquel que permanece y reiniciada por Ouroboros; posee acceso a los archivos secretos de toda la Línea Temporal."
    },
    {
      name: "J.A.R.V.I.S.",
      imgFile: "jarvis.jpg",
      faction: "ias_sistemas",
      factionLabel: "Legado Stark · Origen de Visión",
      universe: "Tierra-616",
      lastSeen: "Avengers: Age of Ultron (2015)",
      role: "IA principal de Tony Stark cuya matriz sintética dio vida a Visión; sus protocolos base siguen presentes en la arquitectura de White Vision."
    },
    {
      name: "F.R.I.D.A.Y.",
      imgFile: "friday.jpg",
      faction: "ias_sistemas",
      factionLabel: "Legado Stark · Tierra-616",
      universe: "Tierra-616",
      lastSeen: "Avengers: Endgame (2019)",
      role: "IA táctica que asistió a Iron Man en Infinity War y Endgame; respaldó los sistemas de defensa global de Industrias Stark."
    },
    {
      name: "E.D.I.T.H.",
      imgFile: "edith.jpg",
      faction: "ias_sistemas",
      factionLabel: "Legado Stark · Custodia EE. UU.",
      universe: "Tierra-616",
      lastSeen: "Spider-Man: No Way Home (2021)",
      role: "Red satelital de defensa y drones creada por Tony Stark y confiscada por Control de Daños tras la crisis de Mysterio."
    },
    {
      name: "Karen",
      imgFile: "karen.jpg",
      faction: "ias_sistemas",
      factionLabel: "Legado Stark · Traje Arácnido",
      universe: "Tierra-616",
      lastSeen: "Spider-Man: Homecoming (2017)",
      role: "IA de asistencia táctica diseñada por Tony Stark para el traje tecnológico de Peter Parker."
    },

    // ==================== 9. FUERZA DE DOOM (CONFIRMADOS + SOMETIDOS) ====================
    {
      name: "Victor von Doom (Doctor Doom)",
      imgFile: "victor-von-doom.jpg",
      faction: "doom",
      factionLabel: "Fuerza de Doom · Confirmado",
      universe: "Tierra-828",
      lastSeen: "Post-créditos de 4 Fantásticos: Primeros Pasos (2025)",
      role: "Gobernante de Latveria en Tierra-828, genio científico y hechicero oscuro marcado por la pérdida de su hijo; lidera el plan maestro de Doomsday."
    },
    {
      name: "Brujas Latverianas",
      imgFile: "brujas-latverianas.jpg",
      faction: "doom",
      factionLabel: "Fuerza de Doom · Confirmadas",
      universe: "Tierra-828",
      lastSeen: "Avances de Avengers: Doomsday (2026)",
      role: "Círculo de hechiceras encapuchadas de Latveria que canalizan magia oscura junto a Victor von Doom para contener y someter héroes."
    },
    {
      name: "Centinelas",
      imgFile: "centinelas.jpg",
      faction: "doom",
      factionLabel: "Fuerza de Doom · Confirmados",
      universe: "Tierra-10005 / Multiverso",
      lastSeen: "Avances de Avengers: Doomsday (2026)",
      role: "Colosos robóticos cazadores de mutantes desplegados en la gran batalla contra los Vengadores y los X-Men."
    },
    {
      name: "Doombots",
      imgFile: "doombots.jpg",
      faction: "doom",
      factionLabel: "Fuerza de Doom · Confirmados",
      universe: "Tierra-828 / Multiverso",
      lastSeen: "Avances de Avengers: Doomsday (2026)",
      role: "Legión de androides duplicados de Doctor Doom usados para ejecutar ataques simultáneos en distintos puntos del multiverso."
    },
    {
      name: "Wanda Maximoff (Bruja Escarlata)",
      imgFile: "wanda-maximoff.jpg",
      faction: "doom",
      factionLabel: "Sometida / Órbita de Doom",
      universe: "Tierra-616",
      lastSeen: "VisionQuest (2026)",
      role: "Señalada junto a Doom y las Brujas Latverianas; su magia del caos es la herramienta clave para reescribir la realidad tras las incursiones."
    },
    {
      name: "Doctor Strange",
      imgFile: "doctor-strange.jpg",
      faction: "doom",
      factionLabel: "Sometido / Capturado por Doom",
      universe: "Tierra-616",
      lastSeen: "Spider-Man: Brand New Day (2026)",
      role: "Interceptado por un ataque místico verde de Doom junto a Wong mientras intentaba frenar la colisión entre universos."
    },
    {
      name: "Capitana Marvel (Carol Danvers)",
      imgFile: "capitana-marvel.jpg",
      faction: "doom",
      factionLabel: "Sometida / Capturada por Doom",
      universe: "Tierra-616",
      lastSeen: "The Marvels (2023) / Escena extendida 2026",
      role: "Neutralizada de forma preventiva por Doom para evitar que su energía cósmica interfiera en el choque entre Tierras."
    },
    {
      name: "Hulk (Bruce Banner)",
      imgFile: "hulk.jpg",
      faction: "doom",
      factionLabel: "Sometido / Controlado por Doom",
      universe: "Tierra-616",
      lastSeen: "Spider-Man: Brand New Day / Avances (2026)",
      role: "Manipulado o neutralizado por Doom para eliminar su fuerza gamma del bando defensor de Tierra-616."
    },
    {
      name: "Clea",
      imgFile: "clea.jpg",
      faction: "doom",
      factionLabel: "Misterio · Dimensión Oscura",
      universe: "Dimensión Oscura",
      lastSeen: "Multiverse of Madness (2022)",
      role: "Los rumores la vinculan con el frente místico de la Dimensión Oscura y el rescate de Doctor Strange."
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
      imgFile: "spider-man.jpg",
      status: "Tras Brand New Day (2026)",
      note: "Héroe central de Tierra-616; su cruce directo con la amenaza de Doom o su salto hacia Secret Wars es tema obligado en las apuestas."
    },
    {
      name: "Spider-Man (Tobey Maguire)",
      imgFile: "spider-man-tobey-maguire.jpg",
      status: "Rumor fuerte · Reserva Secret Wars",
      note: "Veterano de Tierra-96283; señalado junto a Hugh Jackman como uno de los grandes refuerzos multiversales guardados para el clímax."
    },
    {
      name: "Spider-Man (Andrew Garfield)",
      imgFile: "spider-man-andrew-garfield.jpg",
      status: "Rumor fuerte · Reserva Secret Wars",
      note: "Veterano de Tierra-120703; clave en las teorías sobre la alianza arácnida multiversal rumbo a Secret Wars."
    },
    {
      name: "Monica Rambeau",
      imgFile: "monica-rambeau.jpg",
      status: "Atrapada en Tierra-10005",
      note: "Quedó en la Mansión X tras The Marvels mientras Carol intentaba rescatarla; puente humano entre Tierra-616 y los X-Men."
    },
    {
      name: "Nick Fury",
      imgFile: "nick-fury.jpg",
      status: "Confirmado para Secret Wars (2027)",
      note: "Samuel L. Jackson confirmó que queda fuera de Avengers: Doomsday, reservando su regreso estratégico para la batalla total de Secret Wars."
    },
    {
      name: "Tormenta (Ororo Munroe)",
      imgFile: "tormenta.jpg",
      status: "Gran incógnita mutante",
      note: "Halle Berry figura entre las mayores incógnitas del bando X-Men; su aparición junto a Xavier y Magneto podría ser sorpresa o reserva para Secret Wars."
    },
    {
      name: "Jean Grey (Fénix)",
      imgFile: "jean-grey.jpg",
      status: "Gran incógnita mutante",
      note: "No figura en la alineación clásica de X-Men anunciada para Doomsday, convirtiéndose en una carta guardada de altísimo poder para Secret Wars."
    },
    {
      name: "Clint Barton (Hawkeye)",
      imgFile: "clint-barton.jpg",
      status: "Fuera del anuncio inicial",
      note: "Confirmó su ausencia en la primera oleada de Doomsday, apuntando directo a reunirse con Kate Bishop en Secret Wars."
    },
    {
      name: "Ms. Marvel (Kamala Khan)",
      imgFile: "ms-marvel.jpg",
      status: "Nueva generación · Secret Wars",
      note: "Sus brazaletes cuánticos resonaron con los Diez Anillos de Shang-Chi; pieza central de los jóvenes héroes rumbo a Secret Wars."
    },
    {
      name: "America Chavez",
      imgFile: "america-chavez.jpg",
      status: "Portales multiversales · Secret Wars",
      note: "Su capacidad única para abrir portales entre universos la convierte en un objetivo estratégico vital para Secret Wars."
    },
    {
      name: "Daredevil (Matt Murdock)",
      imgFile: "daredevil.jpg",
      status: "Defensor urbano · Rumor",
      note: "Protector de Nueva York en Tierra-616; candidato natural para defender las calles ante una invasión de Doombots o sumarse en Secret Wars."
    },
    {
      name: "Punisher (Frank Castle)",
      imgFile: "punisher.jpg",
      status: "Defensor urbano · Rumor",
      note: "Regresó al UCM en Daredevil: Born Again y Spider-Man: Brand New Day; su arsenal pesado es clave en la defensa callejera de Tierra-616."
    },
    {
      name: "Moon Knight (Marc Spector)",
      imgFile: "moon-knight.jpg",
      status: "Avatar de Khonshu · Reserva",
      note: "Ausente de la primera oleada oficial; su vínculo con lo sobrenatural lo perfila como refuerzo místico rumbo a Secret Wars."
    },
    {
      name: "Happy Hogan",
      imgFile: "happy-hogan.jpg",
      status: "Ausente de alto impacto emocional",
      note: "Tras perder a Tony Stark en Endgame, su reacción ante el rostro de Victor von Doom (Robert Downey Jr.) sería uno de los momentos más duros en Tierra-616."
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
      term: "Tiamut / Adamantium",
      category: "Geopolítica UCM",
      def: "Restos petrificados del Celestial que emergió en el océano en Eternals (2021); fuente del metal adamantium disputado en Capitán América: Un Nuevo Mundo."
    },
    {
      term: "Magia del Caos / Darkhold",
      category: "Artes Místicas",
      def: "Poder primordial de la Bruja Escarlata capaz de alterar la realidad; aunque Wanda destruyó el Darkhold, su magia sigue siendo codiciada por Doom."
    },
    {
      term: "Battleworld / Secret Wars",
      category: "Horizonte 2027",
      def: "El escenario de fragmentos de realidades fusionadas que conecta directamente a Doomsday con la siguiente película de los Vengadores."
    }
  ],

  trivia: [
    // ==================== PREGUNTAS ORIGINALES (q01 - q40) ====================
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
    },
    {
      id: "q36",
      q: "¿Qué inteligencia artificial de Tony Stark dio origen a la matriz neuronal de Visión?",
      options: [
        "J.A.R.V.I.S.",
        "E.D.I.T.H.",
        "Miss Minutes"
      ],
      answer: 0,
      explain: "Tony Stark y Bruce Banner cargaron la matriz de J.A.R.V.I.S. en el cuerpo de vibranium para crear a Visión."
    },
    {
      id: "q37",
      q: "¿Quién asume como capitán de los nuevos Guardianes de la Galaxia al final de Guardians of the Galaxy Vol. 3?",
      options: [
        "Rocket Raccoon",
        "Star-Lord (Peter Quill)",
        "Adam Warlock"
      ],
      answer: 0,
      explain: "Peter Quill regresa a la Tierra con su abuelo y deja a Rocket al mando del nuevo equipo en Knowhere."
    },
    {
      id: "q38",
      q: "¿Cómo se llaman los dos hijos mágicos de Wanda Maximoff que reencarnaron en Tierra-616?",
      options: [
        "Billy Maximoff (Wiccan) y Tommy Maximoff (Speed)",
        "Franklin y Valeria Richards",
        "Kraglin y Cosmo"
      ],
      answer: 0,
      explain: "Billy (Wiccan) y Tommy (Speed) regresaron en Agatha All Along y son piezas clave rumbo a Secret Wars."
    },
    {
      id: "q39",
      q: "¿Qué científico de Hydra transfirió su conciencia a una supercomputadora en Camp Lehigh antes de ser destruido en 2014?",
      options: [
        "Arnim Zola",
        "Samuel Sterns",
        "Ouroboros"
      ],
      answer: 0,
      explain: "Arnim Zola sobrevivió digitalmente tras la Segunda Guerra Mundial hasta que un misil de Hydra destruyó su búnker."
    },
    {
      id: "q40",
      q: "¿Qué personaje explicó a Bruce Banner en Avengers: Endgame que retirar las Gemas crea ramas temporales peligrosas?",
      options: [
        "La Ancestral (Hechicera Suprema)",
        "Agatha Harkness",
        "Clea"
      ],
      answer: 0,
      explain: "En 2012, La Ancestral mostró la línea dorada del tiempo y advirtió sobre el caos de alterar las realidades."
    },

    // ==================== 20 PREGUNTAS NUEVAS (q41 - q60) ====================
    {
      id: "q41",
      q: "¿Qué serie de 2025 muestra el choque entre la ingeniería de armaduras y las artes oscuras (The Hood)?",
      options: [
        "Ironheart (Riri Williams)",
        "Secret Invasion",
        "She-Hulk"
      ],
      answer: 0,
      explain: "Riri Williams enfrenta la magia oscura de The Hood con tecnología Stark, anticipando la fusión ciencia + hechicería de Doom."
    },
    {
      id: "q42",
      q: "¿De qué Celestial petrificado en el océano se extrae el adamantium en Capitán América: Un Nuevo Mundo?",
      options: [
        "Tiamut",
        "Arishem",
        "Ego"
      ],
      answer: 0,
      explain: "El nacimiento fallido de Tiamut en Eternals dejó una masa gigante de adamantium en Tierra-616."
    },
    {
      id: "q43",
      q: "¿Quién bautizó públicamente al equipo de Thunderbolts* como 'Los Nuevos Vengadores'?",
      options: [
        "Valentina Allegra de Fontaine",
        "Sam Wilson",
        "Nick Fury"
      ],
      answer: 0,
      explain: "La directora de la CIA presentó al escuadrón como Nuevos Vengadores tras contener la crisis del Vacío."
    },
    {
      id: "q44",
      q: "¿En qué universo terminó viviendo X-23 (Laura) al final de Deadpool & Wolverine?",
      options: [
        "En Tierra-10005 junto a Deadpool y Wolverine",
        "En Tierra-828 junto a Los Cuatro Fantásticos",
        "En Kamar-Taj junto a Wong"
      ],
      answer: 0,
      explain: "Laura cruzó desde El Vacío hacia Tierra-10005, integrándose al núcleo mutante de Wade y Logan."
    },
    {
      id: "q45",
      q: "¿Cómo se llama la heraldo de Galactus que anunció su llegada a Tierra-828 en Los Cuatro Fantásticos: Primeros Pasos?",
      options: [
        "Silver Surfer (Shalla-Bal)",
        "Capitana Marvel (Carol Danvers)",
        "Clea"
      ],
      answer: 0,
      explain: "Shalla-Bal actuó como heraldo de Galactus en Tierra-828 antes de que la Primera Familia defendiera a Franklin."
    },
    {
      id: "q46",
      q: "¿Cómo se llama el robot asistente de la Primera Familia en el Edificio Baxter de Tierra-828?",
      options: [
        "H.E.R.B.I.E.",
        "J.A.R.V.I.S.",
        "F.R.I.D.A.Y."
      ],
      answer: 0,
      explain: "H.E.R.B.I.E. asiste a Reed, Sue, Johnny y Ben en Tierra-828 y ayuda a cuidar a Franklin Richards."
    },
    {
      id: "q47",
      q: "¿Qué sistema de defensa satelital y drones legó Tony Stark a Peter Parker en Spider-Man: Far From Home?",
      options: [
        "E.D.I.T.H.",
        "Karen",
        "Miss Minutes"
      ],
      answer: 0,
      explain: "E.D.I.T.H. ('Even Dead, I'm The Hero') fue confiscada luego por Control de Daños tras los sucesos de Londres."
    },
    {
      id: "q48",
      q: "¿Cómo se llama la inteligencia artificial integrada en el traje Stark que usó Peter Parker en Homecoming?",
      options: [
        "Karen",
        "F.R.I.D.A.Y.",
        "J.A.R.V.I.S."
      ],
      answer: 0,
      explain: "Peter bautizó como Karen a la IA de asistencia de su traje tecnológico creado por Tony Stark."
    },
    {
      id: "q49",
      q: "¿Qué ingeniero de la AVT diseñó el manual técnico de la agencia y reinició a Miss Minutes en Loki T2?",
      options: [
        "Ouroboros (O.B.)",
        "Mobius M. Mobius",
        "Casey"
      ],
      answer: 0,
      explain: "Ouroboros (interpretado por Ke Huy Quan) es el cerebro técnico de la AVT."
    },
    {
      id: "q50",
      q: "¿Qué arma heredó Kraglin Obfonteri de Yondu Udonta en Guardianes de la Galaxia?",
      options: [
        "La flecha Yaka controlada por silbidos",
        "El martillo Stormbreaker",
        "Los brazaletes cuánticos"
      ],
      answer: 0,
      explain: "Tras el sacrificio de Yondu, Kraglin dominó la flecha Yaka y se unió a los Guardianes de Rocket."
    },
    {
      id: "q51",
      q: "¿Qué perro espacial con poderes telepáticos y telequinéticos forma parte de los nuevos Guardianes de Rocket?",
      options: [
        "Cosmo",
        "Blurp",
        "Lockjaw"
      ],
      answer: 0,
      explain: "Cosmo protege Knowhere y combate junto a Rocket, Groot, Kraglin, Adam Warlock y Phyla."
    },
    {
      id: "q52",
      q: "¿Qué guerrero cósmico soberano fue rescatado por Rocket y se unió a los Guardianes junto a su mascota Blurp?",
      options: [
        "Adam Warlock",
        "Ronan el Acusador",
        "Ego"
      ],
      answer: 0,
      explain: "Adam Warlock pasó de enemigo a miembro activo de la nueva formación de los Guardianes de la Galaxia."
    },
    {
      id: "q53",
      q: "¿En qué prisión de máxima seguridad quedó recluido Samuel Sterns (El Líder) tras Capitán América: Un Nuevo Mundo?",
      options: [
        "La Balsa (The Raft)",
        "El Vacío",
        "Kyln"
      ],
      answer: 0,
      explain: "Desde La Balsa, El Líder advirtió a Sam Wilson sobre la colisión entre mundos."
    },
    {
      id: "q54",
      q: "¿Qué grupo de héroes de Tierra-838 fue eliminado por Wanda Maximoff en Multiverse of Madness?",
      options: [
        "Los Illuminati",
        "Los Eternos",
        "Los Devastadores"
      ],
      answer: 0,
      explain: "Wanda ejecutó a los Illuminati de Tierra-838 dejando ese universo sin sus principales defensores."
    },
    {
      id: "q55",
      q: "¿Quién acompañó a Billy Maximoff como guía espectral en el Sendero de las Brujas en Agatha All Along?",
      options: [
        "Agatha Harkness",
        "Clea",
        "Sylvie"
      ],
      answer: 0,
      explain: "Agatha Harkness guió a Billy (Wiccan) hasta lograr la reencarnación de su hermano Tommy (Speed)."
    },
    {
      id: "q56",
      q: "¿Qué mutante teletransportador interpretado por Alan Cumming regresa en el equipo X-Men de Doomsday?",
      options: [
        "Rondador Nocturno (Nightcrawler)",
        "Gambito",
        "Bestia"
      ],
      answer: 0,
      explain: "Alan Cumming vuelve como Rondador Nocturno junto a Patrick Stewart, Ian McKellen, James Marsden y Rebecca Romijn."
    },
    {
      id: "q57",
      q: "¿Qué integrante de Wakanda ejerce como líder de la tribu Jabari y mano derecha de Shuri?",
      options: [
        "M'Baku",
        "Erik Killmonger",
        "Namor"
      ],
      answer: 0,
      explain: "M'Baku respalda militarmente a Shuri en la defensa de Wakanda."
    },
    {
      id: "q58",
      q: "¿Qué ejército de androides duplicados utiliza Doctor Doom para atacar múltiples puntos a la vez?",
      options: [
        "Doombots",
        "Centinelas",
        "Ultron-Bots"
      ],
      answer: 0,
      explain: "Los Doombots replican la apariencia y armadura de Victor von Doom para ejecutar asaltos simultáneos."
    },
    {
      id: "q59",
      q: "¿Qué círculo místico acompaña a Victor von Doom en Latveria y en los avances de Doomsday?",
      options: [
        "Las Brujas Latverianas",
        "Las Dora Milaje",
        "Las Valquirias"
      ],
      answer: 0,
      explain: "Las Brujas Latverianas canalizan hechicería oscura junto a Doctor Doom."
    },
    {
      id: "q60",
      q: "¿Qué escenario de fragmentos de universos fusionados conecta el desenlace de Doomsday con Secret Wars?",
      options: [
        "Battleworld",
        "Knowhere",
        "Xandar"
      ],
      answer: 0,
      explain: "Tras el colapso de las realidades en incursiones, los restos de los mundos convergen en Battleworld."
    }
  ]
};