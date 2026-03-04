import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import CompressImage from './pages/CompressImage';
import ResizeConvert from './pages/ResizeConvert';
import ImageCropper from './pages/ImageCropper';
import RotateFlip from './pages/RotateFlip';
import BackgroundRemover from './pages/BackgroundRemover';
import BulkProcessing from './pages/BulkProcessing';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/compress" element={<CompressImage />} />
          <Route path="/resize" element={<ResizeConvert />} />
          <Route path="/crop" element={<ImageCropper />} />
          <Route path="/rotate" element={<RotateFlip />} />
          <Route path="/remove-bg" element={<BackgroundRemover />} />
          <Route path="/bulk" element={<BulkProcessing />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
