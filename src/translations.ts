/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AppLanguage = 'en' | 'zu' | 'xh' | 'af' | 'st' | 'es' | 'fr';

export interface TranslationDictionary {
  appName: string;
  subTitle: string;
  meshActive: string;
  orbLink: string;
  criticalAlert: string;
  warningAlert: string;
  allClearAlert: string;
  tactical: string;
  satMap: string;
  noiseMap: string;
  addZone: string;
  p2pTitle: string;
  monetizeTitle: string;
  sponsorsBoard: string;
  elevationLevel: string;
  underground: string;
  groundLevel: string;
  highFloor: string;
  privateTitle: string;
  privateBtn: string;
  hardwareGuide: string;
  coopJobs: string;
  currencySymbol: string;
  copiedSuccess: string;
  coopPledge: string;
}

export const TRANSLATIONS: Record<AppLanguage, TranslationDictionary> = {
  en: {
    appName: "KHENINA RAINBOW TRACE",
    subTitle: "PEEP-TO-PEEP OFFLINE PEACE ALLIANCE PROTECTOR",
    meshActive: "ACTIVE RAINBOW MESH LINK",
    orbLink: "GNSS LOCKED",
    criticalAlert: "CRITICAL BREACH: Out of designated zones!",
    warningAlert: "WARNING: Approaching boundary perimeter buffer.",
    allClearAlert: "ALL SECURE: Children located in tranquil zones of peace.",
    tactical: "Peace & Flowers Map",
    satMap: "Google Sat-View",
    noiseMap: "Terrain Road View",
    addZone: "❀ Add Safe Flower Zone",
    p2pTitle: "Co-op Community Care",
    monetizeTitle: "Peace Sponsorship Program",
    sponsorsBoard: "🏆 Rainbow Shield Honours Board",
    elevationLevel: "Vertical Elevation Detection (Z-Axis Sensor)",
    underground: "Underground (Tunnel, Cellar, Basement)",
    groundLevel: "Civic Ground Level Flat",
    highFloor: "Elevated High-Rise Flat / Apartment Floor",
    privateTitle: "🔐 Parental Secure Vault Control",
    privateBtn: "Enter Private Vault",
    hardwareGuide: "🛠️ Local Hardware Makers Solder Blueprint",
    coopJobs: "📢 Mesh Job Placement Board",
    currencySymbol: "R (ZAR)",
    copiedSuccess: "📋 Letter copied to clipboard! Share the love.",
    coopPledge: "Calculate Support Pledge"
  },
  zu: {
    appName: "KHENINA RAINBOW TRACE",
    subTitle: "UMSIZA WOKUPHEPHA WOMPHAKATHI WESIZWE SEZINDLONGE",
    meshActive: "UXHUMANO LWEMESH OLUBANZI OLUZIDLALELAYO",
    orbLink: "ISIKHATHI SIKAGESI SOKUPHILA",
    criticalAlert: "INGOZI ENKULU: Umntwana ubalekile emingceleni!",
    warningAlert: "ISIXWAYISO: Usondela emkhawulweni wokuvikela.",
    allClearAlert: "ZIKHONA ZONKE: Abantwana bavikelekile ezindaweni zoxolo.",
    tactical: "Imephu Yokufudumala Nezimbali",
    satMap: "Imephu YeSathelayithi (Google)",
    noiseMap: "Imephu Yezindlela Zedolobha",
    addZone: "❀ Faka iSafe Zone Entsha Yezimbali",
    p2pTitle: "Ukubambisana Nomphakathi",
    monetizeTitle: "Uhlelo Lokuxhasa Ngoxolo",
    sponsorsBoard: "🏆 Ibhodi LabaXhasi BoThando",
    elevationLevel: "Ukuphakama Kwethagethi (I-Z-Axis Sensor)",
    underground: "Ngaphansi Komhlaba (Iziteshi, Imigodi, Amagumbi)",
    groundLevel: "Ezingeni Lomhlaba",
    highFloor: "Emafulethini Aphakeme (Ezitezi)",
    privateTitle: "🔐 Isikhwama Esiyimfihlo Sabazali",
    privateBtn: "Ngena Endaweni Eyimfihlo",
    hardwareGuide: "🛠️ Izincwadi Ezilula Zokwakha Ithuluzi Lokulandelela",
    coopJobs: "📢 Umsebenzi Womphakathi",
    currencySymbol: "R (ZAR)",
    copiedSuccess: "Ibhalelwe ebhodini lokukopisha!",
    coopPledge: "Bala Isifungo Sombambisani"
  },
  xh: {
    appName: "KHENINA RAINBOW TRACE",
    subTitle: "UKUBAMBISANA OKUNGAKHOXIWE KOXOLO NOKUVIKELA",
    meshActive: "UXHUMANO LWEMESH OLUKHUSELEKILEYO LWENTSHABALALO",
    orbLink: "UKULUNGELELANISA ISATHELIKHI",
    criticalAlert: "ISILUMKISO ESIPHAKAMILEYO: Umntwana uphumile emkhawulweni!",
    warningAlert: "KHUSELEKA: Ukusondela kumda wokhuselo logcino.",
    allClearAlert: "KUKHUSELEKILE: Bonke abantwana bahleli eluxolweni.",
    tactical: "Imephu Yoxolo Jikelele",
    satMap: "Google Map Sat-View",
    noiseMap: "Imephu Yamadlelo Jikelele",
    addZone: "❀ Faka Iqula Lo Khuseleko",
    p2pTitle: "Ukhuseleko Loluntu Olubambiseneyo",
    monetizeTitle: "Inkxaso-mali Yoluntu Noxolo",
    sponsorsBoard: "🏆 Ibhodi Yamanenekazi Nabakhasi Boxolo",
    elevationLevel: "Ukuphakama Okuphakamileyo (Z-Axis Telemetry)",
    underground: "Ngaphantsi komhlaba (Imingxuma, Iitshaneli)",
    groundLevel: "Isicaba somhlaba",
    highFloor: "Ezitofini eziphezulu (Apartments)",
    privateTitle: "🔐 Igumbi Eliyimfihlo Labazali Lokhuselo",
    privateBtn: "Vula Igumbi Eliyimfihlo",
    hardwareGuide: "🛠️ Uyilo Lokwakhiwa KweHardware Basekhaya",
    coopJobs: "📢 Ibhodi YeMisebenzi Ephakamileyo",
    currencySymbol: "R (ZAR)",
    copiedSuccess: "Khopiyelwe ebhodini ngokuchanekileyo!",
    coopPledge: "Bala Imali Yenxaso Yoxolo"
  },
  af: {
    appName: "KHENINA RAINBOW TRACE",
    subTitle: "VAN DECENTRALISEERDE VRYSTAAT TOT DIE REËNBOOGNASIE",
    meshActive: "REËNBOOG OFFLINE NETWERK SKAKEL",
    orbLink: "SATELLIET-SEIN VERGRENDEL",
    criticalAlert: "KRITIESE ALARM: Kind het alle veilige zones oorskry!",
    warningAlert: "WAARSKUWING: Buffergrens omtrek nader.",
    allClearAlert: "VEILIG EN GEVEILIG: Alle kinders gevestig in stiltegebiede van vrede.",
    tactical: "Vrede & Blomme Kaart",
    satMap: "Google Satelliet Kaart",
    noiseMap: "Pad & Terreinkaart",
    addZone: "❀ Voeg Nuwe Veilige Blomme-sone By",
    p2pTitle: "Gemeenskapsorg Koöperasie",
    monetizeTitle: "Vrede Borgskap-program",
    sponsorsBoard: "🏆 Reënboog Skild Ere-raad",
    elevationLevel: "Z-As Vertikale Hoogte Opsporing (Z-Axis Sensor)",
    underground: "Ondergronds (Kelder, Metro, Tonnels)",
    groundLevel: "Grondvlak Platform",
    highFloor: "Woonstel Floor High-rise / Huis",
    privateTitle: "🔐 Ouer Veilige Kluis Beheer",
    privateBtn: "Gaan na Ouerkluis",
    hardwareGuide: "🛠️ Plaaslike Hardware Solder Gids",
    coopJobs: "📢 Koöperatiewe Werksraad",
    currencySymbol: "R (ZAR)",
    copiedSuccess: "Gekopieer na knipbord!",
    coopPledge: "Bereken Jou Ondersteuningsbelofte"
  },
  st: {
    appName: "KHENINA RAINBOW TRACE",
    subTitle: "MOTSOALLE OA KHOTSO LE TS'IRELETSO SECHABENG SE SOHLE",
    meshActive: "MESE EA KHOTSO EA OFFLINE MESH",
    orbLink: "GNSS LOCKED (KHOTSO)",
    criticalAlert: "TSEBISO E POTLAKILENG: Ngoana o tsoile meeling ea tšireletso!",
    warningAlert: "TEMOSO: O atamela moeling oa tšireletso.",
    allClearAlert: "KHOTSO E REILE: Bana bohle ba fumaneha libakeng tsa khotso.",
    tactical: "'Mepe oa Litholoana le Lipalesa",
    satMap: "Google Sat-View",
    noiseMap: "Litsela le Libaka ('Mepe)",
    addZone: "❀ Eketsa Zone ea Tšireletso",
    p2pTitle: "Tšebelisano ea Sechaba Ka Lerato",
    monetizeTitle: "Lenaneo la Thuso la Khotso",
    sponsorsBoard: "🏆 Boto ea Tlotla ea Bafani",
    elevationLevel: "Bophahamo bo Phahameng (Z-Axis Sensor)",
    underground: "Tlas'a Lebala (Lifofane le literene)",
    groundLevel: "Tšimong ea Sechaba",
    highFloor: "Mekhatlong e Phahameng ea Lifolete",
    privateTitle: "🔐 Sefuba sa Tšireletso sa Batsoali",
    privateBtn: "Kena Sefubeng sa Batsoali",
    hardwareGuide: "🛠️ Thupelo ea ho Itshebeletsa ka Lisebelisoa",
    coopJobs: "📢 Boto ea Liforomo tsa Basebetsi",
    currencySymbol: "R (ZAR)",
    copiedSuccess: "Kopitsoe hantle holimo!",
    coopPledge: "Lekanya Thuso ea Khotso"
  },
  es: {
    appName: "KHENINA RAINBOW TRACE",
    subTitle: "ALIANZA PROTECTORA DE PAZ FUERA DE LÍNEA",
    meshActive: "ENLACE DE RED DESCONECTAD COMPASIVO",
    orbLink: "ENLACE SATELITAL SEGURO",
    criticalAlert: "BRECHA CRÍTICA: ¡El niño ha salido de la zona segura!",
    warningAlert: "ADVERTENCIA: Se aproxima al perímetro de advertencia.",
    allClearAlert: "SEGURO: Los niños se encuentran en zonas de paz y tranquilidad.",
    tactical: "Mapa de Paz y Flores",
    satMap: "Google Vista de Satélite",
    noiseMap: "Mapa de Carreteras e hitos",
    addZone: "❀ Añadir Zona de Flores Segura",
    p2pTitle: "Cuidado Comunitario P2P",
    monetizeTitle: "Programa de Patrocinio de la Paz",
    sponsorsBoard: "🏆 Muro de Honor del Escudo Arcoíris",
    elevationLevel: "Detección de Elevación Vertical (Z-Axis Sensor)",
    underground: "Bajo tierra (Túneles, Sótanos)",
    groundLevel: "Nivel del suelo cívico",
    highFloor: "Pisos Elevados / Edificios de Apartamentos",
    privateTitle: "🔐 Bóveda Privada de Seguridad Parental",
    privateBtn: "Ingresar a Bóveda Privada",
    hardwareGuide: "🛠️ Manual de Semicondutores DIY",
    coopJobs: "📢 Bolsa de Trabajo Cooperativa",
    currencySymbol: "$ (USD)",
    copiedSuccess: "¡Copiado al portapapeles con éxito!",
    coopPledge: "Calcular Compromiso de Apoyo"
  },
  fr: {
    appName: "KHENINA RAINBOW TRACE",
    subTitle: "ALLIANCE CIVIQUE DE SÉCURITÉ ET DE PAIX HORS-LIGNE",
    meshActive: "LIAISON RÉSEAU CONCORDANCE SANS-FIL",
    orbLink: "SATELLITE VERROUILLÉ",
    criticalAlert: "ALARME CRITIQUE : L'enfant a franchi les limites de sécurité !",
    warningAlert: "ATTENTION : Proximité immédiate du tampon de zone.",
    allClearAlert: "SÉCURISÉ : Les enfants sont localisés dans des zones de paix.",
    tactical: "Carte de Paix & Fleurs",
    satMap: "Google Vue Satellite",
    noiseMap: "Carte Routière Civile",
    addZone: "❀ Ajouter Zone de Paix Sacrée",
    p2pTitle: "Soutien Solidaire Communautaire",
    monetizeTitle: "Sponsoring de Paix Solidaire",
    sponsorsBoard: "🏆 Tableau d'Honneur Arc-en-ciel",
    elevationLevel: "Mesure d'Élévation Verticale (Capteur Z-Axis)",
    underground: "Souterrain (Métro, Tunnel, Cave)",
    groundLevel: "Niveau du Sol Civique",
    highFloor: "Étages Supérieurs / Immeuble de Grande Hauteur",
    privateTitle: "🔐 Coffre Sécurisé Parental",
    privateBtn: "Ouvrir le Coffre Privé",
    hardwareGuide: "🛠️ Gid de Soudage d'Appareil Artisanal",
    coopJobs: "📢 Forum de Recrutement Solidaire",
    currencySymbol: "€ (EUR)",
    copiedSuccess: "Copié dans le presse-papiers !",
    coopPledge: "Calculer l'Engagement Solidaire"
  }
};

export interface RegionSettings {
  id: string;
  name: string;
  lat: number;
  lng: number;
  currency: string;
  currencySymbol: string;
  scaleLabel: string;
  landmarks: Array<{
    name: string;
    description: string;
    lat: number;
    lng: number;
    type: 'school' | 'park' | 'community' | 'monument' | 'housing';
    altitudeLabel?: string;
  }>;
}

export const REGIONS: Record<string, RegionSettings> = {
  johannesburg: {
    id: "johannesburg",
    name: "South Africa - Johannesburg (Soweto Core)",
    lat: -26.2041,
    lng: 28.0473,
    currency: "ZAR",
    currencySymbol: "ZAR R",
    scaleLabel: "Soweto West Community Grid",
    landmarks: [
      { name: "Orlando Towers Civic Safe Zone", description: "Vibrant community towers playground hub", lat: -60, lng: -45, type: "monument" },
      { name: "Soweto Upliftment Primary School", description: "Community policing forum safe sector boundary", lat: 30, lng: -35, type: "school" },
      { name: "Hector Pieterson Memorial Peace Guard", description: "Civic center designated secure assembly point", lat: -95, lng: 55, type: "monument" },
      { name: "Constitution Hill High-rise Flates", description: "Vandalism-proof mesh relay station", lat: 100, lng: 110, type: "housing", altitudeLabel: "8th Floor Roof" },
      { name: "Gautrain Subway Tunnel Junction", description: "Sub-level barometric grid coverage", lat: -40, lng: 160, type: "community", altitudeLabel: "Subway Underground Level" },
    ]
  },
  capetown: {
    id: "capetown",
    name: "South Africa - Cape Town (Mitchells Plain)",
    lat: -33.9249,
    lng: 18.4241,
    currency: "ZAR",
    currencySymbol: "ZAR R",
    scaleLabel: "Cape Coast Peninsula Mesh Grid",
    landmarks: [
      { name: "Mitchells Plain Sanctuary Library", description: "SGB accredited community library backup router", lat: -50, lng: -60, type: "school" },
      { name: "Table Mountain Botanical Garden Gate", description: "Open public nature hiking path tracker", lat: -110, lng: 20, type: "park" },
      { name: "District Six Peace Community Hall", description: "Solar relief network mesh router node", lat: 20, lng: 80, type: "community" },
      { name: "Khayelitsha High-Rise Flats", description: "Rooftop high-gain antenna cover", lat: 110, lng: -90, type: "housing", altitudeLabel: "6th Floor Balcony" },
      { name: "Green Point Underground Drainage", description: "Stormwater utility telemetry coverage", lat: -25, lng: 120, type: "community", altitudeLabel: "Maintenance Room B-1" },
    ]
  },
  london: {
    id: "london",
    name: "International - United Kingdom (London Common)",
    lat: 51.5074,
    lng: -0.1278,
    currency: "GBP",
    currencySymbol: "£",
    scaleLabel: "Greater London Urban Mesh Sector",
    landmarks: [
      { name: "Hyde Park Floral Safe Reserve", description: "Public garden play area geofence tracker", lat: -40, lng: -70, type: "park" },
      { name: "Trafalgar Sq Peace Assembly Point", description: "Civic response center backstop router", lat: 40, lng: 30, type: "monument" },
      { name: "Pancras Subway Underground Level", description: "Deep level transport line radio loop", lat: -90, lng: 140, type: "community", altitudeLabel: "Deep Subway Tube Level" },
      { name: "Barbican High-Rise Apartment Block", description: "High-elevation concrete residential beacon", lat: 120, lng: 100, type: "housing", altitudeLabel: "14th Floor Penthouse" },
      { name: "Ebury Educational Academy Guard", description: "Local primary school safety beacon zone", lat: -110, lng: -20, type: "school" },
    ]
  },
  newyork: {
    id: "newyork",
    name: "International - United States (New York Park)",
    lat: 40.7128,
    lng: -74.0060,
    currency: "USD",
    currencySymbol: "$",
    scaleLabel: "Manhattan Core Neighborhood Mesh Grid",
    landmarks: [
      { name: "Central Park Children Conservatory", description: "Botanical gardens and play space node", lat: -80, lng: -30, type: "park" },
      { name: "Times Square Civic Safe Haven", description: "Always-on emergency mesh relay coverage", lat: 30, lng: 40, type: "monument" },
      { name: "Subway Transit Underpass Zone", description: "Sub-ground barometric beacon mesh point", lat: -25, lng: -125, type: "community", altitudeLabel: "Underground B-2 Level" },
      { name: "Empire Building Elevated Observatory", description: "Super high-gain urban wide area router link", lat: 130, lng: 120, type: "housing", altitudeLabel: "86th Floor Deck" },
      { name: "Staten Island Community Center Gym", description: "Local children security cooperative forum", lat: -100, lng: 80, type: "school" },
    ]
  }
};
