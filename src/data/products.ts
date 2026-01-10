import type { Product } from '@/types/product';

// Helper function to generate placehold.co URLs
function placeholder(name: string, width = 600, height = 450): string {
  const text = encodeURIComponent(name.replace(/\s+/g, '+'));
  return `https://placehold.co/${width}x${height}/1E1C1D/D4754B?text=${text}`;
}

export const products: Product[] = [
  // GNSS/RTK Receivers
  {
    slug: 'galaxy-g7',
    name: 'SOUTH Galaxy G7',
    category: 'gnss-rtk',
    shortDescription: 'Premium IMU-RTK GNSS receiver with advanced tilt compensation',
    description:
      'The SOUTH Galaxy G7 represents the pinnacle of GNSS technology, featuring integrated IMU for tilt compensation, multi-constellation tracking, and industry-leading accuracy. Perfect for demanding surveying applications requiring maximum precision and productivity.',
    keySpecs: [
      { label: 'RTK Accuracy', value: '8mm + 1ppm H / 15mm + 1ppm V' },
      { label: 'Channels', value: '1408 channels' },
      { label: 'Constellations', value: 'GPS, GLONASS, BeiDou, Galileo, QZSS, SBAS' },
      { label: 'Tilt Compensation', value: '60° with IMU' },
      { label: 'Battery Life', value: '16 hours' },
      { label: 'IP Rating', value: 'IP68' },
      { label: 'Weight', value: '1.15 kg' },
    ],
    highlights: [
      'Advanced IMU tilt compensation up to 60°',
      '1408-channel tracking for maximum satellite coverage',
      'Built-in 4G modem and WiFi',
      'e-Bubble for visual leveling assistance',
      'Hot-swappable dual batteries',
      'Web UI for remote configuration',
    ],
    images: [placeholder('Galaxy+G7+GNSS'), placeholder('Galaxy+G7+Kit')],
    downloads: [
      { type: 'brochure', name: 'Galaxy G7 Brochure', url: '/downloads/galaxy-g7-brochure.pdf' },
      { type: 'datasheet', name: 'Galaxy G7 Datasheet', url: '/downloads/galaxy-g7-datasheet.pdf' },
    ],
    relatedProducts: ['galaxy-g6', 's82t', 'h6'],
    featured: true,
  },
  {
    slug: 'galaxy-g6',
    name: 'SOUTH Galaxy G6',
    category: 'gnss-rtk',
    shortDescription: 'Professional GNSS receiver with IMU tilt compensation',
    description:
      'The SOUTH Galaxy G6 combines professional-grade accuracy with integrated IMU technology for efficient tilt measurements. A reliable choice for professional surveyors seeking productivity gains.',
    keySpecs: [
      { label: 'RTK Accuracy', value: '8mm + 1ppm H / 15mm + 1ppm V' },
      { label: 'Channels', value: '965 channels' },
      { label: 'Constellations', value: 'GPS, GLONASS, BeiDou, Galileo' },
      { label: 'Tilt Compensation', value: '45° with IMU' },
      { label: 'Battery Life', value: '14 hours' },
      { label: 'IP Rating', value: 'IP68' },
    ],
    highlights: [
      'IMU tilt compensation up to 45°',
      'Multi-constellation GNSS tracking',
      'Integrated 4G/3G modem',
      'Compact and rugged design',
      'Internal radio for UHF communication',
    ],
    images: [placeholder('Galaxy+G6+GNSS')],
    downloads: [
      { type: 'brochure', name: 'Galaxy G6 Brochure', url: '/downloads/galaxy-g6-brochure.pdf' },
    ],
    relatedProducts: ['galaxy-g7', 's82t', 'h6'],
    featured: false,
  },
  {
    slug: 's82t',
    name: 'SOUTH S82T',
    category: 'gnss-rtk',
    shortDescription: 'Cost-effective RTK GNSS receiver for everyday surveying',
    description:
      'The SOUTH S82T delivers professional RTK performance at an accessible price point. Ideal for surveying companies looking to expand their GNSS fleet without compromising on quality.',
    keySpecs: [
      { label: 'RTK Accuracy', value: '10mm + 1ppm H / 20mm + 1ppm V' },
      { label: 'Channels', value: '800 channels' },
      { label: 'Constellations', value: 'GPS, GLONASS, BeiDou, Galileo' },
      { label: 'Battery Life', value: '12 hours' },
      { label: 'IP Rating', value: 'IP67' },
      { label: 'Weight', value: '1.0 kg' },
    ],
    highlights: [
      'Excellent value for professional surveying',
      'Full multi-constellation support',
      'Built-in UHF radio modem',
      'Bluetooth and USB connectivity',
      'Rugged, reliable design',
    ],
    images: [placeholder('S82T+RTK')],
    downloads: [
      { type: 'brochure', name: 'S82T Brochure', url: '/downloads/s82t-brochure.pdf' },
    ],
    relatedProducts: ['galaxy-g6', 'h6'],
    featured: false,
  },

  // Total Stations
  {
    slug: 'n7',
    name: 'SOUTH N7',
    category: 'total-stations',
    shortDescription: 'Premium robotic total station with advanced tracking',
    description:
      'The SOUTH N7 is a flagship robotic total station featuring cutting-edge target tracking, high-precision EDM, and intuitive operation. Designed for the most demanding construction and surveying applications.',
    keySpecs: [
      { label: 'Angle Accuracy', value: '1"' },
      { label: 'Distance Accuracy', value: '1mm + 1ppm' },
      { label: 'Range (Prism)', value: '5000m' },
      { label: 'Range (Reflectorless)', value: '1000m' },
      { label: 'Tracking Speed', value: '45°/s' },
      { label: 'IP Rating', value: 'IP66' },
    ],
    highlights: [
      'Advanced automatic target recognition (ATR)',
      'Lock-on tracking at 45°/s',
      'Windows CE onboard operating system',
      'Large color touchscreen display',
      '5000m range with prism',
      'Built-in camera for visual documentation',
    ],
    images: [placeholder('N7+Robotic'), placeholder('N7+Total+Station')],
    downloads: [
      { type: 'brochure', name: 'N7 Brochure', url: '/downloads/n7-brochure.pdf' },
      { type: 'manual', name: 'N7 User Manual', url: '/downloads/n7-manual.pdf' },
    ],
    relatedProducts: ['n6', 'n40', 'h6'],
    featured: true,
  },
  {
    slug: 'n6',
    name: 'SOUTH N6',
    category: 'total-stations',
    shortDescription: 'Robotic total station with excellent price-performance ratio',
    description:
      'The SOUTH N6 offers robotic functionality at an accessible price point, making automated surveying achievable for more professionals. Combines reliability with advanced features.',
    keySpecs: [
      { label: 'Angle Accuracy', value: '2"' },
      { label: 'Distance Accuracy', value: '2mm + 2ppm' },
      { label: 'Range (Prism)', value: '3000m' },
      { label: 'Range (Reflectorless)', value: '600m' },
      { label: 'IP Rating', value: 'IP65' },
    ],
    highlights: [
      'Automatic target recognition',
      'Affordable robotic solution',
      'Color touchscreen interface',
      'Long battery life',
      'Compact design for easy transport',
    ],
    images: [placeholder('N6+Robotic')],
    downloads: [
      { type: 'brochure', name: 'N6 Brochure', url: '/downloads/n6-brochure.pdf' },
    ],
    relatedProducts: ['n7', 'n40'],
    featured: false,
  },
  {
    slug: 'n40',
    name: 'SOUTH N40',
    category: 'total-stations',
    shortDescription: 'Manual total station for reliable everyday measurements',
    description:
      'The SOUTH N40 is a dependable manual total station that delivers accurate measurements for standard surveying tasks. A trusted workhorse for surveyors who value simplicity and reliability.',
    keySpecs: [
      { label: 'Angle Accuracy', value: '2"' },
      { label: 'Distance Accuracy', value: '2mm + 2ppm' },
      { label: 'Range (Prism)', value: '2000m' },
      { label: 'Range (Reflectorless)', value: '400m' },
      { label: 'IP Rating', value: 'IP55' },
    ],
    highlights: [
      'Proven reliable performance',
      'Easy-to-use interface',
      'Excellent value for entry-level needs',
      'Laser plummet',
      'USB data transfer',
    ],
    images: [placeholder('N40+Station')],
    downloads: [
      { type: 'brochure', name: 'N40 Brochure', url: '/downloads/n40-brochure.pdf' },
    ],
    relatedProducts: ['n6', 'n7'],
    featured: false,
  },

  // Digital Levels
  {
    slug: 'dl-2003a',
    name: 'SOUTH DL-2003A',
    category: 'levels',
    shortDescription: 'High-precision digital level for demanding leveling tasks',
    description:
      'The SOUTH DL-2003A is a professional-grade digital level designed for high-precision leveling applications. Featuring advanced bar-code reading technology and extensive data storage.',
    keySpecs: [
      { label: 'Accuracy', value: '0.3mm per km double-run' },
      { label: 'Measuring Range', value: '1.6m - 100m' },
      { label: 'Measurement Time', value: '< 3 seconds' },
      { label: 'Data Storage', value: '10,000 points' },
      { label: 'IP Rating', value: 'IP54' },
    ],
    highlights: [
      'Sub-millimeter precision',
      'Electronic bar-code reading',
      'Large LCD display',
      'On-board data storage',
      'USB connectivity',
    ],
    images: [placeholder('DL-2003A+Level')],
    downloads: [
      { type: 'brochure', name: 'DL-2003A Brochure', url: '/downloads/dl-2003a-brochure.pdf' },
    ],
    relatedProducts: ['dl-2007'],
    featured: false,
  },
  {
    slug: 'dl-2007',
    name: 'SOUTH DL-2007',
    category: 'levels',
    shortDescription: 'Standard digital level for construction and surveying',
    description:
      'The SOUTH DL-2007 provides accurate digital leveling for construction sites and general surveying applications. Combines ease of use with reliable performance.',
    keySpecs: [
      { label: 'Accuracy', value: '0.7mm per km double-run' },
      { label: 'Measuring Range', value: '1.8m - 100m' },
      { label: 'Measurement Time', value: '< 4 seconds' },
      { label: 'Data Storage', value: '6,000 points' },
      { label: 'IP Rating', value: 'IP54' },
    ],
    highlights: [
      'Easy-to-use operation',
      'Reliable bar-code reading',
      'Construction-grade durability',
      'Internal memory',
      'Affordable digital leveling',
    ],
    images: [placeholder('DL-2007+Level')],
    downloads: [
      { type: 'brochure', name: 'DL-2007 Brochure', url: '/downloads/dl-2007-brochure.pdf' },
    ],
    relatedProducts: ['dl-2003a'],
    featured: false,
  },

  // Drones
  {
    slug: 'skyline-x9',
    name: 'SOUTH SkyLine X9',
    category: 'drones',
    shortDescription: 'Enterprise mapping drone with RTK positioning',
    description:
      'The SOUTH SkyLine X9 is an enterprise-grade mapping UAV featuring RTK/PPK positioning for centimeter-level accuracy. Designed for large-scale photogrammetry and mapping projects.',
    keySpecs: [
      { label: 'Flight Time', value: '55 minutes' },
      { label: 'Max Range', value: '15 km' },
      { label: 'Camera', value: '61MP Full-Frame' },
      { label: 'RTK Accuracy', value: '1cm + 1ppm' },
      { label: 'Wind Resistance', value: '12 m/s' },
      { label: 'Weight', value: '4.2 kg' },
    ],
    highlights: [
      'RTK/PPK GNSS for centimeter accuracy',
      '61MP full-frame sensor',
      '55-minute flight time',
      'Automated flight planning',
      'Obstacle avoidance system',
      'Enterprise-grade reliability',
    ],
    images: [placeholder('SkyLine+X9+Drone'), placeholder('X9+Mapping+UAV')],
    downloads: [
      { type: 'brochure', name: 'SkyLine X9 Brochure', url: '/downloads/skyline-x9-brochure.pdf' },
    ],
    relatedProducts: ['skyline-x5', 'lidar-air'],
    featured: true,
  },
  {
    slug: 'skyline-x5',
    name: 'SOUTH SkyLine X5',
    category: 'drones',
    shortDescription: 'Compact mapping drone for versatile surveying',
    description:
      'The SOUTH SkyLine X5 is a versatile mapping drone that balances portability with professional performance. Perfect for small to medium mapping projects and site documentation.',
    keySpecs: [
      { label: 'Flight Time', value: '42 minutes' },
      { label: 'Max Range', value: '10 km' },
      { label: 'Camera', value: '42MP APS-C' },
      { label: 'RTK Accuracy', value: '2cm + 1ppm' },
      { label: 'Weight', value: '2.8 kg' },
    ],
    highlights: [
      'Compact and portable design',
      'Professional 42MP camera',
      'RTK positioning option',
      'Easy to deploy and operate',
      'Great value for mapping',
    ],
    images: [placeholder('SkyLine+X5+Drone')],
    downloads: [
      { type: 'brochure', name: 'SkyLine X5 Brochure', url: '/downloads/skyline-x5-brochure.pdf' },
    ],
    relatedProducts: ['skyline-x9', 'lidar-air'],
    featured: false,
  },

  // LiDAR
  {
    slug: 'lidar-air',
    name: 'SOUTH LiDAR AIR 400',
    category: 'lidar',
    shortDescription: 'Airborne LiDAR system for drone integration',
    description:
      'The SOUTH LiDAR AIR 400 is a lightweight airborne LiDAR system designed for UAV integration. Delivers high-density point clouds for terrain modeling, forestry, and infrastructure surveys.',
    keySpecs: [
      { label: 'Points per Second', value: '400,000' },
      { label: 'Range', value: '250m' },
      { label: 'Accuracy', value: '2cm' },
      { label: 'Field of View', value: '70°' },
      { label: 'Weight', value: '1.8 kg' },
      { label: 'Returns', value: 'Up to 5' },
    ],
    highlights: [
      '400,000 points per second',
      'Multiple return detection',
      'Lightweight for drone mounting',
      'Integrated IMU and GNSS',
      'Real-time point cloud preview',
      'Vegetation penetration capability',
    ],
    images: [placeholder('LiDAR+AIR+400'), placeholder('Drone+LiDAR')],
    downloads: [
      { type: 'brochure', name: 'LiDAR AIR 400 Brochure', url: '/downloads/lidar-air-400-brochure.pdf' },
    ],
    relatedProducts: ['skyline-x9', 'slam-scanner'],
    featured: true,
  },
  {
    slug: 'slam-scanner',
    name: 'SOUTH SLAM Scanner',
    category: 'lidar',
    shortDescription: 'Handheld SLAM scanner for indoor and complex environments',
    description:
      'The SOUTH SLAM Scanner is a handheld mobile mapping solution that uses SLAM technology to create 3D point clouds in GPS-denied environments. Ideal for indoor mapping and complex structures.',
    keySpecs: [
      { label: 'Points per Second', value: '300,000' },
      { label: 'Range', value: '100m' },
      { label: 'Accuracy', value: '3cm' },
      { label: 'Weight', value: '1.2 kg' },
      { label: 'Battery Life', value: '4 hours' },
    ],
    highlights: [
      'SLAM-based positioning',
      'Works in GPS-denied areas',
      'Handheld operation',
      'Real-time visualization',
      'Color point clouds with camera',
    ],
    images: [placeholder('SLAM+Scanner')],
    downloads: [
      { type: 'brochure', name: 'SLAM Scanner Brochure', url: '/downloads/slam-scanner-brochure.pdf' },
    ],
    relatedProducts: ['lidar-air'],
    featured: false,
  },

  // Marine
  {
    slug: 'hydro-100',
    name: 'SOUTH HydroScan 100',
    category: 'marine',
    shortDescription: 'Single-beam echo sounder for bathymetric surveys',
    description:
      'The SOUTH HydroScan 100 is a professional single-beam echo sounder designed for hydrographic surveys, dredging operations, and underwater infrastructure inspection.',
    keySpecs: [
      { label: 'Depth Range', value: '0.2m - 300m' },
      { label: 'Accuracy', value: '1cm + 0.1% depth' },
      { label: 'Frequency', value: '200 kHz / 33 kHz' },
      { label: 'Beam Width', value: '8°' },
      { label: 'IP Rating', value: 'IP68' },
    ],
    highlights: [
      'Dual-frequency operation',
      'High-resolution depth measurement',
      'Integrated GNSS option',
      'Real-time data output',
      'Compatible with major hydrographic software',
    ],
    images: [placeholder('HydroScan+100')],
    downloads: [
      { type: 'brochure', name: 'HydroScan 100 Brochure', url: '/downloads/hydroscan-100-brochure.pdf' },
    ],
    relatedProducts: ['usv-200'],
    featured: false,
  },
  {
    slug: 'usv-200',
    name: 'SOUTH USV-200',
    category: 'marine',
    shortDescription: 'Unmanned surface vessel for autonomous surveys',
    description:
      'The SOUTH USV-200 is an unmanned surface vessel designed for autonomous bathymetric surveys. Combines GNSS positioning with echo sounding for efficient hydrographic data collection.',
    keySpecs: [
      { label: 'Length', value: '2.0m' },
      { label: 'Endurance', value: '8 hours' },
      { label: 'Speed', value: 'Up to 5 knots' },
      { label: 'Payload', value: '50 kg' },
      { label: 'Control Range', value: '2 km' },
    ],
    highlights: [
      'Autonomous survey missions',
      'Remote control operation',
      'Integrated echo sounder',
      'RTK GNSS positioning',
      'Collision avoidance system',
      'Easy deployment from shore',
    ],
    images: [placeholder('USV-200+Boat')],
    downloads: [
      { type: 'brochure', name: 'USV-200 Brochure', url: '/downloads/usv-200-brochure.pdf' },
    ],
    relatedProducts: ['hydro-100'],
    featured: false,
  },

  // Monitoring
  {
    slug: 'gm-5',
    name: 'SOUTH GM-5 GNSS Monitor',
    category: 'monitoring',
    shortDescription: 'Permanent GNSS monitoring station for deformation tracking',
    description:
      'The SOUTH GM-5 is a dedicated GNSS monitoring receiver designed for continuous structural and ground deformation monitoring. Provides millimeter-level displacement detection.',
    keySpecs: [
      { label: 'Static Accuracy', value: '2mm + 0.5ppm H' },
      { label: 'Update Rate', value: 'Up to 20 Hz' },
      { label: 'Constellations', value: 'GPS, GLONASS, BeiDou, Galileo' },
      { label: 'Power', value: '12V DC, 5W' },
      { label: 'Operating Temp', value: '-40°C to +65°C' },
    ],
    highlights: [
      'Continuous 24/7 operation',
      'Sub-millimeter precision',
      'Automatic data logging',
      'Remote monitoring via web',
      'Alert notifications',
      'Low power consumption',
    ],
    images: [placeholder('GM-5+Monitor')],
    downloads: [
      { type: 'brochure', name: 'GM-5 Brochure', url: '/downloads/gm-5-brochure.pdf' },
    ],
    relatedProducts: ['tilt-monitor'],
    featured: false,
  },

  // Controllers
  {
    slug: 'h6',
    name: 'SOUTH H6 Controller',
    category: 'controllers',
    shortDescription: 'Rugged field controller with professional survey software',
    description:
      'The SOUTH H6 is a rugged handheld controller designed for field surveying. Features a large sunlight-readable display and runs professional survey software for complete field solutions.',
    keySpecs: [
      { label: 'Display', value: '6-inch, 1920x1080' },
      { label: 'Processor', value: 'Octa-core 2.0 GHz' },
      { label: 'Memory', value: '4GB RAM, 64GB Storage' },
      { label: 'Battery', value: '10,000 mAh' },
      { label: 'IP Rating', value: 'IP68' },
      { label: 'OS', value: 'Android 11' },
    ],
    highlights: [
      'Sunlight-readable display',
      'All-day battery life',
      'Rugged IP68 construction',
      'Pre-installed survey software',
      '4G connectivity',
      'Hot-swappable battery option',
    ],
    images: [placeholder('H6+Controller'), placeholder('H6+Field')],
    downloads: [
      { type: 'brochure', name: 'H6 Brochure', url: '/downloads/h6-brochure.pdf' },
    ],
    relatedProducts: ['galaxy-g7', 'n7'],
    featured: false,
  },

  // Software
  {
    slug: 'sgs-office',
    name: 'SOUTH SGS Office',
    category: 'software',
    shortDescription: 'Professional GNSS post-processing software',
    description:
      'SOUTH SGS Office is a comprehensive post-processing software for GNSS data. Supports static processing, kinematic processing, and network adjustment for maximum precision.',
    keySpecs: [
      { label: 'License', value: 'Perpetual with updates' },
      { label: 'Platforms', value: 'Windows 10/11' },
      { label: 'Formats', value: 'RINEX, proprietary, export to CAD' },
    ],
    highlights: [
      'Multi-baseline processing',
      'Network adjustment',
      'Quality analysis reports',
      'Coordinate transformation',
      'Geoid model support',
      'Batch processing',
    ],
    images: [placeholder('SGS+Office+Software')],
    downloads: [
      { type: 'brochure', name: 'SGS Office Brochure', url: '/downloads/sgs-office-brochure.pdf' },
    ],
    relatedProducts: [],
    featured: false,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === 'all' || !category) return products;
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getRelatedProducts(slugs: string[]): Product[] {
  return products.filter((p) => slugs.includes(p.slug));
}

export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.shortDescription.toLowerCase().includes(lowerQuery) ||
      p.category.toLowerCase().includes(lowerQuery)
  );
}
