import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@assets/logo_calmwindfilms_1765260066601.jpg";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Our Process", href: "/process" },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2">
              <img 
                src={logo} 
                alt="Calm Wind Films Logo" 
                className="h-12 w-auto object-contain" 
              />
              <span className="hidden md:block font-heading font-bold text-xl text-gray-900 tracking-tight">
                CALM WIND FILMS
              </span>
            </a>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <a 
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    location === item.href 
                      ? "text-primary font-bold" 
                      : "text-gray-600"
                  }`}
                >
                  {item.label}
                </a>
              </Link>
            ))}
            <Link href="/get-quote">
              <Button className="bg-primary hover:bg-primary/90 text-white font-semibold rounded-full px-6">
                Get A Quote
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-gray-600 hover:text-primary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 shadow-lg animate-in slide-in-from-top-5">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <a 
                  className={`block text-base font-medium py-2 ${
                    location === item.href 
                      ? "text-primary" 
                      : "text-gray-600"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              </Link>
            ))}
            <Link href="/get-quote">
              <Button className="w-full bg-primary hover:bg-primary/90 text-white mt-2" onClick={() => setIsOpen(false)}>
                Get A Quote
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
