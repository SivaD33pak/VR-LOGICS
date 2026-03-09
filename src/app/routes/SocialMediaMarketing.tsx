import { motion } from 'motion/react';
import { Link } from 'react-router';
import { 
  ArrowLeft, CheckCircle2, Megaphone, Target, ShieldCheck, TrendingUp,
  BrainCircuit, PenTool, Users, UserPlus, DollarSign, Activity,
  Instagram, Facebook, Linkedin, Youtube, Music, ArrowRight,
  Search, Lightbulb, Image as ImageIcon, Rocket
} from 'lucide-react';
import { useEffect } from 'react';

// Glowing Graph Element
const GlowingGraph = ({ className = "" }: { className?: string }) => (
  <div className={`absolute -z-10 opacity-20 pointer-events-none ${className}`}>
    <div className="w-[300px] h-[300px] bg-[#FF2A2A] rounded-full blur-[150px]" />
  </div>
);

export default function SocialMediaMarketing() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-hidden font-sans">
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 md:px-12 max-w-[1600px] mx-auto min-h-[90vh] flex flex-col justify-center">
        <GlowingGraph className="top-1/4 right-1/4" />
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-neutral-500 hover:text-[#FF2A2A] transition-colors mb-12 text-sm font-bold uppercase tracking-widest absolute top-32 left-6 md:left-12 z-20"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center z-10 mt-16 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#FF2A2A] font-bold tracking-[0.2em] uppercase text-sm mb-4 block">
              VR Logics Service
            </span>
            <h1 className="text-5xl md:text-7xl font-black uppercase leading-[0.9] tracking-tighter mb-6">
              Social Media <br />
              <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>Marketing</span>
            </h1>
            <div className="h-2 w-24 bg-[#FF2A2A] mb-8" />
            
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white leading-tight">
              Grow Your Brand. Engage Your Audience. Convert Followers Into Customers.
            </h2>
            
            <p className="text-lg text-neutral-400 leading-relaxed mb-10 max-w-xl">
              At VR Logics, we help businesses turn social media into a powerful growth engine. Our social media marketing strategies increase brand visibility, attract the right audience, and drive real business results.
            </p>
            
            <Link 
              to="/contact" 
              className="inline-flex items-center justify-center bg-[#FF2A2A] text-white px-8 py-5 font-bold uppercase tracking-widest text-sm hover:bg-[#D92424] transition-all"
            >
              Get Free Consultation
            </Link>
          </motion.div>

          {/* Placeholder Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative w-full aspect-square md:aspect-[4/5] bg-[#111] border border-white/10 flex items-center justify-center group overflow-hidden"
          >
            <GlowingGraph className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30 blur-[100px]" />
            <img 
              src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Social Media Marketing" 
              className="absolute inset-0 w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-700" />
            <div className="relative z-10 text-center pointer-events-none group-hover:opacity-0 transition-opacity duration-500">
              <Activity size={48} className="text-white/50 mx-auto mb-4" />
              <p className="text-white/50 font-bold tracking-widest uppercase text-sm">Hover to reveal</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Social Media Marketing Matters */}
      <section className="relative py-24 bg-[#0A0A0A] border-y border-white/5">
        <GlowingGraph className="left-[-100px] top-1/2" />
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6">
              Why Social Media <span className="text-[#FF2A2A]">Matters</span>
            </h2>
            <p className="text-neutral-400 text-lg leading-relaxed">
              Social media is one of the most powerful tools for business growth. With the right strategy, businesses can connect with their audience, build trust, and drive real conversions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Megaphone, title: "Increase brand awareness" },
              { icon: Target, title: "Reach targeted audiences" },
              { icon: ShieldCheck, title: "Build trust and credibility" },
              { icon: TrendingUp, title: "Generate leads and sales" }
            ].map((feature, idx) => (
              <div key={idx} className="bg-[#111] border border-white/10 p-8 hover:border-[#FF2A2A]/50 transition-colors group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF2A2A]/5 rounded-full blur-[40px] -translate-y-1/2 translate-x-1/2 group-hover:bg-[#FF2A2A]/20 transition-colors" />
                <feature.icon className="text-[#FF2A2A] mb-6" size={36} strokeWidth={1.5} />
                <h3 className="text-xl font-bold text-white leading-tight">{feature.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Social Media Marketing Services */}
      <section className="relative py-24 px-6 md:px-12 max-w-[1600px] mx-auto">
        <GlowingGraph className="right-[-100px] top-1/4" />
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6">
            Our <span className="text-[#FF2A2A]">Services</span>
          </h2>
          <div className="h-1 w-24 bg-[#FF2A2A]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { icon: BrainCircuit, title: "Social Media Strategy", desc: "We analyze your brand and competitors to create a customized marketing strategy." },
            { icon: PenTool, title: "Content Creation", desc: "We design engaging posts, reels, and graphics that capture attention." },
            { icon: Users, title: "Account Management", desc: "We manage your social platforms consistently and professionally." },
            { icon: UserPlus, title: "Audience Growth", desc: "We attract real followers who are interested in your business." },
            { icon: DollarSign, title: "Paid Social Advertising", desc: "We run targeted ads on platforms like Instagram and Facebook." },
            { icon: Activity, title: "Performance Analytics", desc: "We track performance metrics and optimize campaigns for better results." }
          ].map((service, idx) => (
            <div key={idx} className="bg-[#0A0A0A] border border-white/10 p-8 hover:border-[#FF2A2A] hover:-translate-y-2 transition-all duration-300">
              <div className="w-14 h-14 bg-[#111] rounded-full flex items-center justify-center mb-6 border border-white/5">
                <service.icon className="text-[#FF2A2A]" size={24} />
              </div>
              <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-4">{service.title}</h3>
              <p className="text-neutral-400 leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Platforms We Manage */}
      <section className="relative py-24 bg-[#0A0A0A] border-y border-white/5 overflow-hidden">
        <GlowingGraph className="left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[600px] h-[600px]" />
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-16">
            Platforms We <span className="text-[#FF2A2A]">Manage</span>
          </h2>
          
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            {[
              { icon: Instagram, name: "Instagram" },
              { icon: Facebook, name: "Facebook" },
              { icon: Music, name: "TikTok" }, // Using Music icon as a stand-in for TikTok
              { icon: Linkedin, name: "LinkedIn" },
              { icon: Youtube, name: "YouTube" }
            ].map((platform, idx) => (
              <div key={idx} className="flex flex-col items-center gap-4 group">
                <div className="w-24 h-24 md:w-32 md:h-32 bg-[#111] border border-white/10 rounded-2xl flex items-center justify-center group-hover:border-[#FF2A2A] group-hover:bg-[#FF2A2A]/5 transition-all duration-300">
                  <platform.icon size={48} className="text-white group-hover:text-[#FF2A2A] transition-colors" strokeWidth={1.5} />
                </div>
                <span className="font-bold uppercase tracking-wider text-sm text-neutral-400 group-hover:text-white transition-colors">
                  {platform.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Proven Process */}
      <section className="relative py-24 px-6 md:px-12 max-w-[1600px] mx-auto">
        <GlowingGraph className="right-0 top-1/2" />
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6">
            Our Proven <span className="text-[#FF2A2A]">Process</span>
          </h2>
          <div className="h-1 w-24 bg-[#FF2A2A] mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[2px] bg-white/10 z-0">
            <motion.div 
              className="h-full bg-[#FF2A2A]"
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </div>

          {[
            { icon: Search, title: "Social Media Audit", desc: "We analyze your current presence and competitors." },
            { icon: Lightbulb, title: "Strategy Development", desc: "We create a customized content and marketing plan." },
            { icon: ImageIcon, title: "Content Creation", desc: "Our team designs engaging visuals and campaigns." },
            { icon: Rocket, title: "Growth & Optimization", desc: "We track performance and scale successful strategies." }
          ].map((step, idx) => (
            <div key={idx} className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-[#050505] border-2 border-[#FF2A2A] rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(255,42,42,0.2)]">
                <step.icon size={32} className="text-white" />
              </div>
              <div className="text-[#FF2A2A] font-bold text-sm tracking-widest mb-3">STEP 0{idx + 1}</div>
              <h3 className="text-xl font-bold text-white mb-3 uppercase">{step.title}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose VR Logics */}
      <section className="relative py-24 bg-[#0A0A0A] border-y border-white/5">
        <GlowingGraph className="left-0 top-0" />
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-10">
              Why Choose <span className="text-[#FF2A2A]">VR Logics</span>
            </h2>
            
            <ul className="space-y-6">
              {[
                "Experienced digital marketing specialists",
                "Customized strategies for every business",
                "Transparent reporting and analytics",
                "Focus on measurable growth",
                "Continuous optimization and support"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <div className="mt-1 bg-[#FF2A2A]/20 rounded-full p-1 border border-[#FF2A2A]/50 shrink-0">
                    <CheckCircle2 size={16} className="text-[#FF2A2A]" />
                  </div>
                  <span className="text-lg text-neutral-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="relative">
            {/* Abstract Tech Graphic */}
            <div className="aspect-square max-w-md mx-auto relative flex items-center justify-center">
              <div className="absolute inset-0 border border-[#FF2A2A]/30 rounded-full animate-[spin_10s_linear_infinite]" />
              <div className="absolute inset-4 border border-white/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
              <div className="absolute inset-12 border border-[#FF2A2A]/20 rounded-full border-dashed animate-[spin_20s_linear_infinite]" />
              <div className="w-32 h-32 bg-[#FF2A2A] rounded-full blur-[50px] opacity-50" />
              <div className="absolute inset-0 flex items-center justify-center font-black text-6xl tracking-tighter text-white/90 uppercase">
                Logic
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative py-32 px-6 md:px-12 max-w-[1000px] mx-auto text-center">
        <GlowingGraph className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        
        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 leading-[0.9]">
          Ready to Grow Your <span className="text-transparent" style={{ WebkitTextStroke: '1px #FF2A2A' }}>Social</span> Presence?
        </h2>
        
        <p className="text-xl text-neutral-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          Let VR Logics transform your social media into a powerful marketing channel that drives real results.
        </p>
        
        <Link 
          to="/contact" 
          className="inline-flex items-center gap-3 bg-[#FF2A2A] text-white px-10 py-6 font-bold uppercase tracking-widest text-sm hover:bg-[#D92424] transition-all hover:scale-105"
        >
          Get a Free Marketing Consultation
          <ArrowRight size={20} />
        </Link>
      </section>

    </div>
  );
}