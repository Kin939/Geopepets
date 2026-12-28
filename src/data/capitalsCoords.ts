/**
 * Approximate [lat, lng] coordinates of all 196 world capitals in the quiz pool.
 * Used to render capital dots accurately on the Leaflet map.
 */
export const CAPITAL_COORDS: Record<string, [number, number]> = {
  AFG: [34.5553, 69.2075], // Kabul
  AGO: [-8.839, 13.2894], // Luanda
  ALB: [41.3275, 19.8187], // Tirana
  AND: [42.5063, 1.5218], // Andorra la Vella
  ARE: [24.4539, 54.3773], // Abu Dhabi
  ARG: [-34.6037, -58.3816], // Buenos Aires
  ARM: [40.1792, 44.4991], // Yerevan
  ATG: [17.1175, -61.8456], // Saint John's
  AUS: [-35.2809, 149.13], // Canberra
  AUT: [48.2082, 16.3738], // Vienna
  AZE: [40.4093, 49.8671], // Baku
  BDI: [-3.4271, 29.9246], // Gitega
  BEL: [50.8503, 4.3517], // Brussels
  BEN: [6.4969, 2.6289], // Porto-Novo
  BFA: [12.3714, -1.5197], // Ouagadougou
  BGD: [23.8103, 90.4125], // Dhaka
  BGR: [42.6977, 23.3219], // Sofia
  BHR: [26.2285, 50.586], // Manama
  BHS: [25.0443, -77.3504], // Nassau
  BIH: [43.8563, 18.4131], // Sarajevo
  BLR: [53.9045, 27.5615], // Minsk
  BLZ: [17.251, -88.759], // Belmopan
  BOL: [-19.0196, -65.2619], // Sucre
  BRA: [-15.8267, -47.9218], // Brasilia
  BRB: [13.1132, -59.5988], // Bridgetown
  BRN: [4.9031, 114.9398], // Bandar Seri Begawan
  BTN: [27.4728, 89.639], // Thimphu
  BWA: [-24.6282, 25.9231], // Gaborone
  CAF: [4.3947, 18.5582], // Bangui
  CAN: [45.4215, -75.6972], // Ottawa
  CHE: [46.948, 7.4474], // Bern
  CHL: [-33.4489, -70.6693], // Santiago
  CHN: [39.9042, 116.4074], // Beijing
  CIV: [6.8276, -5.2893], // Yamoussoukro
  CMR: [3.848, 11.5021], // Yaounde
  COD: [-4.4419, 15.2663], // Kinshasa
  COG: [-4.2634, 15.2429], // Brazzaville
  COL: [4.711, -74.0721], // Bogota
  COM: [-11.7172, 43.2473], // Moroni
  CPV: [14.933, -23.5133], // Praia
  CRI: [9.9281, -84.0907], // San Jose
  CUB: [23.1136, -82.3666], // Havana
  CYP: [35.1856, 33.3823], // Nicosia
  CZE: [50.0755, 14.4378], // Prague
  DEU: [52.52, 13.405], // Berlin
  DJI: [11.8251, 42.5903], // Djibouti
  DMA: [15.3092, -61.3794], // Roseau
  DNK: [55.6761, 12.5683], // Copenhagen
  DOM: [18.4861, -69.9312], // Santo Domingo
  DZA: [36.7538, 3.0588], // Algiers
  ECU: [-0.1807, -78.4678], // Quito
  EGY: [30.0444, 31.2357], // Cairo
  ERI: [15.3229, 38.9251], // Asmara
  ESP: [40.4168, -3.7038], // Madrid
  EST: [59.437, 24.7536], // Tallinn
  ETH: [8.9806, 38.7578], // Addis Ababa
  FIN: [60.1699, 24.9384], // Helsinki
  FJI: [-18.1416, 178.4419], // Suva
  FRA: [48.8566, 2.3522], // Paris
  FSM: [6.9147, 158.161], // Palikir
  GAB: [0.4162, 9.4673], // Libreville
  GBR: [51.5074, -0.1278], // London
  GEO: [41.7151, 44.8271], // Tbilisi
  GHA: [5.6037, -0.187], // Accra
  GIN: [9.6412, -13.5784], // Conakry
  GMB: [13.4549, -16.579], // Banjul
  GNB: [11.8817, -15.6178], // Bissau
  GNQ: [3.7504, 8.7371], // Malabo
  GRC: [37.9838, 23.7275], // Athens
  GRD: [12.0561, -61.7488], // St. George's
  GTM: [14.6349, -90.5069], // Guatemala City
  GUY: [6.8013, -58.1551], // Georgetown
  HND: [14.0723, -87.1921], // Tegucigalpa
  HRV: [45.815, 15.9819], // Zagreb
  HTI: [18.5944, -72.3074], // Port-au-Prince
  HUN: [47.4979, 19.0402], // Budapest
  IDN: [-6.2088, 106.8456], // Jakarta
  IND: [28.6139, 77.209], // New Delhi
  IRL: [53.3498, -6.2603], // Dublin
  IRN: [35.6892, 51.389], // Tehran
  IRQ: [33.3152, 44.3661], // Baghdad
  ISL: [64.1466, -21.9426], // Reykjavik
  ISR: [31.7683, 35.2137], // Jerusalem
  ITA: [41.9028, 12.4964], // Rome
  JAM: [17.9712, -76.7936], // Kingston
  JOR: [31.9454, 35.9284], // Amman
  JPN: [35.6762, 139.6503], // Tokyo
  KAZ: [51.1694, 71.4491], // Astana
  KEN: [-1.2921, 36.8219], // Nairobi
  KGZ: [42.8746, 74.5698], // Bishkek
  KHM: [11.5564, 104.9282], // Phnom Penh
  KIR: [1.329, 172.979], // Tarawa
  KNA: [17.3026, -62.7177], // Basseterre
  KOR: [37.5665, 126.978], // Seoul
  KWT: [29.3759, 47.9774], // Kuwait City
  LAO: [17.9757, 102.6331], // Vientiane
  LBN: [33.8938, 35.5018], // Beirut
  LBR: [6.3156, -10.8074], // Monrovia
  LBY: [32.8872, 13.1913], // Tripoli
  LCA: [14.0101, -60.9875], // Castries
  LIE: [47.141, 9.5209], // Vaduz
  LKA: [6.8941, 79.9025], // Sri Jayawardenepura Kotte
  LSO: [-29.3151, 27.4869], // Maseru
  LTU: [54.6872, 25.2797], // Vilnius
  LUX: [49.6116, 6.1319], // Luxembourg
  LVA: [56.9496, 24.1052], // Riga
  MAR: [34.0209, -6.8416], // Rabat
  MCO: [43.7384, 7.4246], // Monaco
  MDA: [47.0105, 28.8638], // Chisinau
  MDG: [-18.8792, 47.5079], // Antananarivo
  MDV: [4.1755, 73.5093], // Male
  MEX: [19.4326, -99.1332], // Mexico City
  MHL: [7.1315, 171.1845], // Majuro
  MKD: [41.9981, 21.4254], // Skopje
  MLI: [12.6392, -8.0029], // Bamako
  MLT: [35.8989, 14.5146], // Valletta
  MMR: [19.7633, 96.0785], // Naypyidaw
  MNE: [42.4304, 19.2594], // Podgorica
  MNG: [47.8864, 106.9057], // Ulaanbaatar
  MOZ: [-25.9692, 32.5732], // Maputo
  MRT: [18.0735, -15.9582], // Nouakchott
  MUS: [-20.1609, 57.5012], // Port Louis
  MWI: [-13.9626, 33.7741], // Lilongwe
  MYS: [3.139, 101.6869], // Kuala Lumpur
  NAM: [-22.5609, 17.0658], // Windhoek
  NER: [13.5116, 2.1254], // Niamey
  NGA: [9.0765, 7.3986], // Abuja
  NIC: [12.1149, -86.2362], // Managua
  NLD: [52.3676, 4.9041], // Amsterdam
  NOR: [59.9139, 10.7522], // Oslo
  NPL: [27.7172, 85.324], // Kathmandu
  NRU: [-0.5477, 166.9209], // Yaren
  NZL: [-41.2865, 174.7762], // Wellington
  OMN: [23.588, 58.3829], // Muscat
  PAK: [33.6844, 73.0479], // Islamabad
  PAN: [8.9824, -79.5199], // Panama City
  PER: [-12.0464, -77.0428], // Lima
  PHL: [14.5995, 120.9842], // Manila
  PLW: [7.5004, 134.6242], // Ngerulmud
  PNG: [-9.4438, 147.1803], // Port Moresby
  POL: [52.2297, 21.0122], // Warsaw
  PRK: [39.0392, 125.7625], // Pyongyang
  PRT: [38.7223, -9.1393], // Lisbon
  PRY: [-25.2637, -57.5759], // Asuncion
  PSE: [31.9038, 35.2034], // Ramallah
  QAT: [25.2854, 51.531], // Doha
  ROU: [44.4268, 26.1025], // Bucharest
  RUS: [55.7558, 37.6173], // Moscow
  RWA: [-1.9441, 30.0619], // Kigali
  SAU: [24.7136, 46.6753], // Riyadh
  SDN: [15.5007, 32.5599], // Khartoum
  SEN: [14.7167, -17.4677], // Dakar
  SGP: [1.3521, 103.8198], // Singapore
  SLB: [-9.4456, 159.9729], // Honiara
  SLE: [8.4657, -13.2317], // Freetown
  SLV: [13.6929, -89.2182], // San Salvador
  SMR: [43.9424, 12.4578], // San Marino
  SOM: [2.0469, 45.3182], // Mogadishu
  SRB: [44.7866, 20.4489], // Belgrade
  SSD: [4.8594, 31.5713], // Juba
  STP: [0.3365, 6.7273], // Sao Tome
  SUR: [5.852, -55.2038], // Paramaribo
  SVK: [48.1486, 17.1077], // Bratislava
  SVN: [46.0569, 14.5058], // Ljubljana
  SWE: [59.3293, 18.0686], // Stockholm
  SWZ: [-26.3054, 31.1367], // Mbabane
  SYC: [-4.6191, 55.4513], // Victoria
  SYR: [33.5138, 36.2765], // Damascus
  TCD: [12.1348, 15.0557], // N'Djamena
  TGO: [6.1319, 1.2228], // Lome
  THA: [13.7563, 100.5018], // Bangkok
  TJK: [38.5598, 68.787], // Dushanbe
  TKM: [37.9601, 58.3261], // Ashgabat
  TLS: [-8.5569, 125.5603], // Dili
  TON: [-21.1394, -175.2018], // Nuku'alofa
  TTO: [10.6549, -61.5019], // Port of Spain
  TUN: [36.8065, 10.1815], // Tunis
  TUR: [39.9334, 32.8597], // Ankara
  TUV: [-8.5211, 179.1962], // Funafuti
  TWN: [25.033, 121.5654], // Taipei
  TZA: [-6.163, 35.7516], // Dodoma
  UGA: [0.3476, 32.5825], // Kampala
  UKR: [50.4501, 30.5234], // Kyiv
  URY: [-34.9011, -56.1645], // Montevideo
  USA: [38.9072, -77.0369], // Washington, D.C.
  UZB: [41.2995, 69.2401], // Tashkent
  VAT: [41.9029, 12.4534], // Vatican City
  VCT: [13.1579, -61.2248], // Kingstown
  VEN: [10.4806, -66.9036], // Caracas
  VNM: [21.0285, 105.8542], // Hanoi
  VUT: [-17.7333, 168.3273], // Port Vila
  WSM: [-13.8507, -171.7514], // Apia
  YEM: [15.3694, 44.191], // Sana'a
  ZAF: [-25.7479, 28.2293], // Pretoria
  ZMB: [-15.3875, 28.3228], // Lusaka
  ZWE: [-17.8252, 31.0335], // Harare
};
