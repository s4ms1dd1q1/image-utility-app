import { useState, useCallback } from 'react';
import { Layers, Download, RefreshCw, X, FileImage } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import UploadZone from '../components/UploadZone';

export default function BulkProcessing() {
  const [files, setFiles] = useState<File[]>([]);
  const [format, setFormat] = useState('webp');
  const [quality, setQuality] = useState(80);
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFilesSelected = useCallback((newFiles: File[]) => {
    setFiles((prev) => [...prev, ...newFiles]);
  }, []);

  const removeFile = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleProcess = async () => {
    if (files.length === 0) return;
    setLoading(true);
    try {
      const formData = new FormData();
      files.forEach((f) => formData.append('images', f));
      formData.append('format', format);
      formData.append('quality', quality.toString());
      if (width) formData.append('width', width);
      if (height) formData.append('height', height);

      const res = await fetch('/api/images/bulk', { method: 'POST', body: formData });
      if (!res.ok) throw new Error('Bulk processing failed');

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'processed-images.zip';
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      alert('Bulk processing failed.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setFiles([]);
  };

  const formatBytes = (b: number) => {
    if (!b) return '0 B';
    const k = 1024;
    const s = ['B', 'KB', 'MB'];
    const i = Math.floor(Math.log(b) / Math.log(k));
    return (b / Math.pow(k, i)).toFixed(1) + ' ' + s[i];
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <PageHeader
        icon={Layers}
        title="Bulk Processing"
        description="Upload multiple images, convert and resize them all, then download as a single ZIP file."
      />

      <UploadZone
        onFilesSelected={handleFilesSelected}
        multiple
        label="Drop multiple images here, or click to browse"
        sublabel="Select up to 50 images at once"
      />

      {files.length > 0 && (
        <div className="mt-6 space-y-6">
          {/* File list */}
          <div className="bg-white rounded-2xl border border-gray-200 p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-gray-700">{files.length} image{files.length > 1 ? 's' : ''} selected</span>
              <button onClick={reset} className="text-xs text-red-500 hover:text-red-700">Clear all</button>
            </div>
            <div className="max-h-48 overflow-y-auto space-y-1">
              {files.map((f, i) => (
                <div key={i} className="flex items-center justify-between px-3 py-2 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2 min-w-0">
                    <FileImage className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    <span className="text-sm text-gray-700 truncate">{f.name}</span>
                    <span className="text-xs text-gray-400 flex-shrink-0">{formatBytes(f.size)}</span>
                  </div>
                  <button onClick={() => removeFile(i)} className="p-1 text-gray-400 hover:text-red-500">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Settings */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Output Format</label>
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="jpeg">JPEG</option>
                  <option value="png">PNG</option>
                  <option value="webp">WebP</option>
                  <option value="avif">AVIF</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Quality: {quality}%</label>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={quality}
                  onChange={(e) => setQuality(parseInt(e.target.value))}
                  className="w-full accent-primary-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Max Width (optional)</label>
                <input
                  type="number"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                  placeholder="No resize"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Max Height (optional)</label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="No resize"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            <button
              onClick={handleProcess}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 disabled:opacity-50 transition-colors"
            >
              {loading ? (
                <><RefreshCw className="w-4 h-4 animate-spin" /> Processing {files.length} images...</>
              ) : (
                <><Download className="w-4 h-4" /> Process & Download ZIP</>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
