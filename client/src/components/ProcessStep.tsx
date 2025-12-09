interface ProcessStepProps {
  number: string;
  title: string;
  description: string;
  isLast?: boolean;
}

export function ProcessStep({ number, title, description, isLast = false }: ProcessStepProps) {
  return (
    <div className="relative flex gap-8 group">
      {/* Connector Line */}
      {!isLast && (
        <div className="absolute left-[27px] top-16 bottom-0 w-[2px] bg-gray-100 group-hover:bg-primary/20 transition-colors" />
      )}
      
      {/* Number Bubble */}
      <div className="shrink-0 relative z-10">
        <div className="w-14 h-14 rounded-full bg-white border-2 border-primary/20 flex items-center justify-center text-primary font-heading font-bold text-xl shadow-sm group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300">
          {number}
        </div>
      </div>

      {/* Content */}
      <div className="pb-12 pt-2">
        <h3 className="text-2xl font-heading font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-gray-500 leading-relaxed text-lg">
          {description}
        </p>
      </div>
    </div>
  );
}
