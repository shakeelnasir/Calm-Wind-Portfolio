import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
}

export function ServiceCard({ title, description, icon, image }: ServiceCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white shadow-sm border border-gray-100 transition-all hover:shadow-xl hover:-translate-y-1">
      {/* Image Overlay */}
      <div className="h-48 w-full overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute bottom-4 left-4 z-20 text-white flex items-center gap-2">
          <div className="p-2 bg-primary/90 rounded-lg">
            {icon}
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-heading font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-6">
          {description}
        </p>
        
        <Link href="/services">
          <a className="inline-flex items-center text-sm font-semibold text-primary hover:text-secondary transition-colors">
            Learn More <ArrowRight size={16} className="ml-2 transition-transform group-hover:translate-x-1" />
          </a>
        </Link>
      </div>
    </div>
  );
}
