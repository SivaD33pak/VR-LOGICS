import { Target, Users, Award, Zap, Code, Shield } from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  const features = [
    {
      icon: Target,
      title: 'Precision Targeting',
      description: 'AI-driven audience identification.',
    },
    {
      icon: Code,
      title: 'Logic-First Code',
      description: 'Scalable web architecture.',
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security.',
    },
    {
      icon: Zap,
      title: 'Rapid Deployment',
      description: 'Concept to launch at speed.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          {/* Left Column - Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div>
              <span className="text-[#FF2A2A] text-sm font-bold tracking-[0.2em] uppercase">Who We Are</span>
              <h2 className="text-5xl md:text-6xl font-black text-white mt-4 mb-6 leading-tight uppercase">
                Digital <br/> Architects
              </h2>
              <p className="text-lg text-neutral-400 leading-relaxed border-l-2 border-[#FF2A2A] pl-6">
                At VR Logics, we don't follow old trends—we code new ones. We fuse creativity with computational logic to build marketing ecosystems that are self-sustaining and infinitely scalable.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-12">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center gap-3 mb-2">
                      <Icon className="text-[#FF2A2A]" size={24} />
                      <h3 className="font-bold text-white uppercase tracking-wider text-sm">{feature.title}</h3>
                    </div>
                    <p className="text-sm text-neutral-500">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column - Images */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
             <div className="absolute -inset-4 bg-[#FF2A2A]/20 blur-[100px] rounded-full" />
             <div className="relative z-10 grid grid-cols-2 gap-4">
                <div className="space-y-4 mt-12">
                   <div className="bg-[#111111] p-2">
                      <ImageWithFallback 
                        src="https://images.unsplash.com/photo-1762279389083-abf71f22d338?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZ3JhcGglMjBuZW9uJTIwYmx1ZXxlbnwxfHx8fDE3NzIzMDc2NTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                        alt="Analytics" 
                        className="w-full aspect-[3/4] object-cover grayscale hover:grayscale-0 transition-all duration-500" 
                      />
                   </div>
                </div>
                <div className="space-y-4">
                   <div className="bg-[#111111] p-2">
                      <ImageWithFallback 
                        src="https://images.unsplash.com/photo-1532623034127-3d92b01fb3c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGRlc2lnbiUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NzIyMTE2NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                        alt="Workspace" 
                        className="w-full aspect-[3/4] object-cover grayscale hover:grayscale-0 transition-all duration-500" 
                      />
                   </div>
                   <div className="bg-[#FF2A2A] p-6 text-center">
                      <h3 className="text-4xl font-black text-white">100%</h3>
                      <p className="text-black font-bold uppercase tracking-widest text-xs mt-2">Efficiency</p>
                   </div>
                </div>
             </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
