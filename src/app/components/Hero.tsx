import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router';
import laptopImage from 'figma:asset/5e795c14c6f9903311b433dba2d69fdda4a3697b.png';
import cityImage from 'figma:asset/d42eef5ae8482ec726bf5f70cf5a6bc9714b752f.png';
import speakerImage from 'figma:asset/714c1dac4143cc957b0037c1436e9f61d3d7367a.png';

export function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = [laptopImage, cityImage, speakerImage];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section id="home" className="relative min-h-screen bg-[#050505] flex items-center overflow-hidden pt-20">
      
      <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-8 items-center h-full relative z-10">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-col justify-center py-12 lg:py-0"
        >
          <div className="space-y-6">
            <span className="text-[#FF2A2A] text-sm font-bold tracking-[0.3em] uppercase block">
              Our Version
            </span>
            
            <h1 className="text-6xl sm:text-7xl md:text-8xl xl:text-9xl font-black text-white leading-[0.9] tracking-tighter uppercase">
              We Design <br/>
              <span 
                className="text-transparent"
                style={{ WebkitTextStroke: '1px white' }}
              >
                The Future
              </span> <br/>
              Of Your <br/>
              Brand.
            </h1>
            
            {/* Red Accent Line */}
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '60%' }}
              transition={{ delay: 0.8, duration: 1 }}
              className="h-2 bg-[#FF2A2A] mt-4 mb-8"
            />
            
            <p className="text-neutral-400 max-w-lg text-base md:text-lg leading-relaxed mb-10">
              VR Logics is a creative powerhouse blending classical artistry with cutting-edge marketing strategies. We turn vision into digital authority.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6">
              <Link 
                to="/contact" 
                className="bg-[#FF2A2A] text-white px-8 py-5 font-bold uppercase tracking-widest text-sm hover:bg-[#D92424] transition-all text-center flex items-center justify-center"
              >
                Launch Your Project
              </Link>
              
              <Link 
                to="/services" 
                className="group flex items-center gap-4 text-white font-bold uppercase tracking-widest text-sm hover:text-[#FF2A2A] transition-colors"
              >
                <div className="w-12 h-12 rounded-full border border-white/20 group-hover:border-[#FF2A2A] flex items-center justify-center transition-all duration-300">
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </div>
                See More
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Right Content - Image Slideshow */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="relative h-full flex items-center justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-2xl aspect-square md:aspect-[4/5] flex items-center justify-center rounded-sm">
             {/* Background Glow */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[#222] rounded-full blur-[100px] -z-10 opacity-50" />
             
             <AnimatePresence mode="popLayout">
               <motion.img 
                 key={currentImageIndex}
                 src={images[currentImageIndex]} 
                 alt="Digital Growth Strategy" 
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 exit={{ opacity: 0 }}
                 transition={{ duration: 1, ease: "easeInOut" }}
                 className="absolute inset-0 w-full h-full object-cover rounded-xl drop-shadow-2xl grayscale-[20%] hover:grayscale-0 transition-all duration-700"
               />
             </AnimatePresence>

             {/* Decorative lines similar to reference */}
             <div className="absolute top-[20%] right-[-10%] w-32 h-[2px] bg-[#FF2A2A]/50 hidden lg:block z-20" />
             <div className="absolute bottom-[20%] left-[-10%] w-32 h-[2px] bg-white/20 hidden lg:block z-20" />
          </div>
          
          {/* Progress Indicator */}
          <div className="absolute bottom-0 left-0 flex items-center gap-4 text-xs font-bold text-neutral-600 w-full lg:w-auto">
             <span className="w-4 text-right">0{currentImageIndex + 1}</span>
             <div className="w-24 h-[2px] bg-white/10 relative overflow-hidden">
                <motion.div 
                  key={currentImageIndex}
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 2, ease: "linear" }}
                  className="absolute left-0 top-0 bottom-0 bg-[#FF2A2A]"
                />
             </div>
             <span>0{images.length}</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
