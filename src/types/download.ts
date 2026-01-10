export type DownloadType = 'brochure' | 'catalogue' | 'manual' | 'firmware' | 'software';

export type DownloadLanguage = 'sr' | 'en' | 'both';

export interface Download {
  id: string;
  title: string;
  type: DownloadType;
  category: string;
  version?: string;
  date: string;
  language: DownloadLanguage;
  fileSize: string;
  url: string;
}
