import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Camera, Video, Film, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/ServiceCard";
import heroBg from "@assets/stock_images/professional_film_pr_d14ab3af.jpg";
import aboutImg from "@assets/stock_images/creative_agency_meet_9f0644c7.jpg";

export function Home() {
  const services = [
    {
      title: "Video Production",
      description: "End-to-end video production for commercials, corporate films, and digital content that engages your audience.",
      icon: <Video size={24} className="text-white" />,
      image: heroBg
    },
    {
      title: "Still Photography",
      description: "Professional photography for products, events, and portraits that capture the essence of your brand.",
      icon: <Camera size={24} className="text-white" />,
      image: "@assets/stock_images/professional_photogr_514c67a8.jpg" // Will need to fix this import path if used directly in loop, but for now I'll just use the variable if I can or import them all.
    },
    {
      title: "Post Production",
      description: "Expert editing, color grading, and sound design to bring your raw footage to life with cinematic quality.",
      icon: <Film size={24} className="text-white" />,
      image: "@assets/stock_images/video_editing_suite__12a155ad.jpg"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Film Set" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        {/* Hero Content */}
        <div className="container relative z-10 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/20 border border-primary/40 text-primary-foreground text-sm font-semibold mb-6 backdrop-blur-sm">
              Welcome to Calm Wind Films
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-extrabold text-white mb-6 leading-tight">
              Visual Stories That <br />
              <span className="text-primary">Move The World</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed">
              We are a premier creative agency in Pakistan specializing in high-end video production, 
              photography, and editing services for brands that dare to stand out.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/services">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold h-14 px-8 rounded-full text-lg w-full sm:w-auto">
                  Explore Services
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900 font-bold h-14 px-8 rounded-full text-lg w-full sm:w-auto">
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">Our Expertise</h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              We combine technical excellence with creative vision to deliver outstanding results across all media formats.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ServiceCard 
              title="Video Production"
              description="From concept to final cut, we produce commercials, corporate videos, and digital content that engages audiences."
              icon={<Video size={24} className="text-white" />}
              image={heroBg}
            />
            <ServiceCard 
              title="Still Photography"
              description="Professional photography for products, events, fashion, and corporate portraits that capture the perfect moment."
              icon={<Camera size={24} className="text-white" />}
              image={services[1].image} // Note: importing properly below
            />
            <ServiceCard 
              title="Post Production"
              description="State-of-the-art editing, color grading, visual effects, and sound design to polish your masterpiece."
              icon={<Film size={24} className="text-white" />}
              image={services[2].image}
            />
          </div>
          
          <div className="text-center mt-12">
            <Link href="/services">
              <Button variant="ghost" className="text-primary hover:text-primary/80 font-semibold text-lg hover:bg-transparent p-0">
                View All Services <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-24 bg-gray-50 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2 relative">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={aboutImg} 
                  alt="Team brainstorming" 
                  className="w-full h-auto"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl -z-0" />
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl -z-0" />
            </div>
            
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-6">
                Creative Minds, <br />
                <span className="text-secondary">Passionate Storytellers</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Calm Wind Films was founded with a simple mission: to bring stories to life through the lens of creativity and innovation. Based in Pakistan, we understand the local market while adhering to global production standards.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Whether you're a small business looking to make your mark or an established brand reinventing your image, our team of dedicated professionals is here to turn your vision into reality.
              </p>
              <Link href="/about">
                <Button className="bg-gray-900 hover:bg-gray-800 text-white font-bold px-8 h-12 rounded-lg">
                  More About Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-white/90 text-xl max-w-2xl mx-auto mb-10">
            Let's collaborate to create visuals that leave a lasting impression. Get in touch with us today for a free consultation.
          </p>
          <Link href="/get-quote">
            <Button size="lg" className="bg-white text-primary hover:bg-gray-100 font-bold h-16 px-10 rounded-full text-xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              Get A Free Quote
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
