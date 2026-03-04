import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Minimize2,
  Maximize2,
  Crop,
  RotateCw,
  Scissors,
  Layers,
  Upload,
  Zap,
  Download,
  Shield,
  ChevronDown,
  ArrowRight,
} from 'lucide-react';
import ToolCard from '../components/ToolCard';

const tools = [
  {
    title: 'Compress Image',
    description: 'Reduce file size without sacrificing visual quality. Perfect for web optimization.',
    icon: Minimize2,
    to: '/compress',
    gradient: 'bg-gradient-to-br from-blue-500 to-blue-600',
  },
  {
    title: 'Resize & Convert',
    description: 'Change dimensions and convert between JPEG, PNG, WebP, and AVIF formats.',
    icon: Maximize2,
    to: '/resize',
    gradient: 'bg-gradient-to-br from-purple-500 to-purple-600',
  },
  {
    title: 'Crop Image',
    description: 'Interactive cropper with aspect ratio presets like 1:1, 16:9, 4:3, and freeform.',
    icon: Crop,
    to: '/crop',
    gradient: 'bg-gradient-to-br from-emerald-500 to-emerald-600',
  },
  {
    title: 'Rotate & Flip',
    description: 'Rotate images by any angle and flip horizontally or vertically.',
    icon: RotateCw,
    to: '/rotate',
    gradient: 'bg-gradient-to-br from-amber-500 to-orange-500',
  },
  {
    title: 'Remove Background',
    description: 'AI-powered background removal running entirely in your browser. No upload needed.',
    icon: Scissors,
    to: '/remove-bg',
    gradient: 'bg-gradient-to-br from-pink-500 to-rose-500',
  },
  {
    title: 'Bulk Processing',
    description: 'Upload multiple images, batch convert or compress, and download as a single ZIP.',
    icon: Layers,
    to: '/bulk',
    gradient: 'bg-gradient-to-br from-indigo-500 to-violet-500',
  },
];

const steps = [
  { icon: Upload, title: 'Upload', desc: 'Drag & drop or browse to upload your images.' },
  { icon: Zap, title: 'Process', desc: 'Choose your tool and adjust settings as needed.' },
  { icon: Download, title: 'Download', desc: 'Get your optimized images instantly.' },
];

const faqs = [
  {
    q: 'Is this tool free to use?',
    a: 'Yes! All tools are completely free with no watermarks, no sign-ups, and no usage limits.',
  },
  {
    q: 'Are my images uploaded to a server?',
    a: 'Tools like Crop, Rotate, and Background Removal run entirely in your browser — your images never leave your device. Server-side tools (Compress, Resize, Bulk) upload temporarily for processing and are never stored.',
  },
  {
    q: 'What formats are supported?',
    a: 'We support JPEG, PNG, WebP, AVIF, GIF, BMP, and TIFF for input. Output formats include JPEG, PNG, WebP, and AVIF.',
  },
  {
    q: 'Is there a file size limit?',
    a: 'Individual files can be up to 50MB. For bulk processing, you can upload up to 50 images at once.',
  },
  {
    q: 'How does background removal work?',
    a: 'We use @imgly/background-removal which runs an AI model directly in your browser using WebAssembly. No server processing required.',
  },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 via-white to-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.1),transparent_70%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6">
              <Shield className="w-4 h-4" />
              100% Free · No Sign-up · Privacy-first
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
              All-in-One{' '}
              <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
                Image Tools
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-500 mb-8 leading-relaxed">
              Compress, resize, crop, convert, rotate, and remove backgrounds — blazing fast, right in your browser.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/compress"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-colors shadow-lg shadow-primary-200"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#tools"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-gray-700 font-semibold rounded-xl border border-gray-200 hover:border-primary-300 transition-colors"
              >
                Explore Tools
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section id="tools" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Powerful Image Tools</h2>
          <p className="text-gray-500 max-w-lg mx-auto">Everything you need to optimize and transform your images in one place.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <ToolCard key={tool.to} {...tool} />
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">How It Works</h2>
            <p className="text-gray-500">Three simple steps to transform your images.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map((step, i) => (
              <div key={i} className="text-center">
                <div className="inline-flex p-4 rounded-2xl bg-white border border-gray-200 shadow-sm mb-4">
                  <step.icon className="w-8 h-8 text-primary-600" />
                </div>
                <div className="text-xs font-bold text-primary-600 mb-1">STEP {i + 1}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{step.title}</h3>
                <p className="text-sm text-gray-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-3xl p-10 sm:p-14 text-center text-white">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to optimize your images?</h2>
          <p className="text-primary-100 text-lg mb-8 max-w-xl mx-auto">
            No account needed. No watermarks. Just fast, free image processing.
          </p>
          <Link
            to="/compress"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-primary-700 font-semibold rounded-xl hover:bg-primary-50 transition-colors shadow-lg"
          >
            Start Now — It's Free
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-50 border-t border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left"
                >
                  <span className="font-medium text-gray-900">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ml-4 ${
                      openFaq === i ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-4 text-sm text-gray-500 leading-relaxed">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
