// ====================================================================
// Congo River Interactive Map - Geographic Data
// All coordinates are [latitude, longitude] format
// ====================================================================

export interface RiverSection {
  id: string;
  name: string;
  coordinates: [number, number][];
  navigable: boolean;
  description: string;
  distanceKm: number;
  type: 'ocean-access' | 'lower-congo' | 'livingstone-falls' | 'pool-malebo' | 'middle-congo' | 'stanley-falls' | 'upper-congo' | 'lualaba';
}

export interface RailwayBypass {
  id: string;
  name: string;
  coordinates: [number, number][];
  bypassedSectionId: string;
  lengthKm: number;
  gauge: string;
  status: 'operational' | 'partially-operational' | 'disused';
  yearBuilt: number;
  description: string;
  reasonNonNavigable: string;
  keyInfrastructure: string[];
  citiesServed: string[];
}

export interface KeyCity {
  id: string;
  name: string;
  coordinates: [number, number];
  population: string;
  country: 'DRC' | 'Congo' | 'Angola';
  importance: string;
  description: string;
  riverBank: 'left' | 'right' | 'both';
  isCapital: boolean;
  hasPort: boolean;
  hasRailway: boolean;
}

// ====================================================================
// RIVER SECTIONS - From Atlantic Ocean to Source
// ====================================================================

export const riverSections: RiverSection[] = [
  {
    id: 'ocean-access',
    name: 'Ocean Access Channel',
    coordinates: [
      [-6.030, 12.350], // Atlantic mouth near Banana
      [-5.980, 12.400],
      [-5.920, 12.450],
      [-5.870, 12.530],
      [-5.850, 12.620], // Near Boma
      [-5.847, 12.750],
      [-5.850, 12.900],
      [-5.848, 13.050], // Boma
    ],
    navigable: true,
    description: 'The lowermost stretch of the Congo River from the Atlantic Ocean to Boma is navigable by ocean-going vessels. This 140 km segment allows ships of up to 10,000 tons to reach the port of Boma, making it a critical gateway for maritime trade into the heart of Africa. The river here is wide and deep, with depths exceeding 20 meters in the main channel.',
    distanceKm: 140,
    type: 'ocean-access',
  },
  {
    id: 'lower-congo',
    name: 'Lower Congo (Boma to Matadi)',
    coordinates: [
      [-5.848, 13.050], // Boma
      [-5.840, 13.150],
      [-5.830, 13.250],
      [-5.820, 13.350],
      [-5.817, 13.467], // Matadi
    ],
    navigable: true,
    description: 'The stretch from Boma to Matadi is navigable by smaller ocean-going vessels and river barges. Matadi, situated at the head of ocean navigation, hosts the most important seaport of the Democratic Republic of Congo. The port handles the majority of the country\'s imports and exports, including copper, cobalt, and other minerals from the Katanga region.',
    distanceKm: 60,
    type: 'lower-congo',
  },
  {
    id: 'livingstone-falls',
    name: 'Livingstone Falls (Inga Falls)',
    coordinates: [
      [-5.817, 13.467], // Matadi
      [-5.780, 13.550],
      [-5.700, 13.650],
      [-5.620, 13.750],
      [-5.530, 13.830],
      [-5.450, 13.920], // Near Inga Dam
      [-5.350, 14.050],
      [-5.200, 14.200],
      [-5.050, 14.400],
      [-4.900, 14.600],
      [-4.750, 14.750],
      [-4.600, 14.900],
      [-4.500, 15.000],
      [-4.420, 15.100],
      [-4.350, 15.200],
      [-4.325, 15.317], // Kinshasa / Pool Malebo
    ],
    navigable: false,
    description: 'The Livingstone Falls (also called the Inga Falls section) is a 350 km stretch of the Congo River between Matadi and Kinshasa that drops approximately 270 meters through a series of 32 cataracts and rapids. This is one of the most formidable barriers to navigation in Africa. The river here rushes through narrow gorges with velocities exceeding 30 km/h, creating whirlpools and standing waves that make any boat passage impossible. The Inga Falls alone drop 96 meters over just 15 km, representing enormous hydroelectric potential — the Grand Inga Dam project, if fully realized, could generate up to 39,000 MW, making it the largest hydroelectric complex in the world.',
    distanceKm: 350,
    type: 'livingstone-falls',
  },
  {
    id: 'pool-malebo',
    name: 'Pool Malebo (Stanley Pool)',
    coordinates: [
      [-4.325, 15.317], // Kinshasa
      [-4.300, 15.350],
      [-4.280, 15.400],
      [-4.265, 15.450],
      [-4.250, 15.500],
      [-4.230, 15.550],
      [-4.210, 15.500],
      [-4.200, 15.450],
      [-4.190, 15.400],
      [-4.200, 15.350],
      [-4.210, 15.300],
      [-4.200, 15.250],
      [-4.150, 15.200],
    ],
    navigable: true,
    description: 'Pool Malebo (formerly Stanley Pool) is a lake-like widening of the Congo River, approximately 35 km long and 23 km wide. It serves as a natural inland harbor and marks the boundary between the navigable lower and middle sections. The pool is shared by both Kinshasa (DRC) and Brazzaville (Republic of Congo), making it a unique international waterway. Its calm, deep waters allow large river vessels to navigate freely, and it hosts several ports on both banks.',
    distanceKm: 35,
    type: 'pool-malebo',
  },
  {
    id: 'middle-congo',
    name: 'Middle Congo (Kinshasa to Kisangani)',
    coordinates: [
      [-4.150, 15.200], // End of Pool Malebo
      [-4.000, 15.500],
      [-3.800, 15.900],
      [-3.500, 16.300],
      [-3.200, 16.700],
      [-2.900, 17.000],
      [-2.600, 17.300],
      [-2.300, 17.500],
      [-2.000, 17.800],
      [-1.700, 18.000],
      [-1.400, 18.200],
      [-1.100, 18.400],
      [-0.800, 18.600],
      [-0.600, 18.800],
      [-0.400, 19.000],
      [-0.200, 19.300],
      [-0.050, 19.600],
      [0.050, 19.900],
      [0.050, 20.200],
      [-0.050, 20.500],
      [-0.100, 20.800],
      [-0.150, 21.200],
      [-0.200, 21.600],
      [-0.250, 22.000],
      [-0.300, 22.400],
      [-0.350, 22.800],
      [-0.400, 23.200],
      [-0.450, 23.600],
      [-0.480, 24.000],
      [-0.500, 24.400],
      [-0.510, 24.800],
      [-0.520, 25.200], // Kisangani
    ],
    navigable: true,
    description: 'The Middle Congo is the longest navigable stretch of the river, spanning approximately 1,700 km from the end of Pool Malebo to Kisangani. This section is the commercial artery of the Congo Basin, carrying goods and passengers between the capital and the interior. The river here is wide and deep, with depths of 10-30 meters in the main channel, allowing large river barges of up to 1,500 tons. Major ports along this route include Mbandaka, which serves as a hub for the Equateur province. The journey from Kinshasa to Kisangani by river barge typically takes 7-10 days downstream and 14-21 days upstream.',
    distanceKm: 1700,
    type: 'middle-congo',
  },
  {
    id: 'stanley-falls',
    name: 'Stanley Falls (Wagenia Falls)',
    coordinates: [
      [-0.520, 25.200], // Kisangani
      [-0.450, 25.400],
      [-0.400, 25.600],
      [-0.350, 25.800], // Ubundu
    ],
    navigable: false,
    description: 'The Stanley Falls section (also known as Wagenia Falls or Kisangani Rapids) consists of seven cataracts spanning approximately 100 km between Kisangani and Ubundu. The falls drop about 60 meters over this distance, with individual cataracts reaching heights of 3-5 meters. The Wagenia fishermen are famous for their traditional fishing technique of placing baskets in the rushing rapids. These falls completely block river navigation, requiring all cargo to be unloaded at Kisangani and transported by rail to Ubundu, or vice versa.',
    distanceKm: 100,
    type: 'stanley-falls',
  },
  {
    id: 'upper-congo',
    name: 'Upper Congo (Ubundu to Kindu)',
    coordinates: [
      [-0.350, 25.800], // Ubundu
      [-0.500, 25.900],
      [-0.700, 25.950],
      [-0.900, 26.000],
      [-1.100, 26.050],
      [-1.300, 26.000],
      [-1.500, 25.980],
      [-1.700, 25.960],
      [-1.900, 25.940],
      [-2.100, 25.930],
      [-2.300, 25.920],
      [-2.500, 25.917],
      [-2.700, 25.920],
      [-2.950, 25.917], // Kindu
    ],
    navigable: true,
    description: 'The Upper Congo from Ubundu to Kindu is navigable by smaller river vessels. This 400 km stretch runs through increasingly hilly terrain as the river gains elevation toward the Katanga plateau. The channel here is narrower than the Middle Congo, with depths of 3-8 meters, restricting navigation to smaller barges of up to 300 tons. Kindu serves as the terminus of the upper river navigation and a major transshipment point where goods are transferred between river and rail transport.',
    distanceKm: 400,
    type: 'upper-congo',
  },
  {
    id: 'lualaba-rapids',
    name: 'Lualaba Rapids (Kindu to Kongolo)',
    coordinates: [
      [-2.950, 25.917], // Kindu
      [-3.200, 26.100],
      [-3.500, 26.300],
      [-3.800, 26.500],
      [-4.000, 26.600],
      [-4.200, 26.700],
      [-4.500, 26.800],
      [-4.800, 26.900],
      [-5.000, 27.000], // Kongolo
    ],
    navigable: false,
    description: 'Between Kindu and Kongolo, the river (here called the Lualaba) descends through a series of rapids and cataracts known as the Lualaba Rapids. This approximately 400 km stretch drops about 200 meters, creating numerous rapids and waterfalls that make navigation impossible. The river cuts through the rugged terrain of the Maniema and Tanganyika provinces, with the landscape becoming increasingly mountainous. The steep gradient and narrow gorges create water velocities that are far too dangerous for any vessel.',
    distanceKm: 400,
    type: 'lualaba',
  },
  {
    id: 'lualaba-kongolo-bukama',
    name: 'Lualaba (Kongolo to Bukama)',
    coordinates: [
      [-5.000, 27.000], // Kongolo
      [-5.200, 27.200],
      [-5.400, 27.350],
      [-5.600, 27.450],
      [-5.800, 27.500],
      [-6.000, 27.550], // Kabalo
      [-6.200, 27.500],
      [-6.400, 27.400],
      [-6.600, 27.300],
      [-6.800, 27.200],
      [-7.000, 27.100],
      [-7.200, 27.000],
      [-7.400, 26.950],
      [-7.600, 26.900],
      [-7.800, 26.880],
      [-8.000, 26.870],
      [-8.200, 26.860],
      [-8.400, 26.850],
      [-8.600, 26.850],
      [-8.730, 26.880], // Bukama
    ],
    navigable: true,
    description: 'The section of the Lualaba between Kongolo and Bukama is navigable by smaller vessels. This stretch runs through the Katanga region and is approximately 640 km long. Navigation is seasonal and limited to vessels drawing less than 2 meters, as water levels fluctuate significantly between the wet and dry seasons. The river here is bordered by miombo woodland and serves as a vital transport corridor for the mineral-rich Katanga province, connecting to the railway network at Bukama.',
    distanceKm: 640,
    type: 'upper-congo',
  },
];

// ====================================================================
// RAILWAY BYPASSES
// ====================================================================

export const railwayBypasses: RailwayBypass[] = [
  {
    id: 'cfmk',
    name: 'Matadi-Kinshasa Railway (CFMK)',
    coordinates: [
      [-5.817, 13.467], // Matadi
      [-5.800, 13.550],
      [-5.720, 13.700],
      [-5.600, 13.900],
      [-5.400, 14.100],
      [-5.200, 14.300],
      [-5.000, 14.500],
      [-4.800, 14.700],
      [-4.600, 14.900],
      [-4.450, 15.050],
      [-4.325, 15.317], // Kinshasa
    ],
    bypassedSectionId: 'livingstone-falls',
    lengthKm: 366,
    gauge: '1,067 mm (Cape gauge)',
    status: 'operational',
    yearBuilt: 1898,
    description: 'The Chemin de Fer Matadi-Kinshasa (CFMK) is a 366 km railway line that bypasses the Livingstone Falls section of the Congo River. Originally built between 1890 and 1898 under the direction of King Leopold II of Belgium, it was one of the most ambitious engineering projects in colonial Africa. The railway climbs from near sea level at Matadi to approximately 300 meters at Kinshasa, navigating through rugged terrain with numerous bridges, tunnels, and cuttings. It remains the only practical way to transport goods between the ocean port of Matadi and the inland capital of Kinshasa.',
    reasonNonNavigable: 'The Livingstone Falls section drops 270 meters over 350 km through 32 cataracts and rapids. Water velocities exceed 30 km/h, with whirlpools, standing waves, and extreme turbulence making navigation completely impossible. The Inga Falls alone drop 96 meters over just 15 km. No vessel — not even the most modern — can navigate these waters safely.',
    keyInfrastructure: [
      'Matadi Port — main ocean port of DRC',
      'Inga Dam Complex — hydroelectric power (1,775 MW operational)',
      'Grand Inga Project site — potential 39,000 MW',
      'Kinshasa Central Station — rail hub',
      'Multiple steel bridges and tunnels',
    ],
    citiesServed: ['Matadi', 'Inga', 'Kinshasa'],
  },
  {
    id: 'kisangani-ubundu',
    name: 'Kisangani-Ubundu Railway',
    coordinates: [
      [-0.520, 25.200], // Kisangani
      [-0.480, 25.300],
      [-0.430, 25.450],
      [-0.380, 25.600],
      [-0.350, 25.800], // Ubundu
    ],
    bypassedSectionId: 'stanley-falls',
    lengthKm: 125,
    gauge: '1,067 mm (Cape gauge)',
    status: 'partially-operational',
    yearBuilt: 1906,
    description: 'The Kisangani-Ubundu Railway is a 125 km line that bypasses the Stanley Falls (Wagenia Falls) section of the Congo River. Built during the colonial period, this railway enables the transfer of goods between the navigable Middle Congo (below Kisangani) and the Upper Congo (above Ubundu). The line has suffered from years of neglect and conflict, and is currently only partially operational, with some sections requiring rehabilitation. When fully functional, it forms a critical link in the river-rail transport chain that connects Kinshasa to the eastern interior.',
    reasonNonNavigable: 'The Stanley Falls consist of seven major cataracts dropping approximately 60 meters over 100 km. Individual falls reach heights of 3-5 meters with powerful cascading water. The rapids are so intense that the local Wagenia people have developed a unique fishing technique using baskets placed directly in the rushing water — a testament to the extreme water forces that make any boat passage impossible.',
    keyInfrastructure: [
      'Kisangani River Port — terminus of Middle Congo navigation',
      'Ubundu River Port — start of Upper Congo navigation',
      'Wagenia Falls viewpoint — cultural heritage site',
      'Transshipment facilities at both terminals',
    ],
    citiesServed: ['Kisangani', 'Ubundu'],
  },
  {
    id: 'kindu-kalemie',
    name: 'Kindu-Kalemie Railway (via Kabalo)',
    coordinates: [
      [-2.950, 25.917], // Kindu
      [-3.100, 26.050],
      [-3.300, 26.200],
      [-3.500, 26.350],
      [-3.800, 26.550],
      [-4.100, 26.700],
      [-4.400, 26.800],
      [-4.700, 26.900],
      [-5.000, 27.000], // Kongolo
      [-5.200, 27.200],
      [-5.400, 27.350],
      [-5.600, 27.450],
      [-5.800, 27.500],
      [-6.000, 27.550], // Kabalo
      [-6.100, 27.600],
      [-6.200, 27.800],
      [-6.300, 28.000],
      [-6.500, 28.300],
      [-6.700, 28.600],
      [-6.900, 28.800],
      [-7.100, 29.000],
      [-7.200, 29.100], // Kalemie (on Lake Tanganyika)
    ],
    bypassedSectionId: 'lualaba-rapids',
    lengthKm: 650,
    gauge: '1,067 mm (Cape gauge)',
    status: 'partially-operational',
    yearBuilt: 1910,
    description: 'The Kindu-Kalemie Railway (also known as the railway du Grand Lacs) runs approximately 650 km from Kindu on the Upper Congo to Kalemie on the shores of Lake Tanganyika, passing through Kongolo and Kabalo. This railway bypasses the non-navigable Lualaba Rapids section between Kindu and Kongolo, and provides a connection between river transport and the lake navigation system. At Kalemie, goods can be loaded onto lake vessels that serve ports in Tanzania, Burundi, and Zambia. The line has been severely damaged during decades of conflict and is only partially operational, with rehabilitation efforts ongoing.',
    reasonNonNavigable: 'The Lualaba Rapids between Kindu and Kongolo drop approximately 200 meters over 400 km through a series of rapids and waterfalls. The river cuts through increasingly mountainous terrain with narrow gorges, steep gradients, and extreme water velocities. The combination of rapids, waterfalls, and narrow rocky channels creates conditions that are completely impassable for any vessel, regardless of size or power.',
    keyInfrastructure: [
      'Kindu River Port — terminus of Upper Congo navigation',
      'Kongolo Station — junction point',
      'Kabalo Junction — connection to northern branch',
      'Kalemie Lake Port — gateway to Lake Tanganyika shipping',
      'Lake Tanganyika ferry services to Tanzania & Burundi',
    ],
    citiesServed: ['Kindu', 'Kongolo', 'Kabalo', 'Kalemie'],
  },
  {
    id: 'bukama-likasi',
    name: 'Bukama-Likasi Railway (Katanga Line)',
    coordinates: [
      [-8.730, 26.880], // Bukama
      [-9.000, 26.800],
      [-9.300, 26.700],
      [-9.600, 26.600],
      [-9.900, 26.500],
      [-10.200, 26.400],
      [-10.500, 26.300],
      [-10.700, 26.100],
      [-10.800, 25.900],
      [-10.950, 25.800],
      [-11.000, 25.600], // Likasi
    ],
    bypassedSectionId: 'lualaba-rapids',
    lengthKm: 450,
    gauge: '1,067 mm (Cape gauge)',
    status: 'operational',
    yearBuilt: 1910,
    description: 'The Bukama-Likasi Railway connects the navigable head of the Lualaba at Bukama to the mineral-rich Katanga copper belt around Likasi and Lubumbashi. This approximately 450 km line is part of the larger Katanga railway network that links the copper and cobalt mines to export routes. The railway runs through the southern highlands of Katanga, ascending from the river valley at Bukama (elevation ~600m) to the mining plateau at Likasi (elevation ~1,300m). It is a critical link in the supply chain for one of the world\'s most important sources of copper and cobalt.',
    reasonNonNavigable: 'Upstream from Bukama, the Lualaba and its tributaries are either too shallow, too rapid, or too seasonal for commercial navigation. The river system in the Katanga highlands consists of small streams and marshy lakes that cannot accommodate even small river vessels. The terrain rises steeply from the Lualaba valley to the Katanga plateau, making the river increasingly unnavigable as it approaches its sources.',
    keyInfrastructure: [
      'Bukama River Port — head of Lualaba navigation',
      'Likasi Smelter — copper and cobalt processing',
      'Kolwezi mining complex — major cobalt producer',
      'Lubumbashi — DRC\'s second-largest city',
      'Connection to Zambia Railways at Sakania',
    ],
    citiesServed: ['Bukama', 'Kamina', 'Likasi', 'Lubumbashi'],
  },
];

// ====================================================================
// KEY CITIES
// ====================================================================

export const keyCities: KeyCity[] = [
  {
    id: 'banana',
    name: 'Banana',
    coordinates: [-6.030, 12.350],
    population: '~5,000',
    country: 'DRC',
    importance: 'River mouth — Atlantic Ocean gateway',
    description: 'Banana is a small town at the mouth of the Congo River where it meets the Atlantic Ocean. It serves as the maritime entry point to the Congo River system. Despite its small size, it is strategically important as the only deep-water anchorage at the river mouth.',
    riverBank: 'left',
    isCapital: false,
    hasPort: true,
    hasRailway: false,
  },
  {
    id: 'boma',
    name: 'Boma',
    coordinates: [-5.848, 13.050],
    population: '~350,000',
    country: 'DRC',
    importance: 'First major river port accessible to ocean vessels',
    description: 'Boma was the capital of the Congo Free State from 1886 to 1926 and remains an important river port. Ocean-going vessels of up to 10,000 tons can reach Boma, making it the first major transshipment point for goods moving between the Atlantic and the interior.',
    riverBank: 'right',
    isCapital: false,
    hasPort: true,
    hasRailway: false,
  },
  {
    id: 'matadi',
    name: 'Matadi',
    coordinates: [-5.817, 13.467],
    population: '~300,000',
    country: 'DRC',
    importance: 'Head of ocean navigation — terminus of Matadi-Kinshasa Railway',
    description: 'Matadi is the most important seaport of the DRC, located at the head of ocean navigation on the Congo River. The name "Matadi" means "stones" in Kikongo, referring to the rocky terrain. The port handles the majority of DRC\'s international trade, with container facilities and bulk cargo terminals. It is the western terminus of the Matadi-Kinshasa Railway (CFMK), which bypasses the Livingstone Falls to connect with the capital.',
    riverBank: 'left',
    isCapital: false,
    hasPort: true,
    hasRailway: true,
  },
  {
    id: 'inga',
    name: 'Inga (Dam Complex)',
    coordinates: [-5.450, 13.920],
    population: '~15,000',
    country: 'DRC',
    importance: 'Major hydroelectric complex — potential world\'s largest dam',
    description: 'The Inga Dam complex is located on the Livingstone Falls section and currently generates 1,775 MW of hydroelectric power from Inga I and Inga II dams. The planned Grand Inga project could generate up to 39,000 MW — more than three times the output of China\'s Three Gorges Dam — making it potentially the world\'s largest hydroelectric installation.',
    riverBank: 'right',
    isCapital: false,
    hasPort: false,
    hasRailway: true,
  },
  {
    id: 'kinshasa',
    name: 'Kinshasa',
    coordinates: [-4.325, 15.317],
    population: '~17,000,000',
    country: 'DRC',
    importance: 'Capital of DRC — largest city in Central Africa',
    description: 'Kinshasa is the capital and largest city of the Democratic Republic of Congo, with a metropolitan population exceeding 17 million. Located on the southern bank of Pool Malebo, it is the eastern terminus of the Matadi-Kinshasa Railway and the starting point of the navigable Middle Congo. The city\'s river port (Port of Kinshasa) is one of the busiest inland ports in Africa, handling millions of tons of cargo annually. Kinshasa faces Brazzaville across the Congo River, forming the world\'s closest pair of national capitals.',
    riverBank: 'left',
    isCapital: true,
    hasPort: true,
    hasRailway: true,
  },
  {
    id: 'brazzaville',
    name: 'Brazzaville',
    coordinates: [-4.265, 15.450],
    population: '~2,000,000',
    country: 'Congo',
    importance: 'Capital of Republic of Congo',
    description: 'Brazzaville is the capital and largest city of the Republic of Congo, situated on the northern bank of Pool Malebo directly across from Kinshasa. The two capitals are just 3 km apart at their closest point, making them the world\'s closest pair of national capitals (excluding Rome/Vatican City). Brazzaville\'s river port connects to the Congo-Océan Railway, which runs 510 km to the Atlantic port of Pointe-Noire.',
    riverBank: 'right',
    isCapital: true,
    hasPort: true,
    hasRailway: true,
  },
  {
    id: 'mbandaka',
    name: 'Mbandaka',
    coordinates: [-0.050, 18.267],
    population: '~350,000',
    country: 'DRC',
    importance: 'Major river port on Middle Congo — Equateur Province capital',
    description: 'Mbandaka is the capital of Équateur Province and a major river port on the Middle Congo. Located near the confluence of the Congo and Ruki rivers, it serves as a commercial hub for the surrounding rainforest region. The town is known for its proximity to the Lac Ntumba (Lake Tumba) and as a center for research on the Congo Basin ecosystem.',
    riverBank: 'right',
    isCapital: false,
    hasPort: true,
    hasRailway: false,
  },
  {
    id: 'kisangani',
    name: 'Kisangani',
    coordinates: [-0.520, 25.200],
    population: '~1,200,000',
    country: 'DRC',
    importance: 'Terminus of Middle Congo navigation — eastern terminus of Kisangani-Ubundu Railway',
    description: 'Kisangani (formerly Stanleyville) is the third-largest city in the DRC and the terminus of the navigable Middle Congo. It sits at the junction where the river ceases to be navigable due to the Stanley Falls downstream. The city is the western terminus of the Kisangani-Ubundu Railway and a major transshipment point where goods are transferred between river barges and rail. Kisangani is also a center for the timber and agricultural trade of the eastern Congo Basin.',
    riverBank: 'both',
    isCapital: false,
    hasPort: true,
    hasRailway: true,
  },
  {
    id: 'ubundu',
    name: 'Ubundu',
    coordinates: [-0.350, 25.800],
    population: '~50,000',
    country: 'DRC',
    importance: 'Eastern terminus of Kisangani-Ubundu Railway — start of Upper Congo navigation',
    description: 'Ubundu (formerly Ponthierville) is a small but strategically important town at the eastern end of the Stanley Falls. It marks the start of the navigable Upper Congo and is the eastern terminus of the Kisangani-Ubundu Railway. All cargo moving between the Middle and Upper Congo must be transshipped here, making it a critical logistics hub despite its modest size.',
    riverBank: 'right',
    isCapital: false,
    hasPort: true,
    hasRailway: true,
  },
  {
    id: 'kindu',
    name: 'Kindu',
    coordinates: [-2.950, 25.917],
    population: '~200,000',
    country: 'DRC',
    importance: 'Terminus of Upper Congo navigation — railway junction',
    description: 'Kindu is the capital of Maniema Province and the terminus of navigation on the Upper Congo. It is a key railway junction, with lines connecting to Kalemie on Lake Tanganyika and to the mineral-rich Katanga region. The town serves as a transshipment point where river cargo is transferred to rail for transport south and east.',
    riverBank: 'right',
    isCapital: false,
    hasPort: true,
    hasRailway: true,
  },
  {
    id: 'kongolo',
    name: 'Kongolo',
    coordinates: [-5.000, 27.000],
    population: '~70,000',
    country: 'DRC',
    importance: 'Railway station on Kindu-Kalemie line — river crossing point',
    description: 'Kongolo is a town on the Lualaba River where the Kindu-Kalemie railway crosses the river via a major bridge. It serves as an important stop on the railway line and a local market center. The bridge at Kongolo is one of the most significant engineering structures on the line.',
    riverBank: 'left',
    isCapital: false,
    hasPort: false,
    hasRailway: true,
  },
  {
    id: 'kabalo',
    name: 'Kabalo',
    coordinates: [-6.000, 27.550],
    population: '~30,000',
    country: 'DRC',
    importance: 'Railway junction — Lualaba River crossing',
    description: 'Kabalo is a railway junction on the Kindu-Kalemie line where a branch line heads north toward the Katanga mining region. The town sits on the Lualaba River and features a major railway bridge. It is a logistical node for mineral exports from the surrounding region.',
    riverBank: 'left',
    isCapital: false,
    hasPort: false,
    hasRailway: true,
  },
  {
    id: 'bukama',
    name: 'Bukama',
    coordinates: [-8.730, 26.880],
    population: '~100,000',
    country: 'DRC',
    importance: 'Head of Lualaba navigation — railway terminus',
    description: 'Bukama sits at the head of navigation on the Lualaba River and is the terminus of the river transport from Kongolo. The town is a railway junction connecting to the Katanga mining centers of Likasi and Lubumbashi. It serves as a key transshipment point where river cargo from the north is transferred to rail for the journey south to the copper and cobalt mines.',
    riverBank: 'left',
    isCapital: false,
    hasPort: true,
    hasRailway: true,
  },
  {
    id: 'kalemie',
    name: 'Kalemie',
    coordinates: [-7.200, 29.100],
    population: '~150,000',
    country: 'DRC',
    importance: 'Lake Tanganyika port — railway terminus',
    description: 'Kalemie (formerly Albertville) is a port city on the western shore of Lake Tanganyika and the eastern terminus of the Kindu-Kalemie railway. The lake port connects the DRC to Tanzania, Burundi, and Zambia via lake ferries, making it a crucial international transport hub. The railway link from Kindu enables goods to flow between the Congo River system and the Great Lakes region.',
    riverBank: 'left',
    isCapital: false,
    hasPort: true,
    hasRailway: true,
  },
  {
    id: 'likasi',
    name: 'Likasi',
    coordinates: [-11.000, 25.600],
    population: '~500,000',
    country: 'DRC',
    importance: 'Major copper/cobalt processing center — railway hub',
    description: 'Likasi (formerly Jadotville) is a major mining and processing center in the Katanga copper belt. The city houses large copper and cobalt smelters and refineries, and is a key stop on the railway line from Bukama to Lubumbashi. Minerals processed here are exported via the railway network to ports in South Africa, Mozambique, or via the Congo River system.',
    riverBank: 'left',
    isCapital: false,
    hasPort: false,
    hasRailway: true,
  },
];

// ====================================================================
// COMBINED ALL DATA
// ====================================================================

export const congoRiverData = {
  riverSections,
  railwayBypasses,
  keyCities,
};

// Map center and zoom
export const mapConfig = {
  center: [-3.500, 20.500] as [number, number],
  zoom: 5,
  minZoom: 4,
  maxZoom: 12,
  bounds: [
    [-12.0, 11.0],
    [2.0, 31.0],
  ] as [[number, number], [number, number]],
};
