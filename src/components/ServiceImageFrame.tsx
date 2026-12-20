import { useState } from 'react';
import {
  BarChart3,
  Briefcase,
  Cloud,
  Code2,
  Cpu,
  GraduationCap,
  Layers,
  Lightbulb,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { SERVICE_IMAGES } from '@/src/assets/serviceImages';

const SERVICE_FALLBACK_ICONS: Record<string, LucideIcon> = {
  'software-web-dev': Code2,
  'ai-solutions': Cpu,
  'data-research': BarChart3,
  'business-automation': Workflow,
  'digital-transformation': Cloud,
  'technology-consultancy': Briefcase,
  'technology-training': GraduationCap,
  'idea-innovation': Lightbulb,
};

interface ServiceImageFrameProps {
  serviceId: string;
  title: string;
  aspectClassName?: string;
}

export function ServiceImageFrame({
  serviceId,
  title,
  aspectClassName = 'aspect-[4/3]',
}: ServiceImageFrameProps) {
  const [hasError, setHasError] = useState(false);
  const imageSrc = SERVICE_IMAGES[serviceId];
  const FallbackIcon = SERVICE_FALLBACK_ICONS[serviceId] ?? Layers;

  if (!imageSrc || hasError) {
    return (
      <div
        className={`relative w-full ${aspectClassName} bg-gradient-to-br from-[#061838] via-[#0A2558] to-[#0052CC] flex flex-col items-center justify-center p-6 text-center`}
      >
        <FallbackIcon className="w-9 h-9 text-white/90" aria-hidden="true" />
        <p className="mt-3 text-xs font-medium text-white/90 max-w-[20ch] leading-snug">
          {title}
        </p>
      </div>
    );
  }

  return (
    <div className={`relative w-full ${aspectClassName} overflow-hidden bg-slate-100 border-b border-slate-100`}>
      <img
        src={imageSrc}
        alt={title}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    </div>
  );
}
