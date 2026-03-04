import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Image,
  ChevronDown,
  Minimize2,
  Maximize2,
  Crop,
  RotateCw,
  Scissors,
  Layers,
  Menu,
  X,
} from 'lucide-react';

const products = [
  { name: 'Compress Image', icon: Minimize2, to: '/compress' },
  { name: 'Resize & Convert', icon: Maximize2, to: '/resize' },
  { name: 'Crop Image', icon: Crop, to: '/crop' },
  { name: 'Rotate & Flip', icon: RotateCw, to: '/rotate' },
  { name: 'Remove Background', icon: Scissors, to: '/remove-bg' },
  { name: 'Bulk Processing', icon: Layers, to: '/bulk' },
];

export default function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-bold text-xl text-primary-600">
            <Image className="w-7 h-7" />
            <span>ImageKit</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {/* Products Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors">
                Products
                <ChevronDown className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {dropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 animate-in fade-in slide-in-from-top-2">
                  {products.map((p) => (
                    <Link
                      key={p.to}
                      to={p.to}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <p.icon className="w-4 h-4" />
                      {p.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/compress" className="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors">
              Compress
            </Link>
            <Link to="/resize" className="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors">
              Resize
            </Link>
            <Link to="/remove-bg" className="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors">
              Remove BG
            </Link>
            <Link to="/bulk" className="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors">
              Bulk
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-gray-600"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <div className="px-4 py-4 space-y-1">
            {products.map((p) => (
              <Link
                key={p.to}
                to={p.to}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                <p.icon className="w-4 h-4" />
                {p.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
