import {
  Compass,
  Layers,
  LayoutGrid,
  Mail,
  Database,
  Camera,
} from 'lucide-react';

export function ServiceIcon({ slug, className = 'h-5 w-5' }: { slug: string; className?: string }) {
  switch (slug) {
    case 'store-improvement-and-migration-planning':
      return <Compass className={className} strokeWidth={1.75} />;
    case 'catalog-and-marketplace-listings':
      return <Layers className={className} strokeWidth={1.75} />;
    case 'product-page-and-conversion-review':
      return <LayoutGrid className={className} strokeWidth={1.75} />;
    case 'email-and-sms-lifecycle-outlines':
      return <Mail className={className} strokeWidth={1.75} />;
    case 'analytics-and-feed-quality':
      return <Database className={className} strokeWidth={1.75} />;
    case 'imagery-coordination':
      return <Camera className={className} strokeWidth={1.75} />;
    default:
      return <Compass className={className} strokeWidth={1.75} />;
  }
}
