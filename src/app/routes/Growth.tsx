import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, TrendingUp, Target, BarChart, Zap } from 'lucide-react';
import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function Growth() {
  const protocols = [
    {
      title: "Search Engine Dominance (SEO)",
      icon: TrendingUp,
      description: "Organic visibility isn't luck; it's engineering. We restructure your digital footprint to align perfectly with search algorithms.",
      stats: ["+150% Traffic", "Page 1 Ranking"],
      details: [
        "Technical SEO Audits",
        "Keyword Cluster Strategy",
        "High-Authority Backlinking",
        "Core Web Vitals Optimization"
      ]
    },
    {
      title: "Meta Advertising Precision",
      icon: Target,
      description: "Stop burning budget on broad audiences. We deploy laser-focused ad sets that target users based on behavioral data and intent signals.",
      stats: ["3.5x ROAS", "-40% CPA"],
      details: [
        "Custom Audience Modeling",
        "A/B Testing Creatives",
        "Retargeting Funnels",
        "Pixel Conversion Tracking"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="mb-20">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-neutral-500 hover:text-[#FF2A2A] transition-colors mb-8 group text-sm font-bold uppercase tracking-widest"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Return to Base
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
             <span className="text-[#FF2A2A] text-sm font-bold tracking-[0.3em] uppercase">Performance Marketing</span>
             <h1 className="text-5xl md:text-7xl font-black text-white mt-4 uppercase leading-none tracking-tight">
              Growth <span className="text-[#FF2A2A]">Protocols</span>
             </h1>
             <p className="text-xl text-neutral-400 mt-8 leading-relaxed max-w-2xl">
               Specialized data-driven systems designed to accelerate customer acquisition and maximize revenue through organic and paid channels.
             </p>
          </motion.div>
        </div>

        {/* Hero Image Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full aspect-[21/9] rounded-sm overflow-hidden border border-white/10 mb-24 group"
        >
           <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80 z-10" />
           <ImageWithFallback
             src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwc2VvJTIwZGFzaGJvYXJkJTIwZGF0YSUyMGFuYWx5dGljcyUyMGRhcmslMjBtb2RlJTIwZnV0dXJpc3RpY3xlbnwxfHx8fDE3NzI1NTc1NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
             alt="Data Analytics Dashboard"
             className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
           />
           
           {/* Overlay Stats */}
           <div className="absolute bottom-8 left-8 md:left-16 z-20 flex gap-8">
              <div>
                 <div className="text-4xl font-black text-white">2.4M</div>
                 <div className="text-xs uppercase tracking-widest text-[#FF2A2A]">Impressions</div>
              </div>
              <div>
                 <div className="text-4xl font-black text-white">18k</div>
                 <div className="text-xs uppercase tracking-widest text-[#FF2A2A]">Clicks</div>
              </div>
           </div>
        </motion.div>

        {/* Detailed Protocols Grid */}
        <div className="grid lg:grid-cols-2 gap-12">
           {protocols.map((protocol, idx) => {
             const Icon = protocol.icon;
             return (
               <motion.div 
                 key={idx}
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: idx * 0.2 }}
                 className="bg-[#111111] p-10 border border-white/5 hover:border-[#FF2A2A]/30 transition-colors group relative overflow-hidden"
               >
                 <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Icon size={120} />
                 </div>

                 <div className="w-12 h-12 bg-[#FF2A2A]/10 flex items-center justify-center text-[#FF2A2A] mb-8">
                    <Icon size={24} />
                 </div>

                 <h3 className="text-2xl font-bold text-white uppercase mb-4 tracking-wide">{protocol.title}</h3>
                 <p className="text-neutral-400 mb-8 leading-relaxed h-20">
                    {protocol.description}
                 </p>

                 <div className="flex gap-4 mb-8">
                    {protocol.stats.map((stat, i) => (
                       <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 text-xs font-bold text-white uppercase tracking-wider">
                          {stat}
                       </span>
                    ))}
                 </div>

                 <div className="space-y-3 pt-8 border-t border-white/5">
                    {protocol.details.map((detail, i) => (
                       <div key={i} className="flex items-center gap-3">
                          <CheckCircle2 size={16} className="text-[#FF2A2A]" />
                          <span className="text-sm text-neutral-300 font-medium">{detail}</span>
                       </div>
                    ))}
                 </div>
               </motion.div>
             )
           })}
        </div>

        {/* CTA Section */}
        <div className="mt-24 bg-[#FF2A2A] p-12 md:p-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
           <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-black text-white uppercase mb-2">Ready to Scale?</h2>
              <p className="text-white/80 font-medium max-w-md">
                 Activate our growth protocols and watch your metrics climb.
              </p>
           </div>
           
           <div className="relative z-10 flex gap-4">
              <Link to="/#contact" className="bg-white text-[#FF2A2A] px-8 py-4 font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors">
                 Start Now
              </Link>
           </div>

           {/* Pattern Overlay */}
           <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-multiply" />
        </div>

      </div>
    </div>
  );
}
