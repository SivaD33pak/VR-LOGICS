import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ArrowLeft, Linkedin, Twitter, ArrowRight } from 'lucide-react';
import { useEffect } from 'react';

// Glowing Graph Element
const GlowingGraph = ({ className = "" }: { className?: string }) => (
  <div className={`absolute -z-10 opacity-20 pointer-events-none ${className}`}>
    <div className="w-[300px] h-[300px] bg-[#FF2A2A] rounded-full blur-[150px]" />
  </div>
);

// Reusable Hover Image Component without text overlay
const HoverImage = ({ src, alt, className = "", imgClassName = "" }: { src: string, alt: string, className?: string, imgClassName?: string }) => (
  <div className={`relative overflow-hidden group ${className}`}>
    <img 
      src={src} 
      alt={alt} 
      className={`absolute inset-0 w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105 ${imgClassName}`}
    />
  </div>
);

export default function Team() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-hidden font-sans">
      
      {/* SECTION 1 — PAGE HERO */}
      <section className="relative pt-40 pb-24 px-6 md:px-12 flex flex-col justify-center min-h-[60vh] md:min-h-[70vh]">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=2000&q=80" 
            alt="Modern Tech Workspace" 
            className="w-full h-full object-cover grayscale opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/80 via-[#050505]/90 to-[#050505]" />
        </div>

        <GlowingGraph className="top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px]" />
        
        <div className="max-w-[1000px] mx-auto text-center relative z-10">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-neutral-500 hover:text-[#FF2A2A] transition-colors mb-12 text-sm font-bold uppercase tracking-widest"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase leading-[0.9] tracking-tighter mb-8">
              Meet Our <span className="text-[#FF2A2A]">Team</span>
            </h1>
            
            <h2 className="text-xl md:text-3xl font-bold mb-6 text-white leading-tight">
              "The experts behind VR Logics who combine creativity, strategy, and technology to help businesses grow."
            </h2>
            
            <div className="h-1 w-24 bg-[#FF2A2A] mx-auto mb-8 rounded-full" />
            
            <p className="text-lg md:text-xl text-neutral-400 leading-relaxed max-w-3xl mx-auto">
              Our team is made up of digital marketing specialists, designers, developers, and strategists dedicated to delivering innovative solutions and measurable results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 — LEADERSHIP TEAM */}
      <section className="relative py-24 bg-[#0A0A0A] border-y border-white/5">
        <GlowingGraph className="left-[-100px] top-1/3" />
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6">
              Leadership <span className="text-[#FF2A2A]">Team</span>
            </h2>
            <div className="h-1 w-24 bg-[#FF2A2A] rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: "John Carter",
                role: "Founder & Digital Strategy Lead",
                desc: "Leads company vision and develops high-impact digital growth strategies.",
                image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80"
              },
              {
                name: "Sarah Mitchell",
                role: "Marketing Strategy Manager",
                desc: "Creates and manages performance-driven digital marketing campaigns.",
                image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80"
              },
              {
                name: "David Chen",
                role: "Creative Director",
                desc: "Oversees branding, design systems, and creative digital campaigns.",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
              },
              {
                name: "Michael Rodriguez",
                role: "Technical Development Lead",
                desc: "Leads website and mobile application development projects.",
                image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80"
              }
            ].map((leader, idx) => (
              <div key={idx} className="bg-[#111] border border-white/10 p-8 rounded-2xl shadow-xl hover:border-[#FF2A2A]/40 hover:-translate-y-2 transition-all duration-300 text-center flex flex-col items-center group">
                <div className="w-40 h-40 mb-6 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-[#FF2A2A] transition-colors relative">
                  <img 
                    src={leader.image} 
                    alt={leader.name}
                    className="w-full h-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-110"
                  />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{leader.name}</h3>
                <h4 className="text-[#FF2A2A] text-sm font-bold uppercase tracking-widest mb-4 h-10">{leader.role}</h4>
                <p className="text-neutral-400 text-sm leading-relaxed mb-6 flex-grow">{leader.desc}</p>
                <div className="flex gap-4 items-center justify-center mt-auto">
                  <a href="#" className="text-neutral-500 hover:text-white transition-colors" aria-label="LinkedIn">
                    <Linkedin size={20} />
                  </a>
                  <a href="#" className="text-neutral-500 hover:text-white transition-colors" aria-label="Twitter">
                    <Twitter size={20} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — OUR EXPERT TEAM */}
      <section className="relative py-24 px-6 md:px-12 max-w-[1600px] mx-auto">
        <GlowingGraph className="right-[-100px] top-1/4" />
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6">
            Our <span className="text-[#FF2A2A]">Experts</span>
          </h2>
          <div className="h-1 w-24 bg-[#FF2A2A] mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              role: "SEO Specialist",
              name: "Alex Thompson",
              desc: "Optimizes digital presence to ensure top rankings and high organic traffic.",
              image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80"
            },
            {
              role: "Social Media Manager",
              name: "Jessica Lee",
              desc: "Builds engaging communities and vibrant social profiles across platforms.",
              image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
            },
            {
              role: "Content Creator",
              name: "Marcus Johnson",
              desc: "Crafts compelling narratives and multimedia content for modern brands.",
              image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80"
            },
            {
              role: "Advertising Specialist",
              name: "Rachel Kim",
              desc: "Maximizes ROI through targeted, data-driven paid marketing campaigns.",
              image: "https://images.unsplash.com/photo-1557862921-37829c790f19?auto=format&fit=crop&w=600&q=80"
            },
            {
              role: "Web Developer",
              name: "Daniel Garcia",
              desc: "Architects robust, scalable web applications with clean, efficient code.",
              image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&w=600&q=80"
            },
            {
              role: "Video Production Specialist",
              name: "Emily White",
              desc: "Directs and edits high-quality visual stories that capture audience attention.",
              image: "https://images.unsplash.com/photo-1600878459138-e1123b37cb30?auto=format&fit=crop&w=600&q=80"
            }
          ].map((expert, idx) => (
            <div key={idx} className="bg-[#0A0A0A] border border-white/5 rounded-2xl overflow-hidden hover:shadow-[0_10px_40px_rgba(255,42,42,0.1)] transition-all duration-300 group flex items-center p-4">
              <div className="w-24 h-24 shrink-0 rounded-xl overflow-hidden mr-6">
                <HoverImage 
                  src={expert.image} 
                  alt={expert.name} 
                  className="w-full h-full" 
                />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-[#FF2A2A] transition-colors">{expert.name}</h3>
                <p className="text-neutral-500 text-sm font-bold uppercase tracking-wider mb-2">{expert.role}</p>
                <p className="text-neutral-400 text-xs leading-relaxed">{expert.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4 — OUR WORK CULTURE */}
      <section className="relative py-24 bg-[#0A0A0A] border-y border-white/5">
        <GlowingGraph className="left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2" />
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8">
              Our Work <span className="text-[#FF2A2A]">Culture</span>
            </h2>
            <div className="space-y-6">
              <p className="text-xl text-neutral-300 leading-relaxed font-light italic border-l-2 border-[#FF2A2A] pl-6">
                "At VR Logics, we believe innovation and collaboration are the keys to digital success."
              </p>
              <p className="text-lg text-neutral-400 leading-relaxed">
                Our team constantly explores new technologies, marketing strategies, and creative ideas to deliver outstanding results for our clients. We foster an environment where open communication and technical curiosity drive our daily operations.
              </p>
            </div>
          </div>
          
          <div className="relative rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.5)] border border-white/10 aspect-video lg:aspect-[4/3]">
            <HoverImage 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80" 
              alt="Collaborative Tech Team" 
              className="w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* SECTION 5 — JOIN OUR TEAM */}
      <section className="relative py-32 px-6 md:px-12">
        {/* Interactive Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=2000&q=80" 
            alt="Modern Workspace" 
            className="w-full h-full object-cover grayscale opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]" />
        </div>

        <div className="max-w-[800px] mx-auto text-center relative z-10">
          <GlowingGraph className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px]" />
          
          <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-8">
            Join Our <span className="text-[#FF2A2A]">Team</span>
          </h2>
          
          <p className="text-xl text-neutral-300 mb-12 leading-relaxed">
            We are always looking for passionate individuals who want to build the future of digital marketing.
          </p>
          
          <Link 
            to="/careers" 
            className="inline-flex items-center gap-3 bg-[#FF2A2A] text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-[#D92424] hover:shadow-[0_0_30px_rgba(255,42,42,0.4)] transition-all hover:scale-105"
          >
            View Careers
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

    </div>
  );
}
