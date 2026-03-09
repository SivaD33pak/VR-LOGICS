import { motion } from 'motion/react';
import { Link } from 'react-router';
import { 
  Target, Search, Share2, Megaphone, PenTool, Users, Shield, 
  Smartphone, Video, Lightbulb, RefreshCw, Server, Code, 
  AppWindow, Layout, Award, Film, Camera, ArrowRight,
  Mail, Phone, MapPin
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

// Reusable Background Component
const SectionBackground = ({ src, overlayOpacity = "bg-[#050505]/90", hoverOverlayOpacity = "bg-[#050505]/70" }: { src: string, overlayOpacity?: string, hoverOverlayOpacity?: string }) => (
  <div className="absolute inset-0 z-0 overflow-hidden">
    <img 
      src={src} 
      alt="Background" 
      className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
    />
    <div className={`absolute inset-0 ${overlayOpacity} group-hover:${hoverOverlayOpacity} transition-colors duration-1000`} />
  </div>
);

// Glowing Accent
const GlowingGraph = ({ className = "" }: { className?: string }) => (
  <div className={`absolute -z-10 opacity-20 pointer-events-none ${className}`}>
    <div className="w-[300px] h-[300px] bg-[#FF2A2A] rounded-full blur-[150px]" />
  </div>
);

const SERVICES = [
  { icon: Target, title: "Digital Marketing", desc: "Comprehensive marketing strategies for digital growth." },
  { icon: Search, title: "Search Engine Optimization", desc: "Dominate search rankings and drive organic traffic." },
  { icon: Share2, title: "Social Media Marketing", desc: "Build engaging communities across platforms." },
  { icon: Megaphone, title: "Online Advertising", desc: "Data-driven paid campaigns for max ROI." },
  { icon: PenTool, title: "Content Marketing", desc: "Compelling narratives that convert." },
  { icon: Users, title: "Influencer Marketing", desc: "Leverage key voices in your industry." },
  { icon: Shield, title: "Online Reputation Management", desc: "Protect and enhance your brand image." },
  { icon: Smartphone, title: "Mobile App Marketing", desc: "Drive app installs and user retention." },
  { icon: Video, title: "Video Marketing", desc: "Engaging visual stories for modern audiences." },
  { icon: Lightbulb, title: "Digital Consultancy", desc: "Expert guidance for your digital transformation." },
  { icon: RefreshCw, title: "Digital Transformation", desc: "Modernize your business processes." },
  { icon: Server, title: "IT Solutions", desc: "Robust infrastructure and technical support." },
  { icon: Code, title: "Web Development", desc: "Scalable and performant web applications." },
  { icon: AppWindow, title: "Mobile App Development", desc: "Native and cross-platform mobile experiences." },
  { icon: Layout, title: "Custom Website Development", desc: "Tailored websites that fit your unique needs." },
  { icon: Award, title: "Branding", desc: "Crafting memorable and powerful brand identities." },
  { icon: Film, title: "Corporate Video Production", desc: "Professional video assets for enterprise." },
  { icon: Camera, title: "Video Production", desc: "High-quality filming and post-production." }
];

const PROCESS_STEPS = [
  { title: "Discover", desc: "Understanding your business and digital opportunities." },
  { title: "Design", desc: "Building marketing strategies and digital architecture." },
  { title: "Develop", desc: "Creating websites, apps, and digital marketing systems." },
  { title: "Grow", desc: "Scaling brands using data-driven strategies." }
];

const STATS = [
  { value: "100+", label: "Projects Completed" },
  { value: "50+", label: "Businesses Scaled" },
  { value: "300%", label: "Average Marketing Growth" },
  { value: "24/7", label: "Client Support" }
];

const TESTIMONIALS = [
  { name: "Sarah Jenkins", company: "TechFlow Inc.", text: "VR Logics transformed our online presence and helped us reach more customers than ever before.", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80" },
  { name: "Marcus Wright", company: "Elevate Retail", text: "Their strategic approach to digital marketing skyrocketed our Q3 revenue. Absolute game changers.", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80" },
  { name: "Elena Rodriguez", company: "Nova Health", text: "The custom web platform they built is flawless. It completely streamlined our patient onboarding.", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80" },
  { name: "David Chen", company: "NextGen Dynamics", text: "From branding to web development, their team executed our vision perfectly with outstanding performance.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80" }
];

const processContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const processItemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const testimonialScrollRef = useRef<HTMLDivElement>(null);

  const [servicesProgress, setServicesProgress] = useState(0);
  const [testimonialsProgress, setTestimonialsProgress] = useState(0);
  const [isServicesHovered, setIsServicesHovered] = useState(false);
  const [isTestimonialsHovered, setIsTestimonialsHovered] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    handleServicesScroll();
    handleTestimonialsScroll();
    
    window.addEventListener('resize', handleServicesScroll);
    window.addEventListener('resize', handleTestimonialsScroll);
    return () => {
      window.removeEventListener('resize', handleServicesScroll);
      window.removeEventListener('resize', handleTestimonialsScroll);
    };
  }, []);

  // Handle Scroll Progress for Services
  const handleServicesScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    if (scrollWidth === clientWidth) return;
    const progress = (scrollLeft / (scrollWidth - clientWidth)) * 100;
    setServicesProgress(progress || 0);
  };

  // Handle Scroll Progress for Testimonials
  const handleTestimonialsScroll = () => {
    if (!testimonialScrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = testimonialScrollRef.current;
    if (scrollWidth === clientWidth) return;
    const progress = (scrollLeft / (scrollWidth - clientWidth)) * 100;
    setTestimonialsProgress(progress || 0);
  };

  // Auto-scroll logic for Services Carousel
  useEffect(() => {
    if (isServicesHovered) return;
    const interval = setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        if (Math.ceil(scrollLeft + clientWidth) >= scrollWidth - 10) {
          scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          scrollRef.current.scrollBy({ left: 344, behavior: 'smooth' }); // 320 width + 24 gap
        }
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [isServicesHovered]);

  // Auto-scroll logic for Testimonials Carousel
  useEffect(() => {
    if (isTestimonialsHovered) return;
    const interval = setInterval(() => {
      if (testimonialScrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = testimonialScrollRef.current;
        if (Math.ceil(scrollLeft + clientWidth) >= scrollWidth - 10) {
          testimonialScrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          const isMobile = window.innerWidth < 768;
          testimonialScrollRef.current.scrollBy({ left: isMobile ? 374 : 474, behavior: 'smooth' });
        }
      }
    }, 4000);
    return () => clearInterval(interval);
  }, [isTestimonialsHovered]);

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-hidden font-sans selection:bg-[#FF2A2A] selection:text-white">
      
      {/* SECTION 1 — HERO SECTION */}
      <section className="relative h-screen flex flex-col justify-center items-center px-6 text-center group">
        <SectionBackground 
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2000&q=80" 
          overlayOpacity="bg-[#050505]/80"
          hoverOverlayOpacity="bg-[#050505]/40"
        />
        
        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter mb-6 leading-none"
          >
            VR LOGICS<span className="text-[#FF2A2A]">.</span>
          </motion.h1>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-2xl md:text-4xl font-light tracking-widest uppercase mb-12 text-neutral-300"
          >
            Where Vision Meets Reality
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <Link to="/contact" className="bg-[#FF2A2A] text-white px-10 py-5 font-bold uppercase tracking-widest text-sm hover:bg-white hover:text-black transition-all duration-300 shadow-[0_0_30px_rgba(255,42,42,0.3)] hover:shadow-[0_0_40px_rgba(255,255,255,0.5)]">
              Start Your Project
            </Link>
            <Link to="/services" className="border border-white/20 bg-black/50 backdrop-blur-sm text-white px-10 py-5 font-bold uppercase tracking-widest text-sm hover:border-[#FF2A2A] hover:bg-[#FF2A2A]/10 transition-all duration-300">
              Explore Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 — OUR SERVICES */}
      <section className="relative py-32 group border-y border-white/5">
        <SectionBackground 
          src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=2000&q=80" 
          overlayOpacity="bg-[#0A0A0A]/95"
          hoverOverlayOpacity="bg-[#0A0A0A]/85"
        />
        <GlowingGraph className="left-[-100px] top-1/2" />
        
        <div className="relative z-10 max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="mb-16">
            <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-4">
              Our <span className="text-[#FF2A2A]">Services</span>
            </h2>
            <h3 className="text-xl text-neutral-400 font-light max-w-2xl">
              Complete digital solutions to build, grow, and scale your brand.
            </h3>
            <div className="h-1 w-24 bg-[#FF2A2A] mt-8" />
          </div>

          {/* Horizontal Scroll Carousel */}
          <div 
            ref={scrollRef}
            onScroll={handleServicesScroll}
            onMouseEnter={() => setIsServicesHovered(true)}
            onMouseLeave={() => setIsServicesHovered(false)}
            className="flex overflow-x-auto gap-6 pb-12 snap-x snap-mandatory scroll-smooth hide-scrollbar -mx-6 px-6 md:mx-0 md:px-0"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {SERVICES.map((service, idx) => (
              <div 
                key={idx} 
                className="min-w-[320px] max-w-[320px] snap-start bg-[#111]/80 backdrop-blur-md border border-white/5 p-8 rounded-xl hover:border-[#FF2A2A]/50 hover:-translate-y-2 transition-all duration-300 group/card relative overflow-hidden flex flex-col"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF2A2A] opacity-0 group-hover/card:opacity-10 blur-[50px] transition-opacity duration-500 rounded-full" />
                <div className="w-14 h-14 bg-black border border-white/10 rounded-lg flex items-center justify-center mb-6 text-[#FF2A2A] group-hover/card:scale-110 group-hover/card:bg-[#FF2A2A]/10 transition-all duration-300">
                  <service.icon size={24} strokeWidth={1.5} />
                </div>
                <h4 className="text-xl font-bold mb-3 uppercase tracking-wide">{service.title}</h4>
                <p className="text-neutral-400 text-sm leading-relaxed">{service.desc}</p>
                <div className="mt-auto pt-6 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 flex items-center gap-2 text-[#FF2A2A] text-sm font-bold uppercase tracking-widest">
                  Learn More <ArrowRight size={16} />
                </div>
              </div>
            ))}
          </div>

          {/* Carousel Tracking Slider */}
          <div className="mt-4 h-1 w-full max-w-md mx-auto bg-white/10 rounded-full relative">
            <div 
              className="absolute top-0 left-0 h-full bg-[#FF2A2A] rounded-full transition-all duration-100 ease-out shadow-[0_0_10px_rgba(255,42,42,0.8)]"
              style={{ 
                width: '15%', 
                left: `${servicesProgress * 0.85}%` 
              }}
            />
          </div>
        </div>
      </section>

      {/* SECTION 3 — WHO WE ARE */}
      <section className="relative py-32 bg-[#050505] overflow-hidden">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="relative z-10">
            <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-8">
              Who We <span className="text-[#FF2A2A]">Are</span>
            </h2>
            <p className="text-2xl md:text-3xl text-white font-light leading-tight mb-8 border-l-2 border-[#FF2A2A] pl-6">
              We are the digital architects that design the future of your brand.
            </p>
            <p className="text-lg text-neutral-400 leading-relaxed mb-10">
              VR Logics combines marketing strategy, technology innovation, and creative design to build powerful digital experiences. Our team helps businesses grow through intelligent marketing systems, modern digital platforms, and strong brand identity.
            </p>
            <Link to="/about" className="inline-flex items-center gap-3 text-white font-bold uppercase tracking-widest text-sm hover:text-[#FF2A2A] transition-colors group">
              Discover Our Story
              <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#FF2A2A] transition-colors">
                <ArrowRight size={16} />
              </div>
            </Link>
          </div>
          
          <div className="relative aspect-square lg:aspect-[4/5] rounded-2xl overflow-hidden group border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80" 
              alt="Futuristic Digital Architecture" 
              className="absolute inset-0 w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#050505] via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-700" />
          </div>
        </div>
      </section>

      {/* SECTION 4 — OUR PROCESS */}
      <section className="relative py-32 group border-y border-white/5">
        <SectionBackground 
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2000&q=80" 
          overlayOpacity="bg-[#050505]/95"
          hoverOverlayOpacity="bg-[#050505]/80"
        />
        <GlowingGraph className="right-[-100px] top-1/2" />
        
        <div className="relative z-10 max-w-[1600px] mx-auto px-6 md:px-12 text-center">
          <div className="mb-24">
            <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-6">
              How We <span className="text-[#FF2A2A]">Work</span>
            </h2>
            <div className="h-1 w-24 bg-[#FF2A2A] mx-auto" />
          </div>

          <motion.div 
            variants={processContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative"
          >
            {/* Connector Line */}
            <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[1px] bg-white/10" />

            {PROCESS_STEPS.map((step, idx) => (
              <motion.div key={idx} variants={processItemVariants} className="relative z-10 flex flex-col items-center group/step">
                <div className="w-24 h-24 bg-[#111] border border-white/10 rounded-2xl flex items-center justify-center mb-8 relative overflow-hidden group-hover/step:border-[#FF2A2A] transition-colors duration-500 shadow-xl">
                  <div className="absolute inset-0 bg-[#FF2A2A]/0 group-hover/step:bg-[#FF2A2A]/10 transition-colors duration-500" />
                  <span className="text-3xl font-black text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="text-2xl font-bold uppercase tracking-wider mb-4 group-hover/step:text-[#FF2A2A] transition-colors">{step.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed max-w-[250px]">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 5 — RESULTS / STATISTICS */}
      <section className="relative py-32 group border-b border-white/5">
        <SectionBackground 
          src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=2000&q=80" 
          overlayOpacity="bg-[#0A0A0A]/95"
          hoverOverlayOpacity="bg-[#0A0A0A]/80"
        />
        
        <div className="relative z-10 max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-6">
              Delivering Real <span className="text-[#FF2A2A]">Results</span>
            </h2>
            <div className="h-1 w-24 bg-[#FF2A2A] mx-auto" />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((stat, idx) => (
              <div key={idx} className="bg-[#111]/80 backdrop-blur-md border border-white/5 p-8 rounded-2xl text-center group/stat hover:border-[#FF2A2A]/30 transition-colors">
                <div className="text-5xl md:text-6xl font-black text-white mb-4 group-hover/stat:text-[#FF2A2A] transition-colors tracking-tighter drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                  {stat.value}
                </div>
                <div className="text-neutral-400 font-bold uppercase tracking-widest text-xs md:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 — TESTIMONIALS */}
      <section className="relative py-32 group border-b border-white/5">
        <SectionBackground 
          src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=2000&q=80" 
          overlayOpacity="bg-[#050505]/95"
          hoverOverlayOpacity="bg-[#050505]/85"
        />
        
        <div className="relative z-10 max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div>
              <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-6">
                What Our Clients <span className="text-[#FF2A2A]">Say</span>
              </h2>
              <div className="h-1 w-24 bg-[#FF2A2A]" />
            </div>
          </div>

          {/* Horizontal Scroll Carousel */}
          <div 
            ref={testimonialScrollRef}
            onScroll={handleTestimonialsScroll}
            onMouseEnter={() => setIsTestimonialsHovered(true)}
            onMouseLeave={() => setIsTestimonialsHovered(false)}
            className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory hide-scrollbar -mx-6 px-6 md:mx-0 md:px-0"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {TESTIMONIALS.map((testimonial, idx) => (
              <div 
                key={idx} 
                className="min-w-[350px] max-w-[350px] md:min-w-[450px] md:max-w-[450px] snap-start bg-[#111]/90 backdrop-blur-xl border border-white/10 p-10 rounded-2xl flex flex-col hover:border-[#FF2A2A]/40 transition-colors"
              >
                <div className="text-[#FF2A2A] text-6xl font-serif leading-none mb-6">"</div>
                <p className="text-lg text-neutral-300 leading-relaxed italic mb-10 flex-grow">
                  {testimonial.text}
                </p>
                <div className="flex items-center gap-4 mt-auto border-t border-white/10 pt-6">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="w-14 h-14 rounded-full object-cover grayscale border border-white/20"
                  />
                  <div>
                    <h4 className="font-bold text-white uppercase tracking-wider">{testimonial.name}</h4>
                    <span className="text-sm text-[#FF2A2A] font-bold">{testimonial.company}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Carousel Tracking Slider */}
          <div className="mt-8 h-1 w-full max-w-xs bg-white/10 rounded-full relative">
            <div 
              className="absolute top-0 left-0 h-full bg-[#FF2A2A] rounded-full transition-all duration-100 ease-out shadow-[0_0_10px_rgba(255,42,42,0.8)]"
              style={{ 
                width: '33%', 
                left: `${testimonialsProgress * 0.67}%` 
              }}
            />
          </div>
        </div>
      </section>

      {/* SECTION 7 — GET IN TOUCH */}
      <section className="relative py-32 bg-[#0A0A0A]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#FF2A2A]/5 via-[#0A0A0A] to-[#0A0A0A] opacity-50" />
        <GlowingGraph className="left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2" />
        
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16 lg:gap-24">
          
          <div>
            <h4 className="text-[#FF2A2A] font-bold tracking-[0.2em] uppercase text-sm mb-4">Get In Touch</h4>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-12">
              Start Project
            </h2>
            
            <div className="space-y-10">
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-[#111] rounded-full flex items-center justify-center border border-white/10 group-hover:border-[#FF2A2A] transition-colors shrink-0">
                  <Mail className="text-white" size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h5 className="text-sm text-neutral-500 font-bold uppercase tracking-widest mb-2">Email</h5>
                  <a href="mailto:logic@vrlogics.io" className="text-2xl font-light hover:text-[#FF2A2A] transition-colors">logic@vrlogics.io</a>
                </div>
              </div>
              
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-[#111] rounded-full flex items-center justify-center border border-white/10 group-hover:border-[#FF2A2A] transition-colors shrink-0">
                  <Phone className="text-white" size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h5 className="text-sm text-neutral-500 font-bold uppercase tracking-widest mb-2">Phone</h5>
                  <a href="tel:+15550199832" className="text-2xl font-light hover:text-[#FF2A2A] transition-colors">+1 (555) 019-9832</a>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-[#111] rounded-full flex items-center justify-center border border-white/10 group-hover:border-[#FF2A2A] transition-colors shrink-0">
                  <MapPin className="text-white" size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h5 className="text-sm text-neutral-500 font-bold uppercase tracking-widest mb-2">Office</h5>
                  <p className="text-2xl font-light">San Francisco, CA</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#111]/80 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-2xl shadow-2xl relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF2A2A]/10 rounded-full blur-[40px] pointer-events-none" />
            
            <form className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest mb-2">Name</label>
                  <input type="text" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-4 text-white placeholder-neutral-600 focus:outline-none focus:border-[#FF2A2A] transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest mb-2">Company</label>
                  <input type="text" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-4 text-white placeholder-neutral-600 focus:outline-none focus:border-[#FF2A2A] transition-colors" placeholder="Company Inc." />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest mb-2">Email Address</label>
                  <input type="email" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-4 text-white placeholder-neutral-600 focus:outline-none focus:border-[#FF2A2A] transition-colors" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest mb-2">Phone Number</label>
                  <input type="tel" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-4 text-white placeholder-neutral-600 focus:outline-none focus:border-[#FF2A2A] transition-colors" placeholder="+1 (555) 000-0000" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest mb-2">Requirements</label>
                <textarea rows={4} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-4 text-white placeholder-neutral-600 focus:outline-none focus:border-[#FF2A2A] transition-colors resize-none" placeholder="Tell us about your project goals and requirements..."></textarea>
              </div>

              <div className="text-xs text-neutral-500">
                This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.
              </div>

              <button type="submit" className="w-full bg-[#FF2A2A] text-white py-5 rounded-lg font-bold uppercase tracking-widest text-sm hover:bg-[#D92424] hover:shadow-[0_0_30px_rgba(255,42,42,0.3)] transition-all">
                Send Message
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* Global CSS for Hide Scrollbar Utility */}
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}