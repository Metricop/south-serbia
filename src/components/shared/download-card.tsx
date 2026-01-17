import {
  FileText,
  Book,
  FileCode,
  HardDrive,
  Download as DownloadIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GlassCard } from './glass-card';
import type { Download } from '@/types/download';

const typeIcons = {
  brochure: FileText,
  catalogue: Book,
  manual: Book,
  firmware: HardDrive,
  software: FileCode,
};

interface DownloadCardProps {
  download: Download;
  labels: {
    download: string;
    version: string;
    date: string;
    size: string;
  };
}

export function DownloadCard({ download, labels }: DownloadCardProps) {
  const Icon = typeIcons[download.type] || FileText;

  return (
    <GlassCard className="h-full">
      <div className="flex items-start gap-4">
        <div className="shrink-0 p-3 rounded-lg bg-primary/10 text-primary">
          <Icon className="h-6 w-6" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold truncate">{download.title}</h3>
            <Badge variant="secondary" className="shrink-0">
              {download.type}
            </Badge>
          </div>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            {download.version && (
              <span>
                {labels.version}: {download.version}
              </span>
            )}
            <span>
              {labels.date}: {download.date}
            </span>
            <span>
              {labels.size}: {download.fileSize}
            </span>
          </div>
          <div className="mt-4">
            <Button asChild size="sm" variant="outline">
              <a href={download.url} target="_blank" rel="noopener noreferrer">
                <DownloadIcon className="mr-2 h-4 w-4" />
                {labels.download}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
