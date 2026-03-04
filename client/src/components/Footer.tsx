import { Image, Github, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 text-white font-bold text-lg mb-3">
              <Image className="w-6 h-6 text-primary-400" />
              ImageKit
            </Link>
            <p className="text-sm leading-relaxed max-w-sm">
              Free, fast, and private image processing tools. Compress, resize, crop, convert, and remove backgrounds — all in one place.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Tools</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/compress" className="hover:text-white transition-colors">Compress</Link></li>
              <li><Link to="/resize" className="hover:text-white transition-colors">Resize & Convert</Link></li>
              <li><Link to="/crop" className="hover:text-white transition-colors">Crop</Link></li>
              <li><Link to="/rotate" className="hover:text-white transition-colors">Rotate & Flip</Link></li>
              <li><Link to="/remove-bg" className="hover:text-white transition-colors">Remove Background</Link></li>
              <li><Link to="/bulk" className="hover:text-white transition-colors">Bulk Processing</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Connect</h4>
            <div className="flex gap-3">
              <a href="#" className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} ImageKit. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
