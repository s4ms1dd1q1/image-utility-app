import { Link } from 'react-router-dom';
import { LucideIcon, ArrowRight } from 'lucide-react';

interface ToolCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  to: string;
  gradient: string;
}

export default function ToolCard({ title, description, icon: Icon, to, gradient }: ToolCardProps) {
  return (
    <Link
      to={to}
      className="group relative bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-xl hover:border-primary-200 transition-all duration-300 hover:-translate-y-1"
    >
      <div className={`inline-flex p-3 rounded-xl ${gradient} mb-4`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed mb-4">{description}</p>
      <div className="flex items-center text-sm font-medium text-primary-600 group-hover:text-primary-700 transition-colors">
        Try now
        <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
}
