import type { Download } from '@/types/download';

export const downloads: Download[] = [
  // Catalogues
  {
    id: 'cat-2026',
    title: 'SOUTH Product Catalogue 2026',
    type: 'catalogue',
    category: 'general',
    version: '2026',
    date: '2026-01-01',
    language: 'both',
    fileSize: '45 MB',
    url: '/downloads/south-catalogue-2026.pdf',
  },
  {
    id: 'cat-gnss-2026',
    title: 'GNSS & RTK Solutions Catalogue',
    type: 'catalogue',
    category: 'gnss-rtk',
    version: '2026',
    date: '2026-01-01',
    language: 'both',
    fileSize: '12 MB',
    url: '/downloads/gnss-catalogue-2026.pdf',
  },
  {
    id: 'cat-ts-2026',
    title: 'Total Stations Catalogue',
    type: 'catalogue',
    category: 'total-stations',
    version: '2026',
    date: '2026-01-01',
    language: 'both',
    fileSize: '8 MB',
    url: '/downloads/ts-catalogue-2026.pdf',
  },

  // Brochures
  {
    id: 'bro-g7',
    title: 'Galaxy G7 Product Brochure',
    type: 'brochure',
    category: 'gnss-rtk',
    date: '2025-11-15',
    language: 'both',
    fileSize: '2.5 MB',
    url: '/downloads/galaxy-g7-brochure.pdf',
  },
  {
    id: 'bro-n7',
    title: 'N7 Robotic Total Station Brochure',
    type: 'brochure',
    category: 'total-stations',
    date: '2025-10-20',
    language: 'both',
    fileSize: '3.2 MB',
    url: '/downloads/n7-brochure.pdf',
  },
  {
    id: 'bro-lidar-air',
    title: 'LiDAR AIR 400 Brochure',
    type: 'brochure',
    category: 'lidar',
    date: '2025-09-01',
    language: 'en',
    fileSize: '4.1 MB',
    url: '/downloads/lidar-air-400-brochure.pdf',
  },
  {
    id: 'bro-skyline-x9',
    title: 'SkyLine X9 Mapping Drone Brochure',
    type: 'brochure',
    category: 'drones',
    date: '2025-08-15',
    language: 'both',
    fileSize: '5.3 MB',
    url: '/downloads/skyline-x9-brochure.pdf',
  },

  // Manuals
  {
    id: 'man-g7',
    title: 'Galaxy G7 User Manual',
    type: 'manual',
    category: 'gnss-rtk',
    version: '3.2',
    date: '2025-12-01',
    language: 'en',
    fileSize: '15 MB',
    url: '/downloads/galaxy-g7-manual.pdf',
  },
  {
    id: 'man-n7',
    title: 'N7 Total Station User Manual',
    type: 'manual',
    category: 'total-stations',
    version: '2.8',
    date: '2025-11-01',
    language: 'en',
    fileSize: '22 MB',
    url: '/downloads/n7-manual.pdf',
  },
  {
    id: 'man-h6',
    title: 'H6 Controller User Guide',
    type: 'manual',
    category: 'controllers',
    version: '1.5',
    date: '2025-10-15',
    language: 'both',
    fileSize: '8 MB',
    url: '/downloads/h6-manual.pdf',
  },
  {
    id: 'man-dl2003a',
    title: 'DL-2003A Digital Level Manual',
    type: 'manual',
    category: 'levels',
    version: '1.2',
    date: '2025-06-01',
    language: 'en',
    fileSize: '5 MB',
    url: '/downloads/dl-2003a-manual.pdf',
  },

  // Firmware
  {
    id: 'fw-g7',
    title: 'Galaxy G7 Firmware Update',
    type: 'firmware',
    category: 'gnss-rtk',
    version: '5.2.1',
    date: '2025-12-15',
    language: 'both',
    fileSize: '120 MB',
    url: '/downloads/galaxy-g7-fw-521.zip',
  },
  {
    id: 'fw-g6',
    title: 'Galaxy G6 Firmware Update',
    type: 'firmware',
    category: 'gnss-rtk',
    version: '4.8.3',
    date: '2025-11-20',
    language: 'both',
    fileSize: '95 MB',
    url: '/downloads/galaxy-g6-fw-483.zip',
  },
  {
    id: 'fw-n7',
    title: 'N7 Total Station Firmware',
    type: 'firmware',
    category: 'total-stations',
    version: '3.1.0',
    date: '2025-10-01',
    language: 'both',
    fileSize: '85 MB',
    url: '/downloads/n7-fw-310.zip',
  },
  {
    id: 'fw-h6',
    title: 'H6 Controller System Update',
    type: 'firmware',
    category: 'controllers',
    version: '2.0.5',
    date: '2025-12-01',
    language: 'both',
    fileSize: '350 MB',
    url: '/downloads/h6-system-205.zip',
  },

  // Software
  {
    id: 'sw-sgs-office',
    title: 'SGS Office Post-Processing Software',
    type: 'software',
    category: 'software',
    version: '8.5.2',
    date: '2025-11-30',
    language: 'both',
    fileSize: '450 MB',
    url: '/downloads/sgs-office-852.exe',
  },
  {
    id: 'sw-field-genius',
    title: 'FieldGenius Survey Software',
    type: 'software',
    category: 'software',
    version: '11.2',
    date: '2025-10-15',
    language: 'en',
    fileSize: '180 MB',
    url: '/downloads/fieldgenius-112.exe',
  },
  {
    id: 'sw-usb-drivers',
    title: 'SOUTH USB Drivers Package',
    type: 'software',
    category: 'general',
    version: '2.1',
    date: '2025-09-01',
    language: 'both',
    fileSize: '25 MB',
    url: '/downloads/south-usb-drivers.zip',
  },
];

export function getDownloadsByType(type: string): Download[] {
  if (type === 'all' || !type) return downloads;
  return downloads.filter((d) => d.type === type);
}

export function getDownloadsByCategory(category: string): Download[] {
  if (category === 'all' || !category) return downloads;
  return downloads.filter((d) => d.category === category);
}

export function searchDownloads(query: string): Download[] {
  const lowerQuery = query.toLowerCase();
  return downloads.filter(
    (d) =>
      d.title.toLowerCase().includes(lowerQuery) ||
      d.category.toLowerCase().includes(lowerQuery)
  );
}
