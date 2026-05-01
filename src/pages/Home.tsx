import React, { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { 
  Menu, X, ChevronRight, Phone, MessageCircle, Star, 
  MapPin, Clock, Mail, Instagram, Facebook, Twitter, 
  ArrowRight, CheckCircle2, ShieldCheck, Gem, Hammer, 
  Sofa, PenTool, LayoutTemplate, Briefcase, Scissors
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Collections", href: "#collections" },
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
    { name: "About", href: "#about" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/90 backdrop-blur-md border-b border-border shadow-sm py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        <a href="#home" onClick={(e) => scrollToSection(e, "#home")} className="text-2xl font-serif font-bold text-foreground tracking-wide">
          LuxeNest<span className="text-primary">.</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors uppercase tracking-wider"
              data-testid={`nav-link-${link.name.toLowerCase()}`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button 
            className="font-serif tracking-wide"
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: "smooth" })}
            data-testid="nav-cta-button"
          >
            Book Consultation
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          data-testid="mobile-menu-toggle"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-background border-b border-border shadow-lg p-4 flex flex-col space-y-4">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className="text-base font-medium text-foreground py-2 border-b border-border/50 hover:text-primary transition-colors"
              data-testid={`mobile-nav-link-${link.name.toLowerCase()}`}
            >
              {link.name}
            </a>
          ))}
          <Button 
            className="w-full mt-4 font-serif"
            onClick={(e) => {
              scrollToSection(e as any, "#contact");
            }}
          >
            Book Consultation
          </Button>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src="/images/hero.png" 
          alt="Luxury Living Room" 
          className="w-full h-full object-cover object-center"
        />
      </div>
      
      <div className="container relative z-20 px-4 md:px-8 text-center text-white mt-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-4xl mx-auto"
        >
          <motion.h1 
            variants={fadeInUp}
            className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium leading-tight mb-6"
          >
            Transform Your Space with Elegant Furniture & Interior Design
          </motion.h1>
          
          <motion.p 
            variants={fadeInUp}
            className="text-lg md:text-xl text-white/90 font-light mb-10 max-w-2xl mx-auto"
          >
            Bespoke, heirloom-quality interiors crafted for those who appreciate quiet confidence and unparalleled craftsmanship.
          </motion.p>
          
          <motion.div 
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Button 
              size="lg" 
              className="w-full sm:w-auto font-serif text-lg px-8 py-6 rounded-none bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => document.querySelector('#collections')?.scrollIntoView({ behavior: "smooth" })}
              data-testid="hero-explore-btn"
            >
              Explore Collections
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="w-full sm:w-auto font-serif text-lg px-8 py-6 rounded-none border-white text-black hover:bg-white hover:text-black transition-colors"
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: "smooth" })}
              data-testid="hero-book-btn"
            >
              Book Consultation
            </Button>
          </motion.div>
          
          <motion.div 
            variants={fadeInUp}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto border-t border-white/20 pt-8"
          >
            <div className="flex items-center justify-center gap-3">
              <Sofa className="w-6 h-6 text-accent" />
              <span className="text-sm tracking-wider uppercase">Custom Furniture</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <PenTool className="w-6 h-6 text-accent" />
              <span className="text-sm tracking-wider uppercase">Interior Design Experts</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <Gem className="w-6 h-6 text-accent" />
              <span className="text-sm tracking-wider uppercase">Premium Materials</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Collections() {
  const collections = [
    { title: "Living Room", image: "/images/col-living.png" },
    { title: "Bedroom", image: "/images/col-bed.png" },
    { title: "Dining Sets", image: "/images/col-dining.png" },
    { title: "Office", image: "/images/col-office.png" },
    { title: "Modular Kitchen", image: "/images/col-kitchen.png" },
    { title: "Luxury Decor", image: "/images/col-decor.png" },
  ];

  return (
    <section id="collections" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <span className="text-sm font-bold tracking-widest text-primary uppercase mb-2 block">Curated Selection</span>
          <h2 className="text-4xl md:text-5xl font-serif text-foreground">Featured Collections</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((item, index) => (
            <motion.div 
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: index * 0.1 } }
              }}
              className="group relative overflow-hidden cursor-pointer"
              data-testid={`collection-card-${item.title.toLowerCase().replace(' ', '-')}`}
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-2xl font-serif text-white mb-2">{item.title}</h3>
                <div className="flex items-center text-white/80 group-hover:text-accent transition-colors">
                  <span className="text-sm uppercase tracking-wider font-medium mr-2">View Collection</span>
                  <ArrowRight size={16} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    { title: "Full Home Interior Design", icon: <LayoutTemplate size={32} />, desc: "Comprehensive design solutions tailored to your lifestyle." },
    { title: "Modular Kitchen Design", icon: <CheckCircle2 size={32} />, desc: "Functional and elegant kitchens built for culinary excellence." },
    { title: "Space Planning", icon: <Scissors size={32} />, desc: "Optimizing flow and spatial harmony in every room." },
    { title: "Custom Furniture Design", icon: <Sofa size={32} />, desc: "Bespoke pieces crafted to fit your space perfectly." },
    { title: "Office Interior Design", icon: <Briefcase size={32} />, desc: "Inspiring workspaces that foster productivity and prestige." },
    { title: "Renovation & Styling", icon: <PenTool size={32} />, desc: "Transforming existing spaces into luxurious environments." },
  ];

  return (
    <section id="services" className="py-24 bg-card">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-widest text-primary uppercase mb-2 block">Our Expertise</span>
          <h2 className="text-4xl md:text-5xl font-serif text-foreground">Interior Design Services</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: index * 0.1 } }
              }}
            >
              <Card className="h-full border-border/50 bg-background hover:border-primary/50 transition-colors duration-300 rounded-none shadow-sm hover:shadow-md">
                <CardContent className="p-8 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-secondary text-primary flex items-center justify-center mb-6">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-serif font-medium mb-3 text-foreground">{service.title}</h3>
                  <p className="text-muted-foreground font-light leading-relaxed">{service.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0, x: -50 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.8 } }
            }}
            className="w-full lg:w-1/2"
          >
            <div className="relative">
              <div className="aspect-[4/5] lg:aspect-square overflow-hidden rounded-sm">
                <img 
                  src="/images/about-studio.png" 
                  alt="Design Studio" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-primary p-8 text-primary-foreground hidden md:flex flex-col justify-center shadow-xl">
                <span className="text-5xl font-serif mb-2">15+</span>
                <span className="text-sm uppercase tracking-wider font-medium">Years of Excellence</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0, x: 50 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.8 } }
            }}
            className="w-full lg:w-1/2"
          >
            <span className="text-sm font-bold tracking-widest text-primary uppercase mb-2 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">Crafting Spaces with Soul and Purpose</h2>
            <p className="text-lg text-muted-foreground font-light leading-relaxed mb-8">
              At LuxeNest Interiors, we believe that luxury is not just an aesthetic—it's a feeling. 
              Our studio dedicates itself to creating environments that whisper craftsmanship, utilizing 
              the finest materials to build heirloom-quality interiors that stand the test of time.
            </p>
            
            <ul className="space-y-4 mb-10">
              {[
                "Award-winning design team with global experience",
                "Exclusive partnerships with master artisans",
                "Sustainable and ethically sourced premium materials",
                "End-to-end project management and execution"
              ].map((point, i) => (
                <li key={i} className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-accent mr-3 flex-shrink-0" />
                  <span className="text-foreground">{point}</span>
                </li>
              ))}
            </ul>
            
            <Button size="lg" className="font-serif rounded-none px-8" data-testid="about-read-more-btn">
              Discover Our Process
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const features = [
    { title: "Personalized Designs", icon: <PenTool size={28} /> },
    { title: "High-Quality Materials", icon: <Gem size={28} /> },
    { title: "Expert Craftsmanship", icon: <Hammer size={28} /> },
    { title: "Complete Installation", icon: <ShieldCheck size={28} /> },
  ];

  return (
    <section className="py-20 bg-primary text-primary-foreground border-t border-border">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-primary-foreground/20">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: index * 0.1 } }
              }}
              className={`flex flex-col items-center text-center p-6 ${index !== 0 ? 'lg:pl-10' : ''}`}
            >
              <div className="mb-4 text-accent">{feature.icon}</div>
              <h3 className="text-xl font-serif font-medium">{feature.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const projects = [
    { title: "Modern Apartment", category: "Residential", image: "/images/proj-apt.png", span: "md:col-span-2 md:row-span-2" },
    { title: "Luxury Villa Living Room", category: "Living Room", image: "/images/proj-villa.png", span: "md:col-span-1 md:row-span-1" },
    { title: "Premium Modular Kitchen", category: "Kitchen", image: "/images/proj-kitchen.jpg", span: "md:col-span-1 md:row-span-1" },
    { title: "Minimal Office Workspace", category: "Commercial", image: "/images/proj-office.jpg", span: "md:col-span-2 md:row-span-1" },
  ];

  return (
    <section id="projects" className="py-24 bg-card">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <span className="text-sm font-bold tracking-widest text-primary uppercase mb-2 block">Portfolio</span>
            <h2 className="text-4xl md:text-5xl font-serif text-foreground">Featured Projects</h2>
          </div>
          <Button variant="outline" className="hidden md:flex rounded-none mt-6 md:mt-0 font-serif border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            View All Projects <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[300px] gap-4">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0, scale: 0.95 },
                visible: { opacity: 1, scale: 1, transition: { duration: 0.6, delay: index * 0.1 } }
              }}
              className={`group relative overflow-hidden cursor-pointer ${project.span}`}
              data-testid={`project-card-${index}`}
            >
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <span className="text-accent text-sm tracking-wider uppercase font-medium mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{project.category}</span>
                <h3 className="text-2xl font-serif text-white mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">{project.title}</h3>
                <div className="inline-flex items-center text-white/90 hover:text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                  <span className="text-sm font-medium uppercase tracking-widest border-b border-accent pb-1">View Project</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <Button variant="outline" className="rounded-none font-serif w-full border-primary text-primary">
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { num: "01", title: "Consultation", desc: "Understanding your vision, lifestyle, and spatial requirements." },
    { num: "02", title: "Design Planning", desc: "Crafting detailed layouts, 3D visualizations, and material selections." },
    { num: "03", title: "Furniture Production", desc: "Meticulous crafting of bespoke pieces by our master artisans." },
    { num: "04", title: "Delivery & Installation", desc: "Flawless execution and styling of your newly transformed space." },
  ];

  return (
    <section className="py-24 bg-background border-t border-border">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-widest text-primary uppercase mb-2 block">How We Work</span>
          <h2 className="text-4xl md:text-5xl font-serif text-foreground">Our Process</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: index * 0.1 } }
              }}
              className="relative"
            >
              <div className="text-6xl font-serif font-bold text-secondary mb-4 opacity-50">{step.num}</div>
              <h3 className="text-xl font-serif font-medium mb-3 text-foreground">{step.title}</h3>
              <p className="text-muted-foreground font-light leading-relaxed">{step.desc}</p>
              
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 -right-4 w-8 border-t border-dashed border-border"></div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BestSellers() {
  const products = [
    { name: "Lumina Sectional Sofa", desc: "Warm cream fabric with solid wood base", price: "$3,200", image: "/images/prod-sofa.jpg" },
    { name: "Auris Dining Table", desc: "Bespoke walnut wood, seating for eight", price: "$2,800", image: "/images/prod-table.jpg" },
    { name: "Serene Queen Bed", desc: "Upholstered headboard, minimalist frame", price: "$1,950", image: "/images/prod-bed.jpg" },
    { name: "Executive Leather Chair", desc: "Ergonomic design, premium tan leather", price: "$850", image: "/images/prod-chair.jpg" },
    { name: "Marble Coffee Table", desc: "Sculptural marble and brass accents", price: "$1,200", image: "/images/prod-coffee.jpg" },
    { name: "Bespoke Wardrobe", desc: "Custom wood finish with glass panels", price: "$4,500", image: "/images/prod-wardrobe.jpg" },
  ];

  return (
    <section className="py-24 bg-card border-t border-border">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-widest text-primary uppercase mb-2 block">Shop</span>
          <h2 className="text-4xl md:text-5xl font-serif text-foreground">Featured Products</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: index * 0.1 } }
              }}
              className="group"
              data-testid={`product-card-${index}`}
            >
              <div className="aspect-square mb-6 overflow-hidden bg-background">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="text-center px-4">
                <h3 className="text-xl font-serif text-foreground mb-2">{product.name}</h3>
                <p className="text-sm text-muted-foreground font-light mb-3">{product.desc}</p>
                <div className="flex flex-col items-center justify-center gap-3">
                  <span className="font-medium text-foreground">From {product.price}</span>
                  <Button variant="link" className="text-primary hover:text-primary/80 font-serif p-0 h-auto uppercase tracking-widest text-xs border-b border-primary/30 rounded-none pb-1 hover:border-primary">
                    Enquire Now
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ConsultationCTA() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-primary">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
      </div>
      <div className="container relative z-10 mx-auto px-4 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-6xl font-serif text-primary-foreground mb-6">Ready to Design Your Dream Space?</h2>
          <p className="text-xl text-primary-foreground/80 font-light mb-10">
            Schedule a private consultation at our showroom or virtually with our lead designers.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              className="w-full sm:w-auto rounded-none bg-accent text-accent-foreground hover:bg-accent/90 font-serif text-lg px-8 py-6"
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: "smooth" })}
              data-testid="cta-book-btn"
            >
              Book Consultation
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="w-full sm:w-auto rounded-none border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary font-serif text-lg px-8 py-6"
              onClick={() => window.open('https://wa.me/919876543210', '_blank')}
              data-testid="cta-whatsapp-btn"
            >
              <MessageCircle className="mr-2 h-5 w-5" /> WhatsApp Us
            </Button>
          </div>
          <p className="mt-8 text-primary-foreground/70 tracking-widest text-sm">CALL US: +91 98765 43210</p>
        </motion.div>
      </div>
    </section>
  );
}

function Testimonials() {
  const reviews = [
    { name: "Sarah Jenkins", role: "Homeowner", avatar: "/images/avatar_1.jpg", rating: 5, text: "LuxeNest completely transformed our villa. Their attention to detail and understanding of our aesthetic was remarkable. The bespoke dining table is the centerpiece of our home.", type: "Full Home Interior" },
    { name: "David Chen", role: "Architect", avatar: "/images/avatar_2.jpg", rating: 5, text: "As an architect, I have high standards for interior execution. The team at LuxeNest delivered flawless craftsmanship on our latest commercial project. Highly recommended.", type: "Office Workspace" },
    { name: "Priya Sharma", role: "Homeowner", avatar: "/images/avatar_1.jpg", rating: 5, text: "From the initial consultation to the final installation, the process was seamless. They understood my vision for a modern minimalist kitchen and executed it perfectly.", type: "Modular Kitchen" },
  ];

  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-widest text-primary uppercase mb-2 block">Client Stories</span>
          <h2 className="text-4xl md:text-5xl font-serif text-foreground">Testimonials</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: index * 0.1 } }
              }}
            >
              <Card className="h-full bg-card border-none shadow-sm p-8 rounded-none">
                <div className="flex gap-1 text-accent mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <p className="text-foreground font-serif italic text-lg leading-relaxed mb-8">"{review.text}"</p>
                <div className="flex items-center mt-auto">
                  <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full object-cover mr-4" />
                  <div>
                    <h4 className="font-medium text-foreground">{review.name}</h4>
                    <p className="text-sm text-muted-foreground">{review.type}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Consultation Request Sent",
        description: "One of our designers will contact you within 24 hours.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-card border-t border-border">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <span className="text-sm font-bold tracking-widest text-primary uppercase mb-2 block">Get In Touch</span>
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">Visit Our Showroom</h2>
            <p className="text-muted-foreground font-light mb-10 leading-relaxed">
              Experience the quality of our materials and craftsmanship firsthand. Book a consultation or drop by our design studio.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-primary mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-medium text-foreground mb-1">Studio & Showroom</h4>
                  <p className="text-muted-foreground font-light">124 Luxury Avenue, Design District<br />Mumbai, 400001</p>
                </div>
              </div>
              <div className="flex items-start">
                <Phone className="w-6 h-6 text-primary mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-medium text-foreground mb-1">Phone</h4>
                  <p className="text-muted-foreground font-light">+91 98765 43210<br />+91 98765 43211</p>
                </div>
              </div>
              <div className="flex items-start">
                <Mail className="w-6 h-6 text-primary mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-medium text-foreground mb-1">Email</h4>
                  <p className="text-muted-foreground font-light">design@luxenest.com</p>
                </div>
              </div>
              <div className="flex items-start">
                <Clock className="w-6 h-6 text-primary mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-medium text-foreground mb-1">Working Hours</h4>
                  <p className="text-muted-foreground font-light">Monday - Saturday: 10:00 AM - 7:00 PM<br />Sunday: By Appointment Only</p>
                </div>
              </div>
            </div>
            
            <div className="h-64 w-full bg-secondary/50 flex items-center justify-center border border-border">
              <p className="text-muted-foreground font-medium uppercase tracking-wider text-sm">[ Google Maps Embed Placeholder ]</p>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="bg-background p-8 md:p-12 shadow-sm border border-border">
              <h3 className="text-2xl font-serif text-foreground mb-6">Book a Consultation</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Full Name</label>
                    <Input required placeholder="John Doe" className="rounded-none border-border/50 focus-visible:ring-primary bg-card" data-testid="contact-name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Phone Number</label>
                    <Input required type="tel" placeholder="+91 90000 00000" className="rounded-none border-border/50 focus-visible:ring-primary bg-card" data-testid="contact-phone" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Email Address</label>
                  <Input required type="email" placeholder="john@example.com" className="rounded-none border-border/50 focus-visible:ring-primary bg-card" data-testid="contact-email" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Project Type</label>
                    <Select required>
                      <SelectTrigger className="rounded-none border-border/50 focus:ring-primary bg-card" data-testid="contact-type">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="full-home">Full Home Interior</SelectItem>
                        <SelectItem value="kitchen">Modular Kitchen</SelectItem>
                        <SelectItem value="office">Office Workspace</SelectItem>
                        <SelectItem value="renovation">Renovation</SelectItem>
                        <SelectItem value="furniture">Custom Furniture</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Budget Range</label>
                    <Select required>
                      <SelectTrigger className="rounded-none border-border/50 focus:ring-primary bg-card" data-testid="contact-budget">
                        <SelectValue placeholder="Select budget" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tier-1">₹5L - ₹10L</SelectItem>
                        <SelectItem value="tier-2">₹10L - ₹25L</SelectItem>
                        <SelectItem value="tier-3">₹25L - ₹50L</SelectItem>
                        <SelectItem value="tier-4">₹50L+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Message / Requirements</label>
                  <Textarea 
                    required 
                    placeholder="Tell us a bit about your space and vision..." 
                    className="min-h-[120px] rounded-none border-border/50 focus-visible:ring-primary bg-card"
                    data-testid="contact-message"
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full font-serif text-lg py-6 rounded-none bg-primary text-primary-foreground hover:bg-primary/90"
                  disabled={isSubmitting}
                  data-testid="contact-submit"
                >
                  {isSubmitting ? "Sending..." : "Submit Request"}
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-sidebar pt-20 pb-10 border-t border-border/10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-serif font-bold text-foreground tracking-wide mb-6">
              LuxeNest<span className="text-primary">.</span>
            </h2>
            <p className="text-muted-foreground font-light mb-6 leading-relaxed">
              Bespoke interior design and premium furniture crafted for elegant living spaces.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors" data-testid="social-instagram">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors" data-testid="social-facebook">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors" data-testid="social-twitter">
                <Twitter size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-serif text-lg text-foreground mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Projects Portfolio', 'Testimonials', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.split(' ')[0].toLowerCase()}`} className="text-muted-foreground hover:text-primary transition-colors text-sm uppercase tracking-wider font-medium">{link}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif text-lg text-foreground mb-6">Services</h4>
            <ul className="space-y-3">
              {['Full Home Design', 'Modular Kitchens', 'Custom Furniture', 'Space Planning', 'Office Interiors'].map((service) => (
                <li key={service}>
                  <a href="#services" className="text-muted-foreground hover:text-primary transition-colors text-sm uppercase tracking-wider font-medium">{service}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif text-lg text-foreground mb-6">Newsletter</h4>
            <p className="text-muted-foreground font-light mb-4 text-sm">Subscribe to receive design inspiration and exclusive offers.</p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <Input 
                type="email" 
                placeholder="Email address" 
                className="rounded-none rounded-l-sm border-r-0 focus-visible:ring-0 focus-visible:ring-offset-0 bg-background"
                data-testid="newsletter-input"
              />
              <Button type="submit" className="rounded-none rounded-r-sm font-serif" data-testid="newsletter-submit">Subscribe</Button>
            </form>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>© 2026 LuxeNest Interiors. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      <a 
        href="tel:+919876543210" 
        className="lg:hidden w-14 h-14 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        data-testid="floating-call-btn"
      >
        <Phone size={24} />
      </a>
      <a 
        href="https://wa.me/919876543210" 
        target="_blank"
        rel="noreferrer"
        className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        data-testid="floating-whatsapp-btn"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <Hero />
      <Collections />
      <Services />
      <About />
      <WhyChooseUs />
      <Projects />
      <Process />
      <BestSellers />
      <ConsultationCTA />
      <Testimonials />
      <Contact />
      <Footer />
      <FloatingButtons />
    </div>
  );
}
