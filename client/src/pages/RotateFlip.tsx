import { useState, useCallback, useRef, useEffect } from 'react';
import { RotateCw, RotateCcw, FlipHorizontal, FlipVertical, Download } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import UploadZone from '../components/UploadZone';

export default function RotateFlip() {
  const [imageSrc, setImageSrc] = useState('');
  const [rotation, setRotation] = useState(0);
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const handleFileSelect = useCallback((files: File[]) => {
    const reader = new FileReader();
    reader.onload = () => {
      setImageSrc(reader.result as string);
      setRotation(0);
      setFlipH(false);
      setFlipV(false);
    };
    reader.readAsDataURL(files[0]);
  }, []);

  useEffect(() => {
    if (!imageSrc) return;
    const img = new Image();
    img.onload = () => {
      imgRef.current = img;
      drawCanvas();
    };
    img.src = imageSrc;
  }, [imageSrc]);

  useEffect(() => {
    drawCanvas();
  }, [rotation, flipH, flipV]);

  const drawCanvas = () => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img) return;

    const ctx = canvas.getContext('2d')!;
    const rad = (rotation * Math.PI) / 180;
    const sin = Math.abs(Math.sin(rad));
    const cos = Math.abs(Math.cos(rad));
    const w = img.width * cos + img.height * sin;
    const h = img.width * sin + img.height * cos;

    canvas.width = w;
    canvas.height = h;

    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate(rad);
    ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
    ctx.drawImage(img, -img.width / 2, -img.height / 2);
    ctx.restore();
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'transformed.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const reset = () => {
    setImageSrc('');
    setRotation(0);
    setFlipH(false);
    setFlipV(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <PageHeader
        icon={RotateCw}
        title="Rotate & Flip"
        description="Rotate images by any angle and flip horizontally or vertically. Client-side processing."
      />

      {!imageSrc ? (
        <UploadZone onFilesSelected={handleFileSelect} />
      ) : (
        <div className="space-y-6">
          {/* Canvas preview */}
          <div className="bg-[repeating-conic-gradient(#f3f4f6_0%_25%,#fff_0%_50%)] bg-[length:20px_20px] rounded-2xl border border-gray-200 p-4 flex justify-center overflow-auto">
            <canvas
              ref={canvasRef}
              className="max-w-full max-h-[400px] object-contain"
            />
          </div>

          {/* Controls */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rotation: {rotation}°
              </label>
              <input
                type="range"
                min="0"
                max="360"
                step="1"
                value={rotation}
                onChange={(e) => setRotation(parseInt(e.target.value))}
                className="w-full accent-primary-600"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setRotation((r) => (r + 90) % 360)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm font-medium transition-colors"
              >
                <RotateCw className="w-4 h-4" /> +90°
              </button>
              <button
                onClick={() => setRotation((r) => (r + 270) % 360)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm font-medium transition-colors"
              >
                <RotateCcw className="w-4 h-4" /> -90°
              </button>
              <button
                onClick={() => setFlipH((f) => !f)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  flipH ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <FlipHorizontal className="w-4 h-4" /> Flip H
              </button>
              <button
                onClick={() => setFlipV((f) => !f)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  flipV ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <FlipVertical className="w-4 h-4" /> Flip V
              </button>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={handleDownload}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 transition-colors"
              >
                <Download className="w-4 h-4" /> Download
              </button>
              <button onClick={reset} className="px-4 py-2.5 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors">
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
