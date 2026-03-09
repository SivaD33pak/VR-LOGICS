import { useState, useEffect, useRef } from 'react';
import { Menu, X, MoreHorizontal, ChevronDown, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation, useNavigate, Link } from 'react-router';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Mobile menu state
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false); // Desktop "More" mega menu state
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpandedCategory, setMobileExpandedCategory] = useState<string | null>(null);
  
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsMenuOpen(false);
    setIsMegaMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  const handleMouseEnter = (category: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(category);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 200);
  };

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    setIsMegaMenuOpen(false);
    setActiveDropdown(null);
    navigate(href);
  };

  const toggleMobileCategory = (category: string) => {
    setMobileExpandedCategory(mobileExpandedCategory === category ? null : category);
  };

  // Primary Navigation (Top Bar)
  const navigation = {
    "Digital Marketing": [
      "Social Marketing", "Search Engine Optimization", "Content Marketing", 
      "Online Advertising", "Google Ads", "Meta Ads", "Influencer Marketing", 
      "Online Reputation", "Video Marketing", "Meme Marketing", "Photo Shoot", "Video Shoot"
    ],
    "Web Development": [
      "Web Design Service", "App Development", "Flutter App Development", 
      "Android App Development", "IOS App Development", "Custom App Development", 
      "Ecommerce Solutions"
    ],
    "Branding": [
      "Influencer Marketing", "Corporate Video Production", "Video Production", 
      "Digital Business Card Maker", "Ad Film Making", "Theatre Advertising", 
      "Product Photography"
    ],
    "Company": [
      "About", "Team", "Contact"
    ]
  };

  // Mega Menu Structure
  const megaMenuData = {
    "Marketing Strategies": [
      "Digital Marketing", "Social Media Marketing", "Search Engine Optimization", 
      "Content Marketing", "Online Advertising", "Influencer Marketing", 
      "Online Reputation", "Video Marketing"
    ],
    "Development": [
      "Web Development", "Mobile App Development", "Custom Website Development", 
      "Ecommerce Solutions"
    ],
    "Online Branding": [
      "Branding", "Influencer Marketing", "Corporate Video Production", 
      "Photo Shoot", "Video Production"
    ]
  };

  const bottomNav = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "About Us", href: "/#about" },
    { name: "Team", href: "/company/team" },
    { name: "Contact Us", href: "/#contact" }
  ];

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? 'bg-[#050505]/95 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center cursor-pointer z-50 relative" onClick={() => handleNavClick('/')}>
             <span className="text-2xl font-black tracking-tighter uppercase transition-all duration-300">
               <span className="text-[#ff2a2a]">VR</span>
               <AnimatePresence>
                 {!scrolled && (
                   <motion.span 
                     initial={{ opacity: 0, width: 0 }}
                     animate={{ opacity: 1, width: 'auto' }}
                     exit={{ opacity: 0, width: 0 }}
                     className="text-white ml-2"
                   >
                     LOGICS.
                   </motion.span>
                 )}
               </AnimatePresence>
             </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {Object.entries(navigation).map(([category, items]) => (
              <div 
                key={category} 
                className="relative group"
                onMouseEnter={() => handleMouseEnter(category)}
                onMouseLeave={handleMouseLeave}
              >
                <button 
                  className={`text-[13px] font-bold uppercase tracking-widest transition-colors flex items-center gap-1 ${
                    activeDropdown === category ? 'text-[#ff2a2a]' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {category}
                </button>

                {/* Standard Dropdown Menu */}
                <AnimatePresence>
                  {activeDropdown === category && !isMegaMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 pt-6 min-w-[260px]"
                    >
                      <div className="bg-[#111111] border border-white/10 p-2 shadow-2xl rounded-sm">
                        <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
                          {items.map((item) => {
                            const slug = item.toLowerCase().replace(/\s+/g, '-');
                            const basePath = category === "Company" ? "/company" : "/service";
                            return (
                              <Link
                                key={item}
                                to={`${basePath}/${slug}`}
                                onClick={() => setActiveDropdown(null)}
                                className="block px-4 py-3 text-sm text-neutral-400 hover:text-white hover:bg-white/5 transition-colors uppercase tracking-wide"
                              >
                                {item}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
            
            <button 
              onClick={() => setIsMegaMenuOpen(true)}
              className="text-neutral-400 hover:text-[#ff2a2a] transition-colors p-2"
              aria-label="Open Mega Menu"
            >
              <MoreHorizontal size={24} />
            </button>
          </nav>

          {/* Mobile menu button */}
          <div className="lg:hidden z-50">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`text-white hover:text-[#ff2a2a] transition-colors ${isMenuOpen || isMegaMenuOpen ? 'text-white' : ''}`}
            >
              {isMenuOpen || isMegaMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mega Menu Overlay (Desktop & Mobile Unified Design) */}
      <AnimatePresence>
        {(isMegaMenuOpen || isMenuOpen) && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} // smooth ease
            className="fixed inset-0 z-50 bg-[#ff2a2a]/95 backdrop-blur-md overflow-y-auto"
          >
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-8 min-h-screen flex flex-col">
              
              {/* Header inside overlay */}
              <div className="flex justify-between items-center mb-12 md:mb-20">
                <div className="flex items-center gap-2">
                   <span className="text-white text-2xl font-black uppercase tracking-tighter">VR Logics.</span>
                </div>
                <button 
                  onClick={() => { setIsMegaMenuOpen(false); setIsMenuOpen(false); }}
                  className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-[#ff2a2a] transition-all"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Mega Menu Grid */}
              <div className="grid lg:grid-cols-3 gap-12 lg:gap-24 mb-auto">
                {Object.entries(megaMenuData).map(([category, items], idx) => (
                  <div key={category} className="space-y-6">
                    {/* Mobile Accordion Toggle */}
                    <button 
                      onClick={() => toggleMobileCategory(category)}
                      className="flex items-center justify-between w-full lg:hidden text-white border-b border-white/20 pb-4"
                    >
                      <h3 className="text-2xl font-black uppercase tracking-tight">{category}</h3>
                      <ChevronDown 
                        className={`transition-transform duration-300 ${mobileExpandedCategory === category ? 'rotate-180' : ''}`} 
                      />
                    </button>

                    {/* Desktop Title */}
                    <h3 className="hidden lg:block text-2xl font-black text-white uppercase tracking-tight mb-8 border-b border-white/20 pb-4">
                      {category}
                    </h3>
                    
                    {/* List Items */}
                    <motion.ul 
                      initial={false}
                      animate={{ 
                        height: (window.innerWidth < 1024 && mobileExpandedCategory !== category) ? 0 : 'auto',
                        opacity: (window.innerWidth < 1024 && mobileExpandedCategory !== category) ? 0 : 1
                      }}
                      className="space-y-4 overflow-hidden lg:overflow-visible lg:h-auto lg:opacity-100"
                    >
                      {items.map((item, i) => {
                         const slug = item.toLowerCase().replace(/\s+/g, '-');
                         return (
                          <li key={item}>
                            <Link 
                              to={`/service/${slug}`}
                              onClick={() => { setIsMegaMenuOpen(false); setIsMenuOpen(false); }}
                              className="text-white/80 hover:text-white text-lg font-medium transition-all hover:translate-x-2 inline-flex items-center gap-2 group"
                            >
                              <span className="w-0 overflow-hidden group-hover:w-4 transition-all duration-300 opacity-0 group-hover:opacity-100">
                                <ArrowRight size={14} />
                              </span>
                              {item}
                            </Link>
                          </li>
                         );
                      })}
                    </motion.ul>
                  </div>
                ))}
              </div>

              {/* Bottom Secondary Nav */}
              <div className="mt-16 pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-6 text-white">
                <nav className="flex flex-wrap justify-center gap-8">
                  {bottomNav.map(nav => (
                    <Link 
                      key={nav.name}
                      to={nav.href}
                      onClick={() => { setIsMegaMenuOpen(false); setIsMenuOpen(false); }}
                      className="text-sm font-bold uppercase tracking-widest hover:text-white/70 transition-colors"
                    >
                      {nav.name}
                    </Link>
                  ))}
                </nav>
                <div className="text-white/60 text-xs uppercase tracking-widest">
                  © 2026 VR Logics. All Rights Reserved.
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
