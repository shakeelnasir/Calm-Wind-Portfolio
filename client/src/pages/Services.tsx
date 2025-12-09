import { motion } from "framer-motion";
import { Camera, Video, Film, Mic, Monitor, Image as ImageIcon } from "lucide-react";
import { ServiceCard } from "@/components/ServiceCard";
import editingImg from "@assets/stock_images/video_editing_suite__12a155ad.jpg";
import photoImg from "@assets/stock_images/professional_photogr_514c67a8.jpg";
import setImg from "@assets/stock_images/professional_film_pr_d14ab3af.jpg";

export function Services() {
  const services = [
    {
      title: "Commercial Video Production",
      description: "TV commercials, digital ads, and promotional videos designed to sell your product and build brand awareness.",
      icon: <Video size={24} className="text-white" />,
      image: setImg
    },
    {
      title: "Corporate Filmmaking",
      description: "Company profiles, internal training videos, and executive messages that communicate your corporate values.",
      icon: <Monitor size={24} className="text-white" />,
      image: editingImg
    },
    {
      title: "Event Coverage",
      description: "Comprehensive coverage of corporate events, weddings, conferences, and launch parties.",
      icon: <Camera size={24} className="text-white" />,
      image: photoImg
    },
    {
      title: "Product Photography",
      description: "High-end product shoots for e-commerce, catalogs, and marketing materials that make your products shine.",
      icon: <ImageIcon size={24} className="text-white" />,
      image: photoImg
    },
    {
      title: "Post-Production & Editing",
      description: "Professional editing, color grading, motion graphics, and VFX to polish your footage.",
      icon: <Film size={24} className="text-white" />,
      image: editingImg
    },
    {
      title: "Audio Production",
      description: "Sound design, voiceovers, and audio mixing to ensure your project sounds as good as it looks.",
      icon: <Mic size={24} className="text-white" />,
      image: setImg
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Page Header */}
      <div className="bg-gray-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Our Services</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Comprehensive production solutions tailored to your unique needs.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ServiceCard {...service} />
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Feature Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2">
              <img 
                src={editingImg} 
                alt="Editing Suite" 
                className="rounded-xl shadow-2xl w-full"
              />
            </div>
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl font-heading font-bold text-gray-900 mb-6">Why Choose Us?</h2>
              <ul className="space-y-4">
                {[
                  "State-of-the-art 4K/6K cinema cameras and lighting",
                  "Experienced team of directors, cinematographers, and editors",
                  "Fast turnaround times without compromising quality",
                  "Competitive pricing packages for businesses of all sizes",
                  "Full-service support from pre-production to final delivery"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-primary" />
                    </div>
                    <span className="text-gray-700 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
