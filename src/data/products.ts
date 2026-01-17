import type { Product } from '@/types/product';

const CDN_BASE = 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files';

export const products: Product[] = [
  // ============================================
  // GNSS/RTK Receivers
  // ============================================
  {
    slug: 'inno8',
    name: 'SOUTH INNO8',
    category: 'gnss-rtk',
    shortDescription: 'Flagship IMU-RTK GNSS receiver with cutting-edge technology',
    description:
      'The SOUTH INNO8 is our flagship GNSS receiver featuring the latest IMU tilt compensation, multi-constellation tracking, and industry-leading accuracy. Perfect for demanding surveying applications requiring maximum precision and productivity.',
    keySpecs: [
      { label: 'RTK Accuracy', value: '8mm + 0.5ppm H / 15mm + 0.5ppm V' },
      { label: 'Channels', value: '1408 channels' },
      { label: 'Constellations', value: 'GPS, GLONASS, BeiDou, Galileo, QZSS, IRNSS' },
      { label: 'Tilt Compensation', value: '60° with IMU' },
      { label: 'Battery Life', value: '16 hours' },
      { label: 'IP Rating', value: 'IP68' },
    ],
    highlights: [
      'Advanced IMU tilt compensation up to 60°',
      '1408-channel tracking for maximum satellite coverage',
      'Built-in 4G modem and WiFi',
      'e-Bubble for visual leveling assistance',
      'Hot-swappable dual batteries',
      'Web UI for remote configuration',
    ],
    images: [`${CDN_BASE}/south-inno8-prednji-pogled.webp?v=1768649895`],
    downloads: [
      { type: 'datasheet', name: 'INNO8 Datasheet', url: `${CDN_BASE}/South-INNO8-GNSS-Receiver-Datasheet-EN.pdf.pdf?v=1757590286` },
    ],
    relatedProducts: ['inno7', 'insight-v3', 'g4'],
    featured: true,
  },
  {
    slug: 'inno7',
    name: 'SOUTH INNO7',
    category: 'gnss-rtk',
    shortDescription: 'Professional IMU-RTK GNSS receiver with advanced features',
    description:
      'The SOUTH INNO7 combines professional-grade accuracy with integrated IMU technology for efficient tilt measurements. A reliable choice for professional surveyors seeking productivity gains.',
    keySpecs: [
      { label: 'RTK Accuracy', value: '8mm + 1ppm H / 15mm + 1ppm V' },
      { label: 'Channels', value: '1408 channels' },
      { label: 'Constellations', value: 'GPS, GLONASS, BeiDou, Galileo, QZSS' },
      { label: 'Tilt Compensation', value: '60° with IMU' },
      { label: 'Battery Life', value: '14 hours' },
      { label: 'IP Rating', value: 'IP68' },
    ],
    highlights: [
      'IMU tilt compensation up to 60°',
      'Multi-constellation GNSS tracking',
      'Integrated 4G/LTE modem',
      'Compact and rugged design',
      'Internal UHF radio',
    ],
    images: [`${CDN_BASE}/south-inno7-gnss-prijemnik-prednji-panel.webp?v=1768649895`],
    downloads: [
      { type: 'datasheet', name: 'INNO7 Datasheet', url: `${CDN_BASE}/South-INNO7-GNSS-Receiver-Datasheet-EN.pdf.pdf?v=1757590286` },
    ],
    relatedProducts: ['inno8', 'insight-v3', 'g7'],
    featured: true,
  },
  {
    slug: 'g7',
    name: 'SOUTH G7',
    category: 'gnss-rtk',
    shortDescription: 'Premium GNSS receiver with advanced IMU technology',
    description:
      'The SOUTH G7 represents the pinnacle of GNSS technology, featuring integrated IMU for tilt compensation, multi-constellation tracking, and industry-leading accuracy.',
    keySpecs: [
      { label: 'RTK Accuracy', value: '8mm + 1ppm H / 15mm + 1ppm V' },
      { label: 'Channels', value: '1408 channels' },
      { label: 'Constellations', value: 'GPS, GLONASS, BeiDou, Galileo, QZSS, SBAS' },
      { label: 'Tilt Compensation', value: '60° with IMU' },
      { label: 'Battery Life', value: '16 hours' },
      { label: 'IP Rating', value: 'IP68' },
    ],
    highlights: [
      'Advanced IMU tilt compensation up to 60°',
      '1408-channel tracking',
      'Built-in 4G modem and WiFi',
      'e-Bubble for visual leveling',
      'Hot-swappable dual batteries',
    ],
    images: [`${CDN_BASE}/south-g4-gnss-prijemnik-prednji-pogled.webp?v=1768649894`],
    downloads: [
      { type: 'datasheet', name: 'G7 Datasheet', url: `${CDN_BASE}/South-G7-GNSS-Receiver-Datasheet-EN.pdf.pdf?v=1757590274` },
    ],
    relatedProducts: ['g4', 'inno7', 'insight-v3'],
    featured: false,
  },
  {
    slug: 'g4',
    name: 'SOUTH G4',
    category: 'gnss-rtk',
    shortDescription: 'Reliable GNSS receiver for everyday surveying',
    description:
      'The SOUTH G4 delivers professional RTK performance at an accessible price point. Ideal for surveying companies looking to expand their GNSS fleet without compromising on quality.',
    keySpecs: [
      { label: 'RTK Accuracy', value: '10mm + 1ppm H / 20mm + 1ppm V' },
      { label: 'Channels', value: '965 channels' },
      { label: 'Constellations', value: 'GPS, GLONASS, BeiDou, Galileo' },
      { label: 'Battery Life', value: '12 hours' },
      { label: 'IP Rating', value: 'IP67' },
    ],
    highlights: [
      'Excellent value for professional surveying',
      'Full multi-constellation support',
      'Built-in UHF radio modem',
      'Bluetooth and USB connectivity',
      'Rugged, reliable design',
    ],
    images: [`${CDN_BASE}/south-g4-gnss-prijemnik-prednji-pogled.webp?v=1768649894`],
    downloads: [
      { type: 'datasheet', name: 'G4 Datasheet', url: `${CDN_BASE}/South-G4-GNSS-Receiver-Datasheet-EN.pdf.pdf?v=1757590284` },
    ],
    relatedProducts: ['g7', 'inno7', 'alps1'],
    featured: false,
  },
  {
    slug: 'insight-v3',
    name: 'SOUTH Insight V3',
    category: 'gnss-rtk',
    shortDescription: 'Visual GNSS receiver with integrated camera',
    description:
      'The SOUTH Insight V3 features an integrated camera for visual positioning and documentation. Combines high-precision GNSS with visual context for enhanced surveying workflows.',
    keySpecs: [
      { label: 'RTK Accuracy', value: '8mm + 1ppm H / 15mm + 1ppm V' },
      { label: 'Channels', value: '1408 channels' },
      { label: 'Camera', value: 'Integrated 12MP' },
      { label: 'Tilt Compensation', value: '60° with IMU' },
      { label: 'Battery Life', value: '14 hours' },
      { label: 'IP Rating', value: 'IP68' },
    ],
    highlights: [
      'Integrated camera for visual documentation',
      'IMU tilt compensation',
      'Photo point capture',
      'Multi-constellation GNSS',
      'Compact all-in-one design',
    ],
    images: [`${CDN_BASE}/south-insight-v3-gnss-prijemnik-prednji-pogled-kamera.webp?v=1768649895`],
    downloads: [
      { type: 'datasheet', name: 'Insight V3 Datasheet', url: `${CDN_BASE}/South-Insight-V3-GNSS-Receiver-Datasheet-EN.pdf.pdf?v=1757590284` },
    ],
    relatedProducts: ['insight-v2', 'inno8', 'inno7'],
    featured: true,
  },
  {
    slug: 'insight-v2',
    name: 'SOUTH Insight V2',
    category: 'gnss-rtk',
    shortDescription: 'Compact GNSS receiver with visual positioning',
    description:
      'The SOUTH Insight V2 is a compact GNSS receiver with visual positioning capabilities. Perfect for surveyors who need reliable RTK performance with photo documentation.',
    keySpecs: [
      { label: 'RTK Accuracy', value: '8mm + 1ppm H / 15mm + 1ppm V' },
      { label: 'Channels', value: '965 channels' },
      { label: 'Tilt Compensation', value: '45° with IMU' },
      { label: 'Battery Life', value: '12 hours' },
      { label: 'IP Rating', value: 'IP67' },
    ],
    highlights: [
      'Visual positioning capability',
      'IMU tilt compensation',
      'Multi-constellation GNSS',
      'Compact design',
      'Integrated communications',
    ],
    images: [`${CDN_BASE}/south-insight-v2-gnss-prijemnik-prednja-strana.webp?v=1768649895`],
    downloads: [
      { type: 'datasheet', name: 'Insight V2 Datasheet', url: `${CDN_BASE}/South-Insight-V2-GNSS-Receiver-Datasheet-EN.pdf.pdf?v=1757590283` },
    ],
    relatedProducts: ['insight-v3', 'g4', 'alps1'],
    featured: false,
  },
  {
    slug: 'alps1',
    name: 'SOUTH ALPS1',
    category: 'gnss-rtk',
    shortDescription: 'Entry-level GNSS receiver for basic surveying',
    description:
      'The SOUTH ALPS1 is an affordable entry-level GNSS receiver perfect for those starting in surveying or needing a reliable backup unit.',
    keySpecs: [
      { label: 'RTK Accuracy', value: '10mm + 1ppm H / 20mm + 1ppm V' },
      { label: 'Channels', value: '800 channels' },
      { label: 'Constellations', value: 'GPS, GLONASS, BeiDou, Galileo' },
      { label: 'Battery Life', value: '10 hours' },
      { label: 'IP Rating', value: 'IP67' },
    ],
    highlights: [
      'Budget-friendly option',
      'Multi-constellation support',
      'Simple operation',
      'Rugged design',
      'Standard connectivity',
    ],
    images: [`${CDN_BASE}/south-alps1-gnss-prijemnik-prednji-pogled.webp?v=1768649894`],
    downloads: [
      { type: 'datasheet', name: 'ALPS1 Datasheet', url: `${CDN_BASE}/South-ALPS1-GNSS-Receiver-Datasheet-EN.pdf.pdf?v=1757590277` },
    ],
    relatedProducts: ['g4', 'insight-v2'],
    featured: false,
  },
  {
    slug: 'slam-rtk-me',
    name: 'SOUTH SLAM RTK ME',
    category: 'gnss-rtk',
    shortDescription: 'Handheld GNSS/SLAM hybrid receiver',
    description:
      'The SOUTH SLAM RTK ME combines GNSS positioning with SLAM technology for seamless indoor-outdoor surveying. Works in GPS-denied environments using visual SLAM.',
    keySpecs: [
      { label: 'RTK Accuracy', value: '10mm + 1ppm (outdoor)' },
      { label: 'SLAM Accuracy', value: '3cm (indoor)' },
      { label: 'Range', value: 'Indoor/Outdoor seamless' },
      { label: 'Battery Life', value: '4 hours' },
      { label: 'IP Rating', value: 'IP65' },
    ],
    highlights: [
      'Hybrid GNSS/SLAM positioning',
      'Seamless indoor-outdoor transition',
      'Handheld operation',
      'Real-time point collection',
      'Visual SLAM technology',
    ],
    images: [`${CDN_BASE}/south-slam-rtk-me-gnss-slam-rucni-skener-bocni-pogled.webp?v=1768649894`],
    downloads: [
      { type: 'datasheet', name: 'SLAM RTK ME Datasheet', url: `${CDN_BASE}/South-SLAM-RTK-ME-GNSS-Receiver-Datasheet-EN.pdf.pdf?v=1757590267` },
    ],
    relatedProducts: ['dotlas-plus', 'robotslam-multi'],
    featured: false,
  },
  {
    slug: 'dotlas-plus',
    name: 'SOUTH DotLas Plus',
    category: 'gnss-rtk',
    shortDescription: 'Hybrid GNSS SLAM receiver for complex environments',
    description:
      'The SOUTH DotLas Plus is a hybrid GNSS/SLAM receiver that combines satellite positioning with visual SLAM for comprehensive coverage in any environment.',
    keySpecs: [
      { label: 'RTK Accuracy', value: '8mm + 1ppm (outdoor)' },
      { label: 'SLAM Accuracy', value: '2cm (indoor)' },
      { label: 'Points per Second', value: '300,000' },
      { label: 'Battery Life', value: '5 hours' },
      { label: 'IP Rating', value: 'IP65' },
    ],
    highlights: [
      'GNSS + SLAM hybrid positioning',
      'High-density point cloud capture',
      'Seamless environment transition',
      'Real-time visualization',
      'Compact handheld design',
    ],
    images: [`${CDN_BASE}/south-dotlas-plus-prednji-pogled.webp?v=1768649894`],
    downloads: [
      { type: 'datasheet', name: 'DotLas Plus Datasheet', url: `${CDN_BASE}/South-DotLas-Plus-Hybrid-GNSS-SLAM-Receiver-Datasheet-EN.pdf.pdf?v=1757590285` },
    ],
    relatedProducts: ['slam-rtk-me', 'robotslam-multi', 'insight-v3'],
    featured: true,
  },

  // ============================================
  // Total Stations
  // ============================================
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
    images: [`${CDN_BASE}/south-n7-totalna-stanica-prednji-pogled.webp?v=1768649894`],
    downloads: [
      { type: 'datasheet', name: 'N7 Datasheet', url: `${CDN_BASE}/South-N7-Total-Station-Datasheet-EN.pdf.pdf?v=1757590274` },
    ],
    relatedProducts: ['ns30', 'ns10', 'n6'],
    featured: true,
  },
  {
    slug: 'n6',
    name: 'SOUTH N6 Series',
    category: 'total-stations',
    shortDescription: 'Manual total station with excellent accuracy',
    description:
      'The SOUTH N6 Series offers professional manual total station functionality with excellent accuracy and reliability. Perfect for standard surveying tasks.',
    keySpecs: [
      { label: 'Angle Accuracy', value: '2" / 5"' },
      { label: 'Distance Accuracy', value: '2mm + 2ppm' },
      { label: 'Range (Prism)', value: '3000m' },
      { label: 'Range (Reflectorless)', value: '600m' },
      { label: 'IP Rating', value: 'IP65' },
    ],
    highlights: [
      'Available in 2" and 5" accuracy',
      'Reflectorless EDM',
      'Color touchscreen interface',
      'Long battery life',
      'Compact design for easy transport',
    ],
    images: [`${CDN_BASE}/south-n6-manualna-totalna-stanica-prednji-pogled.webp?v=1768649894`],
    downloads: [
      { type: 'datasheet', name: 'N6 Series Datasheet', url: `${CDN_BASE}/South-N6-Series-Total-Station-Datasheet-EN.pdf.pdf?v=1757590427` },
    ],
    relatedProducts: ['n7', 'n40', 'n3'],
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
    images: [`${CDN_BASE}/south-n40-manualna-totalna-stanica-prednji-pogled.webp?v=1768649894`],
    downloads: [
      { type: 'datasheet', name: 'N40 Datasheet', url: `${CDN_BASE}/South-N40-Total-Station-Datasheet-EN.pdf.pdf?v=1757590281` },
    ],
    relatedProducts: ['n6', 'n3', 'n1'],
    featured: false,
  },
  {
    slug: 'n3',
    name: 'SOUTH N3',
    category: 'total-stations',
    shortDescription: 'Compact manual total station',
    description:
      'The SOUTH N3 is a compact and lightweight manual total station perfect for basic surveying and construction layout tasks.',
    keySpecs: [
      { label: 'Angle Accuracy', value: '2"' },
      { label: 'Distance Accuracy', value: '2mm + 2ppm' },
      { label: 'Range (Prism)', value: '2000m' },
      { label: 'Range (Reflectorless)', value: '350m' },
      { label: 'IP Rating', value: 'IP54' },
    ],
    highlights: [
      'Compact and lightweight',
      'Easy operation',
      'Reliable performance',
      'Standard connectivity',
      'Affordable option',
    ],
    images: [`${CDN_BASE}/south-n3-totalna-stanica-prednji-pogled.webp?v=1768649894`],
    downloads: [
      { type: 'datasheet', name: 'N3 Datasheet', url: `${CDN_BASE}/South-N3-Total-Station-Datasheet-EN.pdf.pdf?v=1757590280` },
    ],
    relatedProducts: ['n40', 'n1', 'n6'],
    featured: false,
  },
  {
    slug: 'n1',
    name: 'SOUTH N1 Android',
    category: 'total-stations',
    shortDescription: 'Android-powered total station',
    description:
      'The SOUTH N1 is an innovative Android-powered total station that combines traditional surveying with modern smartphone-like operation.',
    keySpecs: [
      { label: 'Angle Accuracy', value: '2"' },
      { label: 'Distance Accuracy', value: '2mm + 2ppm' },
      { label: 'Range (Prism)', value: '2000m' },
      { label: 'Range (Reflectorless)', value: '400m' },
      { label: 'Operating System', value: 'Android' },
      { label: 'IP Rating', value: 'IP55' },
    ],
    highlights: [
      'Android operating system',
      'Familiar smartphone-like interface',
      'App-based workflow',
      'Modern connectivity options',
      'Easy software updates',
    ],
    images: [`${CDN_BASE}/south-n1-manualna-totalna-stanica-prednji-pogled.webp?v=1768649894`],
    downloads: [
      { type: 'datasheet', name: 'N1 Datasheet', url: `${CDN_BASE}/South-N1-Android-Total-Station-Datasheet-EN.pdf.pdf?v=1757590273` },
    ],
    relatedProducts: ['n3', 'n40', 'n6'],
    featured: false,
  },
  {
    slug: 'ns10',
    name: 'SOUTH NS10',
    category: 'total-stations',
    shortDescription: 'Robotic total station with automatic tracking',
    description:
      'The SOUTH NS10 is a robotic total station with automatic target recognition and tracking. Perfect for one-person surveying operations.',
    keySpecs: [
      { label: 'Angle Accuracy', value: '1"' },
      { label: 'Distance Accuracy', value: '1mm + 1ppm' },
      { label: 'Range (Prism)', value: '3500m' },
      { label: 'Range (Reflectorless)', value: '800m' },
      { label: 'Tracking Speed', value: '30°/s' },
      { label: 'IP Rating', value: 'IP66' },
    ],
    highlights: [
      'Automatic target recognition',
      'One-person operation',
      'Fast tracking capability',
      'Robust construction',
      'Long battery life',
    ],
    images: [`${CDN_BASE}/south-ns10-robotska-totalna-stanica-prednji-pogled.webp?v=1768649894`],
    downloads: [
      { type: 'datasheet', name: 'NS10 Datasheet', url: `${CDN_BASE}/South-NS10-Robotic-Total-Station-Datasheet-EN.pdf.pdf?v=1757590273` },
    ],
    relatedProducts: ['ns30', 'n7'],
    featured: false,
  },
  {
    slug: 'ns30',
    name: 'SOUTH NS30',
    category: 'total-stations',
    shortDescription: 'Advanced robotic total station',
    description:
      'The SOUTH NS30 is an advanced robotic total station with superior tracking performance and high-precision measurements for demanding applications.',
    keySpecs: [
      { label: 'Angle Accuracy', value: '1"' },
      { label: 'Distance Accuracy', value: '1mm + 1ppm' },
      { label: 'Range (Prism)', value: '5000m' },
      { label: 'Range (Reflectorless)', value: '1000m' },
      { label: 'Tracking Speed', value: '45°/s' },
      { label: 'IP Rating', value: 'IP66' },
    ],
    highlights: [
      'Superior tracking performance',
      'High-precision EDM',
      'Advanced ATR system',
      'Large touchscreen display',
      'Extensive connectivity',
    ],
    images: [`${CDN_BASE}/south-ns30-robotska-totalna-stanica-prednji-pogled.webp?v=1768649894`],
    downloads: [
      { type: 'datasheet', name: 'NS30 Datasheet', url: `${CDN_BASE}/South-NS30-Robotic-Total-Station-Datasheet-EN.pdf.pdf?v=1757590272` },
    ],
    relatedProducts: ['ns10', 'n7'],
    featured: true,
  },

  // ============================================
  // LiDAR / 3D Scanners
  // ============================================
  {
    slug: 'spl-series',
    name: 'SOUTH SPL Series',
    category: 'lidar',
    shortDescription: '3D laser scanners for high-precision scanning',
    description:
      'The SOUTH SPL Series 3D laser scanners deliver high-density point clouds for detailed as-built documentation, BIM, and heritage preservation.',
    keySpecs: [
      { label: 'Points per Second', value: 'Up to 1,000,000' },
      { label: 'Range', value: 'Up to 350m' },
      { label: 'Accuracy', value: '2mm @ 10m' },
      { label: 'Field of View', value: '360° x 300°' },
      { label: 'IP Rating', value: 'IP54' },
    ],
    highlights: [
      'Ultra-high scan rate',
      'Full dome scanning',
      'Integrated HDR camera',
      'On-board registration',
      'Compact and portable',
    ],
    images: [`${CDN_BASE}/south-spl-serija-3d-laserski-skener.webp?v=1768649895`],
    downloads: [
      { type: 'datasheet', name: 'SPL Series Datasheet', url: `${CDN_BASE}/South-SPL-Series-3D-Laser-Scanners-Datasheet-EN.pdf.pdf?v=1757590286` },
    ],
    relatedProducts: ['robotslam-multi', 'robotslam-lite'],
    featured: true,
  },
  {
    slug: 'robotslam-multi',
    name: 'SOUTH RobotSLAM Multi',
    category: 'lidar',
    shortDescription: 'Handheld 3D laser scanner with SLAM technology',
    description:
      'The SOUTH RobotSLAM Multi is a handheld mobile mapping solution that uses SLAM technology to create 3D point clouds in GPS-denied environments.',
    keySpecs: [
      { label: 'Points per Second', value: '320,000' },
      { label: 'Range', value: '120m' },
      { label: 'Accuracy', value: '3cm' },
      { label: 'Weight', value: '1.5 kg' },
      { label: 'Battery Life', value: '4 hours' },
    ],
    highlights: [
      'SLAM-based positioning',
      'Works in GPS-denied areas',
      'Handheld operation',
      'Real-time visualization',
      'Color point clouds with camera',
    ],
    images: [`${CDN_BASE}/south-robotslam-multi-3d-laserski-skener-rucni-prikaz.webp?v=1768649894`],
    downloads: [
      { type: 'datasheet', name: 'RobotSLAM Multi Datasheet', url: `${CDN_BASE}/South-RobotSLAM-Multi-3D-Laser-Scanner-Datasheet-EN.pdf.pdf?v=1757590283` },
      { type: 'manual', name: 'RobotSLAM User Manual', url: `${CDN_BASE}/South-RobotSLAM-GNSS-LiDAR-Scanner-User-Manual-EN.pdf.pdf?v=1757590288` },
    ],
    relatedProducts: ['robotslam-lite', 'spl-series', 'dotlas-plus'],
    featured: false,
  },
  {
    slug: 'robotslam-lite',
    name: 'SOUTH RobotSLAM Lite',
    category: 'lidar',
    shortDescription: 'Lightweight handheld 3D scanner',
    description:
      'The SOUTH RobotSLAM Lite is a lightweight handheld scanner for quick indoor mapping and as-built capture.',
    keySpecs: [
      { label: 'Points per Second', value: '200,000' },
      { label: 'Range', value: '80m' },
      { label: 'Accuracy', value: '5cm' },
      { label: 'Weight', value: '0.9 kg' },
      { label: 'Battery Life', value: '3 hours' },
    ],
    highlights: [
      'Ultra-lightweight design',
      'Quick scanning capability',
      'Easy to operate',
      'Real-time point cloud',
      'Indoor optimization',
    ],
    images: [`${CDN_BASE}/south-robotslam-multi-3d-laserski-skener-rucni-prikaz.webp?v=1768649894`],
    downloads: [
      { type: 'datasheet', name: 'RobotSLAM Lite Datasheet', url: `${CDN_BASE}/South-RobotSLAM-Lite-3D-Laser-Scanner-Datasheet-EN.pdf.pdf?v=1757590272` },
    ],
    relatedProducts: ['robotslam-multi', 'slam-rtk-me'],
    featured: false,
  },

  // ============================================
  // Controllers / Data Collectors
  // ============================================
  {
    slug: 'h6',
    name: 'SOUTH H6',
    category: 'controllers',
    shortDescription: 'Rugged Android field controller',
    description:
      'The SOUTH H6 is a rugged Android-based handheld controller designed for field surveying with professional survey software.',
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
    ],
    images: [`${CDN_BASE}/south-h6-android-kontroler-prednji-pogled.webp?v=1768649894`],
    downloads: [
      { type: 'datasheet', name: 'H6 Datasheet', url: `${CDN_BASE}/South-H6-Data-Collector-Datasheet-EN.pdf.pdf?v=1757590268` },
    ],
    relatedProducts: ['h7', 'h9', 'h10'],
    featured: false,
  },
  {
    slug: 'h7',
    name: 'SOUTH H7',
    category: 'controllers',
    shortDescription: 'Professional data collector with large display',
    description:
      'The SOUTH H7 is a professional-grade data collector with a large display and powerful processing for demanding field applications.',
    keySpecs: [
      { label: 'Display', value: '7-inch, 1920x1200' },
      { label: 'Processor', value: 'Octa-core 2.3 GHz' },
      { label: 'Memory', value: '6GB RAM, 128GB Storage' },
      { label: 'Battery', value: '12,000 mAh' },
      { label: 'IP Rating', value: 'IP68' },
      { label: 'OS', value: 'Android 12' },
    ],
    highlights: [
      'Large 7-inch display',
      'Powerful performance',
      'Extended battery life',
      'Professional software suite',
      'Multiple connectivity options',
    ],
    images: [`${CDN_BASE}/south-h7-prednji-pogled-landscape.webp?v=1768649894`],
    downloads: [
      { type: 'datasheet', name: 'H7 Datasheet', url: `${CDN_BASE}/South-H7-Data-Collector-Datasheet-EN.pdf?v=1768645698` },
    ],
    relatedProducts: ['h6', 'h9', 'h10'],
    featured: true,
  },
  {
    slug: 'h9',
    name: 'SOUTH H9',
    category: 'controllers',
    shortDescription: 'Compact rugged controller',
    description:
      'The SOUTH H9 is a compact and rugged data collector perfect for everyday surveying tasks with reliable performance.',
    keySpecs: [
      { label: 'Display', value: '5.5-inch, 1440x720' },
      { label: 'Processor', value: 'Octa-core 1.8 GHz' },
      { label: 'Memory', value: '4GB RAM, 64GB Storage' },
      { label: 'Battery', value: '6,000 mAh' },
      { label: 'IP Rating', value: 'IP67' },
      { label: 'OS', value: 'Android 10' },
    ],
    highlights: [
      'Compact form factor',
      'Reliable performance',
      'Rugged construction',
      'Survey software included',
      'Good battery life',
    ],
    images: [`${CDN_BASE}/south-h6-android-kontroler-prednji-pogled.webp?v=1768649894`],
    downloads: [
      { type: 'datasheet', name: 'H9 Datasheet', url: `${CDN_BASE}/South-H9-Data-Collector-Datasheet-EN.pdf?v=1768645699` },
    ],
    relatedProducts: ['h6', 'h7', 'h10'],
    featured: false,
  },
  {
    slug: 'h10',
    name: 'SOUTH H10',
    category: 'controllers',
    shortDescription: 'Premium flagship controller',
    description:
      'The SOUTH H10 is our premium flagship data collector featuring the latest technology, largest display, and most powerful processing.',
    keySpecs: [
      { label: 'Display', value: '8-inch, 2560x1600' },
      { label: 'Processor', value: 'Octa-core 2.8 GHz' },
      { label: 'Memory', value: '8GB RAM, 256GB Storage' },
      { label: 'Battery', value: '15,000 mAh' },
      { label: 'IP Rating', value: 'IP68' },
      { label: 'OS', value: 'Android 13' },
    ],
    highlights: [
      'Largest display option',
      'Most powerful processing',
      'Exceptional battery life',
      'Premium build quality',
      '5G connectivity option',
    ],
    images: [`${CDN_BASE}/south-h10-prednji-pogled.webp?v=1768649894`],
    downloads: [
      { type: 'datasheet', name: 'H10 Datasheet', url: `${CDN_BASE}/South-H10-Data-Collector-Datasheet-EN.pdf.pdf?v=1768645698` },
    ],
    relatedProducts: ['h7', 'n80t'],
    featured: true,
  },
  {
    slug: 'n80t',
    name: 'SOUTH N80 / N80T',
    category: 'controllers',
    shortDescription: 'GNSS tablet controller',
    description:
      'The SOUTH N80/N80T is a rugged tablet controller with integrated GNSS antenna option for standalone field operations.',
    keySpecs: [
      { label: 'Display', value: '8-inch, 1920x1200' },
      { label: 'GNSS (N80T)', value: 'Integrated RTK antenna' },
      { label: 'Memory', value: '4GB RAM, 64GB Storage' },
      { label: 'Battery', value: '10,000 mAh' },
      { label: 'IP Rating', value: 'IP67' },
      { label: 'OS', value: 'Android 11' },
    ],
    highlights: [
      'Optional integrated GNSS antenna',
      'Large tablet display',
      'Standalone RTK capability (N80T)',
      'All-day battery',
      'Rugged design',
    ],
    images: [`${CDN_BASE}/south-n80t-gnss-tablet-prednji-pogled-sa-antennom.webp?v=1768649895`],
    downloads: [
      { type: 'datasheet', name: 'N80/N80T Datasheet', url: `${CDN_BASE}/South-N80-N80T-Collector-Datasheet-EN.pdf.pdf?v=1768645698` },
    ],
    relatedProducts: ['h10', 'h7'],
    featured: false,
  },

  // ============================================
  // Levels
  // ============================================
  {
    slug: 'atlas-leveling',
    name: 'SOUTH Atlas Leveling Set',
    category: 'levels',
    shortDescription: 'Complete automatic leveling set',
    description:
      'The SOUTH Atlas Leveling Set is a complete automatic level package including tripod, staff, and accessories for professional leveling work.',
    keySpecs: [
      { label: 'Accuracy', value: '1.5mm per km double-run' },
      { label: 'Magnification', value: '32x' },
      { label: 'Range', value: '100m' },
      { label: 'Compensator Range', value: '±15\'' },
      { label: 'IP Rating', value: 'IP54' },
    ],
    highlights: [
      'Complete set with accessories',
      'High-precision automatic compensator',
      'Reliable performance',
      'Easy to use',
      'Durable construction',
    ],
    images: [`${CDN_BASE}/altas-automatski-nivelir-kompletan-set.webp?v=1768649894`],
    downloads: [
      { type: 'datasheet', name: 'Atlas Leveling Set Datasheet', url: `${CDN_BASE}/South-Altas-Leveling_Set-Datasheet-EN.pdf?v=1768645783` },
    ],
    relatedProducts: ['dl-series'],
    featured: false,
  },
  {
    slug: 'dl-series',
    name: 'SOUTH DL Series',
    category: 'levels',
    shortDescription: 'Digital leveling instruments',
    description:
      'The SOUTH DL Series digital levels provide electronic bar-code reading for precise and efficient leveling work.',
    keySpecs: [
      { label: 'Accuracy', value: '0.3-0.7mm per km' },
      { label: 'Measuring Range', value: '1.6m - 100m' },
      { label: 'Measurement Time', value: '< 3 seconds' },
      { label: 'Data Storage', value: '10,000 points' },
      { label: 'IP Rating', value: 'IP54' },
    ],
    highlights: [
      'Electronic bar-code reading',
      'High precision measurements',
      'On-board data storage',
      'USB connectivity',
      'Multiple models available',
    ],
    images: [`${CDN_BASE}/south_dl_serija_digitalni_nivelir.webp?v=1768649895`],
    downloads: [],
    relatedProducts: ['atlas-leveling'],
    featured: false,
  },

  // ============================================
  // Marine / USV
  // ============================================
  {
    slug: 'm20',
    name: 'SOUTH M20 USV',
    category: 'marine',
    shortDescription: 'Unmanned surface vessel for bathymetric surveys',
    description:
      'The SOUTH M20 USV is an unmanned surface vessel designed for autonomous bathymetric surveys in lakes, rivers, and coastal areas.',
    keySpecs: [
      { label: 'Length', value: '2.0m' },
      { label: 'Endurance', value: '10 hours' },
      { label: 'Speed', value: 'Up to 5 knots' },
      { label: 'Payload', value: '60 kg' },
      { label: 'Control Range', value: '3 km' },
    ],
    highlights: [
      'Autonomous survey missions',
      'Remote control operation',
      'Integrated echo sounder option',
      'RTK GNSS positioning',
      'Collision avoidance system',
    ],
    images: [`${CDN_BASE}/south-m20-usv-prednji-pogled.webp?v=1768649894`],
    downloads: [
      { type: 'datasheet', name: 'M20 USV Datasheet', url: `${CDN_BASE}/South-M20-USV-Datasheet-EN.pdf.pdf?v=1757590286` },
    ],
    relatedProducts: ['m10'],
    featured: true,
  },
  {
    slug: 'm10',
    name: 'SOUTH M10 USV',
    category: 'marine',
    shortDescription: 'Compact unmanned survey vessel',
    description:
      'The SOUTH M10 USV is a compact unmanned surface vessel perfect for shallow water surveys and confined areas.',
    keySpecs: [
      { label: 'Length', value: '1.2m' },
      { label: 'Endurance', value: '6 hours' },
      { label: 'Speed', value: 'Up to 4 knots' },
      { label: 'Payload', value: '30 kg' },
      { label: 'Control Range', value: '2 km' },
    ],
    highlights: [
      'Compact size for transport',
      'Shallow water capability',
      'Easy deployment',
      'GNSS positioning',
      'Echo sounder integration',
    ],
    images: [`${CDN_BASE}/south-m10-usv-prednji-pogled.webp?v=1768649894`],
    downloads: [
      { type: 'datasheet', name: 'M10 USV Datasheet', url: `${CDN_BASE}/South-M10-USV-Datasheet-EN.pdf.pdf?v=1757590285` },
    ],
    relatedProducts: ['m20'],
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
