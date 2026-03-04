import { useState, useCallback } from 'react';
import Cropper, { Area } from 'react-easy-crop';
import { Crop, Download, RefreshCw } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import UploadZone from '../components/UploadZone';

const aspectRatios = [
  { label: 'Free', value: undefined },
  { label: '1:1', value: 1 },
  { label: '16:9', value: 16 / 9 },
  { label: '9:16', value: 9 / 16 },
  { label: '4:3', value: 4 / 3 },
  { label: '3:2', value: 3 / 2 },
  { label: '2:3', value: 2 / 3 },
];

async function getCroppedImg(imageSrc: string, crop: Area): Promise<string> {
  const image = new Image();
  image.src = imageSrc;
  await new Promise((resolve) => (image.onload = resolve));

  const canvas = document.createElement('canvas');
  canvas.width = crop.width;
  canvas.height = crop.height;
  const ctx = canvas.getContext('2d')!;

  ctx.drawImage(image, crop.x, crop.y, crop.width, crop.height, 0, 0, crop.width, crop.height);

  return canvas.toDataURL('image/png');
}

export default function ImageCropper() {
  const [imageSrc, setImageSrc] = useState<string>('');
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [aspectIdx, setAspectIdx] = useState(0);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [croppedImage, setCroppedImage] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleFileSelect = useCallback((files: File[]) => {
    const reader = new FileReader();
    reader.onload = () => {
      setImageSrc(reader.result as string);
      setCroppedImage('');
    };
    reader.readAsDataURL(files[0]);
  }, []);

  const onCropComplete = useCallback((_: Area, croppedPixels: Area) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);

  const handleCrop = async () => {
    if (!croppedAreaPixels || !imageSrc) return;
    setLoading(true);
    try {
      const result = await getCroppedImg(imageSrc, croppedAreaPixels);
      setCroppedImage(result);
    } catch {
      alert('Failed to crop image.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setImageSrc('');
    setCroppedImage('');
    setCrop({ x: 0, y: 0 });
    setZoom(1);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <PageHeader
        icon={Crop}
        title="Crop Image"
        description="Interactive image cropper with aspect ratio presets. Runs entirely in your browser."
      />

      {!imageSrc ? (
        <UploadZone onFilesSelected={handleFileSelect} />
      ) : (
        <div className="space-y-6">
          {/* Crop area */}
          <div className="relative bg-gray-900 rounded-2xl overflow-hidden" style={{ height: 400 }}>
            <Cropper
              image={imageSrc}
              crop={crop}
              zoom={zoom}
              aspect={aspectRatios[aspectIdx].value}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={onCropComplete}
            />
          </div>

          {/* Controls */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Aspect Ratio</label>
              <div className="flex flex-wrap gap-2">
                {aspectRatios.map((ar, i) => (
                  <button
                    key={ar.label}
                    onClick={() => setAspectIdx(i)}
                    className={`px-3 py-1.5 text-sm rounded-lg font-medium transition-colors ${
                      aspectIdx === i
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {ar.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Zoom: {zoom.toFixed(1)}x</label>
              <input
                type="range"
                min="1"
                max="5"
                step="0.1"
                value={zoom}
                onChange={(e) => setZoom(parseFloat(e.target.value))}
                className="w-full accent-primary-600"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleCrop}
                disabled={loading}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 disabled:opacity-50 transition-colors"
              >
                {loading ? (
                  <><RefreshCw className="w-4 h-4 animate-spin" /> Cropping...</>
                ) : (
                  <><Crop className="w-4 h-4" /> Crop Image</>
                )}
              </button>
              <button onClick={reset} className="px-4 py-2.5 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors">
                Reset
              </button>
            </div>
          </div>

          {/* Result */}
          {croppedImage && (
            <div className="bg-white rounded-2xl border border-gray-200 p-6 text-center">
              <p className="text-sm font-medium text-gray-500 mb-3">Cropped Result</p>
              <img
                src={croppedImage}
                alt="Cropped"
                className="max-h-[350px] mx-auto rounded-lg border border-gray-200"
              />
              <a
                href={croppedImage}
                download="cropped.png"
                className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
