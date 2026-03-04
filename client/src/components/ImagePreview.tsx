import { X } from 'lucide-react';

interface ImagePreviewProps {
  src: string;
  alt?: string;
  onRemove?: () => void;
  className?: string;
  info?: string;
}

export default function ImagePreview({ src, alt = 'Preview', onRemove, className = '', info }: ImagePreviewProps) {
  return (
    <div className={`relative group rounded-xl overflow-hidden border border-gray-200 bg-[repeating-conic-gradient(#f3f4f6_0%_25%,#fff_0%_50%)] bg-[length:20px_20px] ${className}`}>
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-contain max-h-[400px]"
      />
      {onRemove && (
        <button
          onClick={onRemove}
          className="absolute top-2 right-2 p-1.5 bg-black/60 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80"
        >
          <X className="w-4 h-4" />
        </button>
      )}
      {info && (
        <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs px-3 py-1.5 backdrop-blur-sm">
          {info}
        </div>
      )}
    </div>
  );
}
