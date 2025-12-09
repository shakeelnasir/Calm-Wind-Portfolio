import { motion } from "framer-motion";
import meetingImg from "@assets/stock_images/creative_agency_meet_9f0644c7.jpg";

export function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Page Header */}
      <div className="bg-gray-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">About Us</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            The story behind Calm Wind Films and the passion that drives us.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-heading font-bold text-gray-900 mb-6 relative">
              Who We Are
              <span className="absolute -bottom-2 left-0 w-20 h-1 bg-secondary rounded-full"></span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Calm Wind Films is a dynamic creative agency based in Pakistan, dedicated to the art of visual storytelling. We believe that every brand, every person, and every event has a unique story waiting to be told.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Founded by a group of passionate filmmakers and photographers, we have grown into a full-service production house. We combine artistic flair with technical precision to deliver content that not only looks beautiful but also achieves your strategic goals.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Our name, "Calm Wind," reflects our philosophy: amidst the chaos of production, we bring a calm, focused, and steady approach to capture the perfect moment.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-primary/10 transform rotate-3 rounded-2xl" />
            <img 
              src={meetingImg} 
              alt="Team Meeting" 
              className="relative z-10 rounded-2xl shadow-xl w-full"
            />
          </motion.div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <div className="bg-gray-50 p-10 rounded-2xl border border-gray-100">
            <h3 className="text-2xl font-heading font-bold text-primary mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To empower businesses and individuals in Pakistan with world-class visual content that elevates their brand identity and preserves their most cherished memories.
            </p>
          </div>
          <div className="bg-gray-50 p-10 rounded-2xl border border-gray-100">
            <h3 className="text-2xl font-heading font-bold text-secondary mb-4">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To be the leading creative production agency in the region, known for our innovation, reliability, and the ability to turn simple ideas into cinematic experiences.
            </p>
          </div>
        </div>

        {/* Team Section (Mock) */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">Meet The Team</h2>
            <p className="text-gray-500">The creative minds behind the camera.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="text-center group">
                <div className="w-48 h-48 mx-auto bg-gray-200 rounded-full mb-6 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gray-300 animate-pulse" /> 
                  {/* Placeholder for team images */}
                </div>
                <h3 className="text-xl font-bold text-gray-900">Creative Professional {i}</h3>
                <p className="text-primary font-medium mb-2">
                  {i === 1 ? "Director & Founder" : i === 2 ? "Head of Photography" : "Lead Editor"}
                </p>
                <p className="text-gray-500 text-sm px-4">
                  passionate about visual storytelling and bringing ideas to life through the lens.
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
