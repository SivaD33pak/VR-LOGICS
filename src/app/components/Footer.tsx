import { Facebook, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';
import { Link } from 'react-router';

export function Footer() {
  const servicesData = [
    {
      title: "Digital Marketing Services",
      items: [
        "Digital Marketing", "Search Engine Optimization", "Social Media Marketing", 
        "Online Advertising", "Content Marketing", "Influencer Marketing", 
        "Online Reputation Management", "Mobile App Marketing", "Video Marketing", 
        "Digital Consultancy", "Digital Transformation Services", "IT Solutions"
      ]
    },
    {
      title: "Design & Development",
      items: [
        "Web Development", "Mobile App Development", "Custom Website Development"
      ]
    },
    {
      title: "Online Branding",
      items: [
        "Branding", "Influencer Marketing", "Corporate Video Production", "Video Production"
      ]
    }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#' },
    { icon: Instagram, href: '#' },
    { icon: Linkedin, href: '#' },
    { icon: Twitter, href: '#' },
    { icon: Youtube, href: '#' },
  ];

  const renderTitle = (title: string) => {
    const words = title.split(' ');
    return (
      <span className="uppercase tracking-widest text-base font-bold">
        {words.map((word, index) => (
          <span key={index} className={index === 1 ? 'text-[#ff2929]' : 'text-white'}>
            {word}{index < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>
    );
  };

  return (
    <footer className="bg-[#050505] text-neutral-400 pt-24 pb-8 border-t border-white/5">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-16 mb-24">
          
          {/* Company Info & Quote */}
          <div className="xl:col-span-1 space-y-6">
            <Link to="/" className="inline-block text-3xl font-black text-white tracking-tighter uppercase">
               <span className="text-[#ff2929]">VR</span> LOGICS.
            </Link>
            <p className="text-sm leading-relaxed text-neutral-500 italic max-w-xs border-l-2 border-[#ff2929] pl-4">
              "Engineering the future of digital interaction. Data-driven logic meets creative vision."
            </p>
          </div>

          {/* Services Grid (3 Columns) */}
          <div className="xl:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-12">
            {servicesData.map((category, idx) => (
              <div key={idx}>
                <div className="mb-8">
                  {renderTitle(category.title)}
                </div>
                <ul className="space-y-4">
                  {category.items.map((item) => {
                     const slug = item.toLowerCase().replace(/\s+/g, '-');
                     return (
                      <li key={item}>
                        <Link 
                          to={`/service/${slug}`} 
                          className="hover:text-[#ff2929] transition-colors text-sm font-medium tracking-wide"
                        >
                          {item}
                        </Link>
                      </li>
                     );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* Minimal Company Logo Icon */}
          <Link to="/" className="w-10 h-10 border border-white/10 hover:border-[#ff2929] transition-colors flex items-center justify-center group">
             <span className="text-[#ff2929] font-black text-xl leading-none group-hover:scale-110 transition-transform">V</span>
          </Link>

          {/* Social Icons */}
          <div className="flex items-center gap-6">
             {socialLinks.map((social, idx) => {
               const Icon = social.icon;
               return (
                 <a 
                   key={idx} 
                   href={social.href} 
                   className="text-neutral-500 hover:text-[#ff2929] transition-colors"
                   aria-label={`Follow us on social media`}
                 >
                    <Icon size={20} strokeWidth={1.5} />
                 </a>
               )
             })}
          </div>

        </div>

        {/* Minimal Sub-Footer */}
        <div className="pt-8 mt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          {/* Left Side */}
          <div className="text-center md:text-left text-neutral-500 w-full md:w-auto">
            VRLOGICS. Pvt Ltd. All Rights Reserved.
          </div>
          
          {/* Right Side */}
          <div className="flex items-center justify-center md:justify-end gap-4 w-full md:w-auto">
            <Link to="/privacy-policy" className="text-neutral-500 hover:text-white transition-colors duration-300">
              Privacy Policy
            </Link>
            <span className="text-neutral-700">|</span>
            <Link to="/terms-and-conditions" className="text-neutral-500 hover:text-white transition-colors duration-300">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
