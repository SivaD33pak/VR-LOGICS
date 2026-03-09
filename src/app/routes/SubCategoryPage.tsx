import { useParams, Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, Zap, BarChart, Users, Globe } from 'lucide-react';
import { useEffect } from 'react';

export default function SubCategoryPage() {
  const { slug } = useParams();
  
  // Convert slug back to title format for display
  const title = slug 
    ? slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) 
    : 'Service';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Generic content based on category type (in a real app, this would be a database fetch)
  const isWeb = slug?.includes('web') || slug?.includes('app') || slug?.includes('ecommerce');
  const isBrand = slug?.includes('brand') || slug?.includes('video') || slug?.includes('photo') || slug?.includes('film');
  const isMarketing = !isWeb && !isBrand;

  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-20 text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-neutral-500 hover:text-[#FF2A2A] transition-colors mb-12 text-sm font-bold uppercase tracking-widest"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#FF2A2A] font-bold tracking-[0.2em] uppercase text-sm mb-4 block">
              Service Protocol
            </span>
            <h1 className="text-5xl md:text-7xl font-black uppercase leading-none mb-8">
              {title}
            </h1>
            <div className="h-1 w-24 bg-[#FF2A2A] mb-8" />
            
            <p className="text-xl text-neutral-400 leading-relaxed mb-8">
              At VR Logics, we approach <span className="text-white font-bold">{title}</span> with a mix of data-driven strategy and creative innovation. We don't just execute; we engineer solutions that scale.
            </p>

            <div className="space-y-6 bg-[#111111] p-8 border border-white/5 rounded-sm">
              <h3 className="font-bold text-white uppercase tracking-wider mb-2">How We Manage It</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Our team conducts a thorough audit of your current standing, identifies key growth opportunities, and deploys a custom roadmap. Whether it's through code, content, or campaigns, we ensure every action is measurable and impactful.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-3">
                   <Zap size={18} className="text-[#FF2A2A]" />
                   <span className="text-sm font-medium">Rapid Deployment</span>
                </div>
                <div className="flex items-center gap-3">
                   <BarChart size={18} className="text-[#FF2A2A]" />
                   <span className="text-sm font-medium">Data Analytics</span>
                </div>
                <div className="flex items-center gap-3">
                   <Users size={18} className="text-[#FF2A2A]" />
                   <span className="text-sm font-medium">Audience Targeting</span>
                </div>
                <div className="flex items-center gap-3">
                   <Globe size={18} className="text-[#FF2A2A]" />
                   <span className="text-sm font-medium">Global Reach</span>
                </div>
              </div>
            </div>

            <button className="mt-10 bg-[#FF2A2A] text-white px-8 py-4 font-bold uppercase tracking-widest hover:bg-[#D92424] transition-colors w-full sm:w-auto">
              Start {title} Project
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] bg-[#111111] border border-white/10 overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-br from-[#FF2A2A]/20 to-transparent opacity-50" />
               <div className="absolute inset-0 flex items-center justify-center">
                  {isWeb && <Globe size={120} className="text-white/10 stroke-1" />}
                  {isBrand && <Zap size={120} className="text-white/10 stroke-1" />}
                  {isMarketing && <BarChart size={120} className="text-white/10 stroke-1" />}
               </div>
               
               <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black to-transparent">
                  <div className="text-6xl font-black text-white/10 select-none absolute bottom-4 right-4">
                    VR
                  </div>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
