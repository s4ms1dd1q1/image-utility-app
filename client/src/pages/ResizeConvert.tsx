import { useState, useCallback } from 'react';
import { Maximize2, Download, RefreshCw } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import UploadZone from '../components/UploadZone';
import ImagePreview from '../components/ImagePreview';

type ResizeMode = 'dimensions' | 'percentage';

export default function ResizeConvert() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState('');
  const [mode, setMode] = useState<ResizeMode>('dimensions');
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [percentage, setPercentage] = useState('50');
  const [format, setFormat] = useState('webp');
  const [quality, setQuality] = useState(80);
  const [fit, setFit] = useState('inside');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ url: string; width: number; height: number; size: number } | null>(null);

  const handleFileSelect = useCallback((files: File[]) => {
    setFile(files[0]);
    setPreview(URL.createObjectURL(files[0]));
    setResult(null);
  }, []);

  const handleProcess = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('format', format);
      formData.append('quality', quality.toString());
      formData.append('fit', fit);

      if (mode === 'percentage') {
        formData.append('percentage', percentage);
      } else {
        if (width) formData.append('width', width);
        if (height) formData.append('height', height);
      }

      const res = await fetch('/api/images/resize', { method: 'POST', body: formData });
      if (!res.ok) throw new Error('Processing failed');

      const blob = await res.blob();
      setResult({
        url: URL.createObjectURL(blob),
        width: parseInt(res.headers.get('X-Output-Width') || '0'),
        height: parseInt(res.headers.get('X-Output-Height') || '0'),
        size: parseInt(res.headers.get('X-Output-Size') || '0'),
      });
    } catch {
      alert('Failed to process image.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setFile(null);
    setPreview('');
    setResult(null);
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
        icon={Maximize2}
        title="Resize & Convert"
        description="Resize images by dimensions or percentage and convert between formats."
      />

      {!file ? (
        <UploadZone onFilesSelected={handleFileSelect} />
      ) : (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-5">
            {/* Resize Mode */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Resize Mode</label>
              <div className="flex gap-2">
                {(['dimensions', 'percentage'] as ResizeMode[]).map((m) => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    className={`px-4 py-2 text-sm rounded-lg font-medium transition-colors ${
                      mode === m
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {m === 'dimensions' ? 'Width / Height' : 'Percentage'}
                  </button>
                ))}
              </div>
            </div>

            {mode === 'dimensions' ? (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Width (px)</label>
                  <input
                    type="number"
                    value={width}
                    onChange={(e) => setWidth(e.target.value)}
                    placeholder="Auto"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Height (px)</label>
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="Auto"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Fit</label>
                  <select
                    value={fit}
                    onChange={(e) => setFit(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="inside">Inside (contain)</option>
                    <option value="cover">Cover</option>
                    <option value="fill">Fill (stretch)</option>
                  </select>
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Scale: {percentage}%</label>
                <input
                  type="range"
                  min="10"
                  max="200"
                  value={percentage}
                  onChange={(e) => setPercentage(e.target.value)}
                  className="w-full accent-primary-600"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>10%</span>
                  <span>100%</span>
                  <span>200%</span>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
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

            <div className="flex gap-3">
              <button
                onClick={handleProcess}
                disabled={loading}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 disabled:opacity-50 transition-colors"
              >
                {loading ? (
                  <><RefreshCw className="w-4 h-4 animate-spin" /> Processing...</>
                ) : (
                  <><Maximize2 className="w-4 h-4" /> Resize & Convert</>
                )}
              </button>
              <button onClick={reset} className="px-4 py-2.5 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors">
                Reset
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-2">Original</p>
              <ImagePreview src={preview} onRemove={reset} info={file.name} />
            </div>
            {result && (
              <div>
                <p className="text-sm font-medium text-gray-500 mb-2">Result</p>
                <ImagePreview
                  src={result.url}
                  info={`${result.width}×${result.height} · ${formatBytes(result.size)}`}
                />
              </div>
            )}
          </div>

          {result && (
            <div className="flex justify-center">
              <a
                href={result.url}
                download={`resized.${format}`}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download Result
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
