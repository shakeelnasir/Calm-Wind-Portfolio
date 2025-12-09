import { Link } from "wouter";
import logo from "@assets/logo_calmwindfilms_1765260066601.jpg";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/">
              <a className="flex items-center gap-2 mb-6">
                <img 
                  src={logo} 
                  alt="Calm Wind Films" 
                  className="h-10 w-auto" 
                />
                <span className="font-heading font-bold text-lg text-gray-900">
                  CALM WIND FILMS
                </span>
              </a>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              A premier creative agency in Pakistan delivering exceptional photography, 
              video production, and editing services that tell your story with impact.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-gray-900 mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/"><a className="text-gray-500 hover:text-primary text-sm">Home</a></Link></li>
              <li><Link href="/services"><a className="text-gray-500 hover:text-primary text-sm">Services</a></Link></li>
              <li><Link href="/process"><a className="text-gray-500 hover:text-primary text-sm">Our Process</a></Link></li>
              <li><Link href="/about"><a className="text-gray-500 hover:text-primary text-sm">About Us</a></Link></li>
              <li><Link href="/contact"><a className="text-gray-500 hover:text-primary text-sm">Contact Us</a></Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-bold text-gray-900 mb-6">Our Services</h4>
            <ul className="space-y-3">
              <li className="text-gray-500 text-sm">Corporate Video</li>
              <li className="text-gray-500 text-sm">Product Photography</li>
              <li className="text-gray-500 text-sm">Event Coverage</li>
              <li className="text-gray-500 text-sm">Post-Production</li>
              <li className="text-gray-500 text-sm">Documentaries</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-bold text-gray-900 mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary mt-0.5 shrink-0" />
                <span className="text-gray-500 text-sm">
                  123 Creative Studio Lane,<br />
                  Lahore, Pakistan
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary shrink-0" />
                <span className="text-gray-500 text-sm">+92 300 1234567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary shrink-0" />
                <span className="text-gray-500 text-sm">hello@calmwindfilms.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-xs">
            &copy; {new Date().getFullYear()} Calm Wind Films. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-gray-600 text-xs">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-gray-600 text-xs">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
