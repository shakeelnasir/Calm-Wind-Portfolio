import { ProcessStep } from "@/components/ProcessStep";

export function Process() {
  const steps = [
    {
      number: "01",
      title: "Consultation & Discovery",
      description: "We start by listening. We discuss your goals, target audience, and vision to understand exactly what you need to achieve."
    },
    {
      number: "02",
      title: "Pre-Production",
      description: "Planning is key. We create storyboards, scripts, scout locations, and schedule the shoot to ensure everything runs smoothly."
    },
    {
      number: "03",
      title: "Production",
      description: "Lights, camera, action! Our crew captures high-quality footage and images using state-of-the-art equipment."
    },
    {
      number: "04",
      title: "Post-Production",
      description: "This is where the magic happens. We edit, color grade, add sound design and effects to craft the final narrative."
    },
    {
      number: "05",
      title: "Review & Delivery",
      description: "We present the draft for your feedback. After refining the details, we deliver the final master files in your required formats."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Page Header */}
      <div className="bg-gray-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Our Process</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A seamless journey from concept to reality.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 border border-gray-100 shadow-sm">
            {steps.map((step, index) => (
              <ProcessStep 
                key={index}
                {...step}
                isLast={index === steps.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
