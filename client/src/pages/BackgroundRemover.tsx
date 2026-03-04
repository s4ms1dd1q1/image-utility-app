import { useState, useCallback } from 'react';
import { Scissors, Download, RefreshCw } from 'lucide-react';
import { removeBackground } from '@imgly/background-removal';
import PageHeader from '../components/PageHeader';
import UploadZone from '../components/UploadZone';
import ImagePreview from '../components/ImagePreview';

export default function BackgroundRemover() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState('');
  const [resultUrl, setResultUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState('');

  const handleFileSelect = useCallback((files: File[]) => {
    setFile(files[0]);
    setPreview(URL.createObjectURL(files[0]));
    setResultUrl('');
    setProgress('');
  }, []);

  const handleRemove = async () => {
    if (!file) return;
    setLoading(true);
    setProgress('Loading AI model... This may take a moment on first use.');
    try {
      const blob = await removeBackground(file, {
        progress: (key: string, current: number, total: number) => {
          if (total > 0) {
            const pct = Math.round((current / total) * 100);
            setProgress(`${key}: ${pct}%`);
          }
        },
      });
      setResultUrl(URL.createObjectURL(blob));
      setProgress('');
    } catch (err) {
      console.error(err);
      alert('Background removal failed. Try a different image or browser.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setFile(null);
    setPreview('');
    setResultUrl('');
    setProgress('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <PageHeader
        icon={Scissors}
        title="Remove Background"
        description="AI-powered background removal running entirely in your browser. Your images never leave your device."
      />

      {!file ? (
        <UploadZone onFilesSelected={handleFileSelect} />
      ) : (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <div className="flex gap-3">
              <button
                onClick={handleRemove}
                disabled={loading}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 disabled:opacity-50 transition-colors"
              >
                {loading ? (
                  <><RefreshCw className="w-4 h-4 animate-spin" /> Processing...</>
                ) : (
                  <><Scissors className="w-4 h-4" /> Remove Background</>
                )}
              </button>
              <button onClick={reset} className="px-4 py-2.5 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors">
                Reset
              </button>
            </div>
            {progress && (
              <p className="mt-3 text-sm text-primary-600 text-center animate-pulse">{progress}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-2">Original</p>
              <ImagePreview src={preview} onRemove={reset} />
            </div>
            {resultUrl && (
              <div>
                <p className="text-sm font-medium text-gray-500 mb-2">Background Removed</p>
                <ImagePreview src={resultUrl} />
              </div>
            )}
          </div>

          {resultUrl && (
            <div className="flex justify-center">
              <a
                href={resultUrl}
                download="no-background.png"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download PNG
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
