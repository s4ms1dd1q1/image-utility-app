import { useState, useCallback } from 'react';
import { Minimize2, Download, RefreshCw } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import UploadZone from '../components/UploadZone';
import ImagePreview from '../components/ImagePreview';

export default function CompressImage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>('');
  const [quality, setQuality] = useState(75);
  const [format, setFormat] = useState('jpeg');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ url: string; originalSize: number; compressedSize: number } | null>(null);

  const handleFileSelect = useCallback((files: File[]) => {
    const f = files[0];
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setResult(null);
  }, []);

  const handleCompress = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('quality', quality.toString());
      formData.append('format', format);

      const res = await fetch('/api/images/compress', { method: 'POST', body: formData });

      if (!res.ok) throw new Error('Compression failed');

      const blob = await res.blob();
      const originalSize = parseInt(res.headers.get('X-Original-Size') || '0');
      const compressedSize = parseInt(res.headers.get('X-Compressed-Size') || '0');

      setResult({
        url: URL.createObjectURL(blob),
        originalSize,
        compressedSize,
      });
    } catch (err) {
      console.error(err);
      alert('Failed to compress image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setFile(null);
    setPreview('');
    setResult(null);
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const savings = result ? Math.round((1 - result.compressedSize / result.originalSize) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <PageHeader
        icon={Minimize2}
        title="Compress Image"
        description="Reduce file size while maintaining visual quality. Perfect for web optimization."
      />

      {!file ? (
        <UploadZone onFilesSelected={handleFileSelect} />
      ) : (
        <div className="space-y-6">
          {/* Controls */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quality: {quality}%
                </label>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={quality}
                  onChange={(e) => setQuality(parseInt(e.target.value))}
                  className="w-full accent-primary-600"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>Smallest</span>
                  <span>Best quality</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Output Format
                </label>
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="jpeg">JPEG</option>
                  <option value="png">PNG</option>
                  <option value="webp">WebP</option>
                  <option value="avif">AVIF</option>
                </select>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={handleCompress}
                disabled={loading}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 disabled:opacity-50 transition-colors"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Compressing...
                  </>
                ) : (
                  <>
                    <Minimize2 className="w-4 h-4" />
                    Compress
                  </>
                )}
              </button>
              <button
                onClick={reset}
                className="px-4 py-2.5 border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Preview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-2">Original</p>
              <ImagePreview
                src={preview}
                onRemove={reset}
                info={`${file.name} · ${formatBytes(file.size)}`}
              />
            </div>
            {result && (
              <div>
                <p className="text-sm font-medium text-gray-500 mb-2">Compressed</p>
                <ImagePreview
                  src={result.url}
                  info={`${formatBytes(result.compressedSize)} · ${savings}% smaller`}
                />
              </div>
            )}
          </div>

          {/* Result stats */}
          {result && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <p className="text-emerald-800 font-semibold text-lg">
                    Saved {savings}% ({formatBytes(result.originalSize - result.compressedSize)})
                  </p>
                  <p className="text-emerald-600 text-sm">
                    {formatBytes(result.originalSize)} → {formatBytes(result.compressedSize)}
                  </p>
                </div>
                <a
                  href={result.url}
                  download={`compressed.${format}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 text-white font-medium rounded-xl hover:bg-emerald-700 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download
                </a>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
