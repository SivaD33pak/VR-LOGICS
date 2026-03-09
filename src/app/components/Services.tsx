import { 
  Share2, 
  Megaphone, 
  Search, 
  TrendingUp, 
  Monitor, 
  MapPin, 
  ArrowUpRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { useNavigate } from 'react-router';

export function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const navigate = useNavigate();

  const handleServiceClick = (id: string) => {
    navigate(`/services#service-${id}`);
  };

  const services = [
    {
      id: '01',
      icon: Share2,
      title: 'Social Media',
      description: 'Management & Growth',
      features: ['Content Strategy', 'Community Management']
    },
    {
      id: '02',
      icon: Megaphone,
      title: 'Meta Ads',
      description: 'Paid Advertising',
      features: ['Lead Gen', 'Conversion Campaigns']
    },
    {
      id: '03',
      icon: Search,
      title: 'Google Ads',
      description: 'Search & Display',
      features: ['PPC Strategy', 'YouTube Ads']
    },
    {
      id: '04',
      icon: TrendingUp,
      title: 'SEO',
      description: 'Organic Ranking',
      features: ['On-Page', 'Technical Audit']
    },
    {
      id: '05',
      icon: Monitor,
      title: 'Web Design',
      description: 'Development',
      features: ['Responsive', 'High Performance']
    },
    {
      id: '06',
      icon: MapPin,
      title: 'Local SEO',
      description: 'GMB Profile',
      features: ['Map Ranking', 'Reviews']
    },
  ];

  return (
    <section id="services" className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div className="space-y-4">
            <h2 className="text-5xl md:text-6xl font-black text-white uppercase tracking-tighter">
              Our <span className="text-[#FF2A2A]">Services</span>
            </h2>
            <div className="h-1 w-24 bg-[#FF2A2A]"></div>
          </div>
          <p className="text-neutral-400 max-w-sm text-sm leading-relaxed text-right hidden md:block border-r border-[#FF2A2A] pr-4">
             Scalable solutions for modern businesses. <br/>Engineered for growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-1">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isHovered = hoveredIndex === index;

            return (
              <motion.div
                key={service.id}
                onClick={() => handleServiceClick(service.id)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`relative group p-12 transition-all duration-300 cursor-pointer border border-white/5 hover:border-[#FF2A2A]/30 bg-[#111111] hover:bg-[#161616]`}
              >
                <div className="flex justify-between items-start mb-8">
                   <span className="text-xs font-bold text-[#FF2A2A] tracking-widest">/{service.id}</span>
                   <Icon className={`w-8 h-8 transition-colors duration-300 ${isHovered ? 'text-[#FF2A2A]' : 'text-neutral-600'}`} />
                </div>

                <h3 className="text-2xl font-bold text-white mb-2 uppercase tracking-wide">{service.title}</h3>
                <p className="text-neutral-500 text-sm mb-6">{service.description}</p>

                <div className="flex items-center gap-2 text-xs font-bold text-[#FF2A2A] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                  Explore <ArrowUpRight size={14} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
