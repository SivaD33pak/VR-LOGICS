import { motion } from 'motion/react';
import { CheckCircle2, Share2, Megaphone, Search, TrendingUp, Monitor, MapPin, Palette, Video, Target, MessageCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';
import { useEffect } from 'react';
import { useLocation } from 'react-router';

export default function ServiceDetails() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  const services = [
    {
      id: '01',
      icon: Share2,
      title: 'Social Media Management',
      intro: 'Your customers are already spending hours every day on social media. Our job is to make sure your business appears in front of them consistently and professionally.',
      description: 'We manage your social media profiles and turn them into a powerful marketing channel. Our team plans a content strategy based on your industry, target audience, and goals. We design attractive creatives, write engaging captions, use proper hashtag strategies, and maintain a consistent posting schedule.',
      details: 'We also monitor messages and comments so that no enquiry is missed. By improving content quality, engagement, and brand presence, we help build trust with your audience and increase walk-ins, enquiries, and sales.',
      features: ['Monthly content planning', 'Creative post & reel design', 'Caption writing & hashtag research', 'Audience engagement', 'Profile optimization', 'Performance tracking']
    },
    {
      id: '02',
      icon: Megaphone,
      title: 'Social Media Advertising (Meta Ads)',
      intro: 'Posting alone is not enough. Paid advertising helps your business reach thousands of potential customers instantly.',
      description: 'We create and manage highly targeted advertising campaigns on Instagram and Facebook. Our team identifies the right audience based on location, age, interests, and behaviour so your ads reach people who are most likely to buy your product or service.',
      details: 'We design attractive ad creatives, write persuasive ad copy, and continuously optimize campaigns to reduce cost and increase results. Whether your goal is lead generation, website visits, WhatsApp enquiries, or direct sales — we build campaigns that deliver measurable results.',
      features: ['Quality leads', 'WhatsApp enquiries', 'Website traffic', 'Brand awareness', 'Higher ROI on ad spend']
    },
    {
      id: '03',
      icon: Search,
      title: 'Google Ads (Search & YouTube Ads)',
      intro: 'Google Ads help you reach customers at the exact moment they are searching for your service.',
      description: 'When someone searches on Google for services related to your business, your advertisement appears at the top of the search results. This brings highly interested customers who are ready to contact or purchase.',
      details: 'We set up search ads, call ads, and YouTube video ads depending on your business needs. Our team performs keyword research, competitor analysis, and continuous optimization to improve performance and reduce wasted budget.',
      features: ['Search Ads', 'Display Ads', 'YouTube Ads', 'Call & WhatsApp leads', 'Conversion tracking']
    },
    {
      id: '04',
      icon: TrendingUp,
      title: 'Search Engine Optimization (SEO)',
      intro: 'SEO helps your website appear organically on Google without paying for advertisements.',
      description: 'We optimize your website structure, content, and technical performance so search engines understand your business and rank it higher in search results. Our team researches the keywords your customers are searching for and strategically integrates them into your website.',
      details: 'We also improve page speed, mobile performance, and create optimized content that builds long-term visibility. With consistent SEO work, your business receives regular traffic and enquiries every month.',
      features: ['Free organic traffic', 'Long-term visibility', 'Higher credibility', 'Continuous customer enquiries']
    },
    {
      id: '05',
      icon: Monitor,
      title: 'Website Design & Development',
      intro: 'Your website is your digital showroom. A professional website builds trust and converts visitors into customers.',
      description: 'We design modern, mobile-friendly, and fast-loading websites tailored to your business. Every website we create is user-friendly, visually appealing, and optimized for lead generation.',
      details: 'We integrate contact forms, WhatsApp buttons, call options, and clear service information so visitors can easily contact you. Our websites are also SEO-ready, ensuring better search engine visibility.',
      features: ['Mobile responsive design', 'Fast loading speed', 'WhatsApp & call integration', 'SEO friendly structure', 'Secure hosting support']
    },
    {
      id: '06',
      icon: MapPin,
      title: 'Google Business Profile Optimization',
      intro: 'Most local customers search on Google Maps before visiting a shop or service provider. A properly optimized Google Business Profile helps your business appear in these “near me” searches.',
      description: 'We create or optimize your profile with correct information, categories, services, images, and keywords. We regularly update photos, posts, and business details while helping you collect customer reviews.',
      details: 'This improves your local ranking and increases calls, direction requests, and store visits from nearby customers.',
      features: ['Profile setup', 'Photo updates', 'Review management', 'Local ranking', 'Weekly optimization']
    },
    {
      id: '07',
      icon: Palette,
      title: 'Graphic Designing & Branding',
      intro: 'A strong brand identity makes your business look professional and trustworthy. Customers often judge a business within seconds based on its visual appearance.',
      description: 'We design creative visuals that represent your brand personality and attract attention. From logos to promotional materials, we ensure your business maintains a consistent and professional look across all platforms.',
      details: '',
      features: ['Logo design', 'Brand color & typography selection', 'Social media creatives', 'Brochures & flyers', 'Business cards', 'Advertising creatives']
    },
    {
      id: '08',
      icon: Video,
      title: 'Content Creation (Reels & Video Editing)',
      intro: 'Video content is currently the most powerful marketing format online. Short videos and reels attract attention, increase engagement, and help your brand reach new audiences quickly.',
      description: 'We plan, edit, and optimize video content suitable for Instagram, Facebook, and YouTube Shorts. Our videos are designed to be engaging, informative, and shareable, helping your business gain visibility and credibility.',
      details: 'Regular video content helps build trust and keeps your brand active in customers’ minds.',
      features: ['Reels editing', 'Promotional videos', 'Product showcase', 'Motion graphics', 'YouTube shorts']
    },
    {
      id: '09',
      icon: Target,
      title: 'Lead Generation & Conversion',
      intro: 'Marketing is successful only when it brings customers. Our lead generation systems are designed to capture interested prospects and convert them into enquiries.',
      description: 'We create landing pages, run targeted campaigns, and set up enquiry funnels that guide potential customers toward contacting your business. We also implement retargeting strategies to reach people who previously showed interest but didn’t contact you.',
      details: 'This ensures your marketing investment produces measurable business results.',
      features: ['Lead systems', 'Landing pages', 'WhatsApp automation', 'Lead forms', 'Funnel setup']
    },
    {
      id: '10',
      icon: MessageCircle,
      title: 'WhatsApp & Email Marketing',
      intro: 'Customer retention is as important as customer acquisition. Staying connected with existing customers increases repeat sales and loyalty.',
      description: 'We set up promotional campaigns through WhatsApp and email to inform customers about offers, updates, and new services. Automated messaging systems help you maintain communication without manual effort.',
      details: 'This is especially effective for seasonal offers, reminders, promotions, and announcements.',
      features: ['Bulk WhatsApp campaigns', 'Promotional broadcasts', 'Festival offers', 'Email newsletters', 'Customer retention strategy']
    }
  ];

  return (
    <div className="pt-32 pb-16 bg-[#0A0A0A] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Section */}
        <div className="mb-24">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-neutral-500 hover:text-[#FF2A2A] transition-colors mb-8 group text-sm font-bold uppercase tracking-widest"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
             <span className="text-[#FF2A2A] text-sm font-bold tracking-[0.2em] uppercase">Detailed Protocol</span>
             <h1 className="text-5xl md:text-7xl font-black text-white mt-4 uppercase leading-none">
              Services
             </h1>
          </motion.div>
        </div>

        {/* Services Grid */}
        <div className="space-y-32">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                id={`service-${service.id}`}
                className="grid lg:grid-cols-[1fr_2fr] gap-16 border-t border-white/5 pt-16 scroll-mt-32"
              >
                {/* Left Column: Title & Intro */}
                <div>
                  <div className="flex items-center gap-4 mb-6">
                     <span className="text-[#FF2A2A] font-mono text-xl font-bold">/{service.id}</span>
                     <Icon size={24} className="text-[#FF2A2A]" />
                  </div>
                  <h2 className="text-4xl font-black text-white mb-6 leading-none uppercase">
                    {service.title}
                  </h2>
                </div>

                {/* Right Column: Detailed Description & Features */}
                <div className="space-y-8">
                  <div className="space-y-6 text-neutral-400 leading-relaxed text-lg">
                    <p className="text-white font-bold">{service.intro}</p>
                    <p>{service.description}</p>
                    {service.details && <p>{service.details}</p>}
                  </div>

                  <div className="pt-8">
                    <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-xs flex items-center gap-2">
                       Deliverables
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-3 group">
                          <div className="mt-1 w-2 h-2 rounded-full bg-[#FF2A2A] group-hover:scale-150 transition-transform" />
                          <span className="text-neutral-300 text-sm font-medium uppercase tracking-wide">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-32 text-center bg-[#111111] p-16 border border-white/5">
            <h3 className="text-3xl font-black text-white uppercase mb-4">Ready to Launch?</h3>
            <p className="text-neutral-500 mb-8 max-w-xl mx-auto">
              Initialize your growth protocol today.
            </p>
            <Link 
              to="/#contact" 
              className="inline-block bg-[#FF2A2A] text-white px-10 py-4 font-bold uppercase tracking-widest hover:bg-[#D92424] transition-all"
            >
              Start Project
            </Link>
        </div>
      </div>
    </div>
  );
}
