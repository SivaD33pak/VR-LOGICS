import { motion } from 'motion/react';
import { Link } from 'react-router';
import { 
  ArrowLeft, Monitor, Smartphone, Lightbulb, Target, Users, 
  Search, RefreshCw, CheckCircle2, Globe, Layout, Video, Activity,
  BarChart2, ShieldCheck, ArrowRight
} from 'lucide-react';
import { useEffect } from 'react';

// Glowing Graph Element
const GlowingGraph = ({ className = "" }: { className?: string }) => (
  <div className={`absolute -z-10 opacity-20 pointer-events-none ${className}`}>
    <div className="w-[300px] h-[300px] bg-[#FF2A2A] rounded-full blur-[150px]" />
  </div>
);

// Reusable Hover Image Component
const HoverImage = ({ src, alt, className = "" }: { src: string, alt: string, className?: string }) => (
  <div className={`relative overflow-hidden group rounded-2xl border border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.5)] ${className}`}>
    <img 
      src={src} 
      alt={alt} 
      className="absolute inset-0 w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-black/60 group-hover:bg-black/10 transition-colors duration-700" />
    <div className="absolute inset-0 flex items-center justify-center opacity-100 group-hover:opacity-0 transition-opacity duration-500 pointer-events-none">
      <div className="bg-black/50 backdrop-blur-sm px-6 py-2 rounded-full border border-white/10 flex items-center gap-3">
        <Activity size={16} className="text-[#FF2A2A]" />
        <span className="text-white/70 text-sm font-bold tracking-widest uppercase">Hover to reveal</span>
      </div>
    </div>
  </div>
);

export default function AboutUs() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-hidden font-sans">
      
      {/* SECTION 1 — ABOUT VR LOGICS */}
      <section className="relative pt-32 pb-24 px-6 md:px-12 max-w-[1600px] mx-auto min-h-[90vh] flex flex-col justify-center">
        <GlowingGraph className="top-1/4 right-1/4" />
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-neutral-500 hover:text-[#FF2A2A] transition-colors mb-16 text-sm font-bold uppercase tracking-widest relative z-20"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#FF2A2A] font-bold tracking-[0.2em] uppercase text-sm mb-4 block">
              About VR Logics
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase leading-[1.1] tracking-tighter mb-6">
              A Full-Service Digital <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-500">
                Marketing & Technology
              </span> Partner
            </h1>
            <div className="h-2 w-24 bg-[#FF2A2A] mb-8 rounded-full" />
            
            <div className="space-y-6 text-lg text-neutral-400 leading-relaxed">
              <p>
                VR Logics is a modern digital marketing and technology company dedicated to helping businesses grow, scale, and succeed in the digital world. We combine creative marketing strategies, advanced technology solutions, and data-driven insights to deliver measurable results for our clients.
              </p>
              <p>
                In today's competitive online landscape, businesses need more than just visibility—they need the right strategy, strong branding, and powerful digital infrastructure. VR Logics provides a complete range of digital solutions designed to strengthen brands, attract customers, and accelerate business growth.
              </p>
              <p className="font-medium text-white border-l-2 border-[#FF2A2A] pl-4">
                Our team delivers end-to-end digital services covering marketing, branding, development, and digital transformation.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-full aspect-square md:aspect-[4/3] lg:aspect-[4/5] relative"
          >
            <HoverImage 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80" 
              alt="Modern Digital Marketing Workspace"
              className="w-full h-full"
            />
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 — OUR EXPERTISE */}
      <section className="relative py-24 bg-[#0A0A0A] border-y border-white/5 overflow-hidden">
        {/* Interactive Background Image for Expertise */}
        <div className="absolute inset-0 z-0 opacity-20 group">
          <img 
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=2000&q=80" 
            alt="Analytics Graphs" 
            className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A] group-hover:opacity-80 transition-opacity duration-1000" />
        </div>

        <GlowingGraph className="left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[800px] h-[800px]" />
        
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">
              Our <span className="text-[#FF2A2A]">Expertise</span>
            </h2>
            <div className="h-1 w-24 bg-[#FF2A2A] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Column 1 */}
            <div className="bg-[#111]/80 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-xl hover:border-[#FF2A2A]/50 transition-colors duration-300">
              <div className="w-14 h-14 bg-[#FF2A2A]/10 rounded-xl flex items-center justify-center mb-6 border border-[#FF2A2A]/20">
                <BarChart2 className="text-[#FF2A2A]" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">Digital Marketing</h3>
              <ul className="space-y-4">
                {[
                  "Digital Marketing Strategy", "Search Engine Optimization", 
                  "Social Media Marketing", "Online Advertising", 
                  "Content Marketing", "Influencer Marketing", 
                  "Online Reputation Management", "Mobile App Marketing", 
                  "Video Marketing", "Digital Consultancy", 
                  "Digital Transformation Services", "IT Solutions"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-neutral-400 hover:text-white transition-colors">
                    <CheckCircle2 size={18} className="text-[#FF2A2A] shrink-0 mt-0.5" />
                    <span className="text-sm md:text-base leading-tight">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2 */}
            <div className="bg-[#111]/80 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-xl hover:border-[#FF2A2A]/50 transition-colors duration-300">
              <div className="w-14 h-14 bg-[#FF2A2A]/10 rounded-xl flex items-center justify-center mb-6 border border-[#FF2A2A]/20">
                <Monitor className="text-[#FF2A2A]" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">Design & Dev</h3>
              <ul className="space-y-4">
                {[
                  "Web Development", 
                  "Mobile App Development", 
                  "Custom Website Development"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-neutral-400 hover:text-white transition-colors">
                    <CheckCircle2 size={18} className="text-[#FF2A2A] shrink-0 mt-0.5" />
                    <span className="text-sm md:text-base leading-tight">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 */}
            <div className="bg-[#111]/80 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-xl hover:border-[#FF2A2A]/50 transition-colors duration-300">
              <div className="w-14 h-14 bg-[#FF2A2A]/10 rounded-xl flex items-center justify-center mb-6 border border-[#FF2A2A]/20">
                <Globe className="text-[#FF2A2A]" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">Online Branding</h3>
              <ul className="space-y-4">
                {[
                  "Branding", 
                  "Influencer Marketing", 
                  "Corporate Video Production", 
                  "Video Production"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-neutral-400 hover:text-white transition-colors">
                    <CheckCircle2 size={18} className="text-[#FF2A2A] shrink-0 mt-0.5" />
                    <span className="text-sm md:text-base leading-tight">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — OUR VISION */}
      <section className="relative py-24 px-6 md:px-12 max-w-[1600px] mx-auto">
        <GlowingGraph className="left-[-100px] top-1/2" />
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 w-full aspect-video lg:aspect-[4/3] relative">
            <HoverImage 
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80" 
              alt="Futuristic Digital Growth Grid"
              className="w-full h-full"
            />
          </div>
          
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8">
              Our <span className="text-[#FF2A2A]">Vision</span>
            </h2>
            <p className="text-xl md:text-2xl text-neutral-300 leading-relaxed font-light mb-8">
              Our vision is to become a trusted global digital partner for businesses seeking growth in the modern digital economy.
            </p>
            <p className="text-lg text-neutral-500 leading-relaxed">
              We aim to transform ideas into powerful digital experiences through innovation, marketing expertise, and advanced technology. By bridging the gap between human creativity and analytical precision, we engineer pathways to success.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4 — OUR CORE VALUES */}
      <section className="relative py-24 bg-[#0A0A0A] border-y border-white/5">
        {/* Interactive Background */}
        <div className="absolute inset-0 z-0 opacity-10 group overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2000&q=80" 
            alt="Digital Pattern Background" 
            className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-[#0A0A0A]/60" />
        </div>

        <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6">
              Our Core <span className="text-[#FF2A2A]">Values</span>
            </h2>
            <div className="h-1 w-24 bg-[#FF2A2A] mx-auto rounded-full" />
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {[
              { icon: Lightbulb, title: "Innovation", desc: "We constantly explore new technologies and strategies to deliver cutting-edge digital solutions." },
              { icon: Target, title: "Results Driven", desc: "Every strategy we implement focuses on measurable growth and performance." },
              { icon: Users, title: "Client Focused", desc: "We build customized digital solutions based on each client's goals." },
              { icon: Search, title: "Transparency", desc: "We maintain honest communication and clear performance reporting." },
              { icon: RefreshCw, title: "Continuous Improvement", desc: "We constantly evolve our strategies to stay ahead in the digital world." }
            ].map((value, idx) => (
              <div 
                key={idx} 
                className="bg-[#111]/90 backdrop-blur-md border border-white/10 p-8 rounded-2xl shadow-lg hover:-translate-y-2 hover:border-[#FF2A2A] hover:shadow-[0_10px_40px_rgba(255,42,42,0.15)] transition-all duration-300 w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mb-6 border border-white/5">
                  <value.icon className="text-[#FF2A2A]" size={20} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — FINAL CTA */}
      <section className="relative py-32 px-6 md:px-12 max-w-[1000px] mx-auto text-center">
        <GlowingGraph className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        
        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 leading-[0.9]">
          Let's Build Your <br />
          <span className="text-transparent" style={{ WebkitTextStroke: '1px #FF2A2A' }}>Digital Future</span>
        </h2>
        
        <p className="text-xl text-neutral-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          Partner with VR Logics to unlock your brand's full digital potential through strategic marketing, innovative technology, and powerful branding.
        </p>
        
        <Link 
          to="/contact" 
          className="inline-flex items-center gap-3 bg-[#FF2A2A] text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-[#D92424] hover:shadow-[0_0_30px_rgba(255,42,42,0.4)] transition-all hover:scale-105"
        >
          Contact Us
          <ArrowRight size={20} />
        </Link>
      </section>

    </div>
  );
}