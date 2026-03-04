import { useCallback } from 'react';
import { useDropzone, Accept } from 'react-dropzone';
import { Upload, ImageIcon } from 'lucide-react';

interface UploadZoneProps {
  onFilesSelected: (files: File[]) => void;
  multiple?: boolean;
  accept?: Accept;
  maxSize?: number;
  label?: string;
  sublabel?: string;
}

export default function UploadZone({
  onFilesSelected,
  multiple = false,
  accept = { 'image/*': ['.png', '.jpg', '.jpeg', '.webp', '.avif', '.gif', '.bmp', '.tiff'] },
  maxSize = 50 * 1024 * 1024,
  label = 'Drop your image here, or click to browse',
  sublabel = 'Supports PNG, JPG, WebP, AVIF — up to 50MB',
}: UploadZoneProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) onFilesSelected(acceptedFiles);
    },
    [onFilesSelected]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    multiple,
    maxSize,
  });

  return (
    <div
      {...getRootProps()}
      className={`
        relative border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-200
        ${isDragActive
          ? 'border-primary-400 bg-primary-50 scale-[1.01]'
          : 'border-gray-300 bg-white hover:border-primary-300 hover:bg-gray-50'
        }
      `}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center gap-3">
        <div className={`p-4 rounded-full ${isDragActive ? 'bg-primary-100' : 'bg-gray-100'}`}>
          {isDragActive ? (
            <ImageIcon className="w-8 h-8 text-primary-500" />
          ) : (
            <Upload className="w-8 h-8 text-gray-400" />
          )}
        </div>
        <div>
          <p className="text-base font-medium text-gray-700">{label}</p>
          <p className="text-sm text-gray-400 mt-1">{sublabel}</p>
        </div>
      </div>
    </div>
  );
}
