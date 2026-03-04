import { LucideIcon } from 'lucide-react';

interface PageHeaderProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function PageHeader({ icon: Icon, title, description }: PageHeaderProps) {
  return (
    <div className="text-center mb-8">
      <div className="inline-flex p-3 rounded-2xl bg-primary-100 mb-4">
        <Icon className="w-8 h-8 text-primary-600" />
      </div>
      <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
      <p className="text-gray-500 max-w-lg mx-auto">{description}</p>
    </div>
  );
}
