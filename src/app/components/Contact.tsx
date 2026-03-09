import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { motion } from 'motion/react';

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#050505] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24">
          
          {/* Contact Information */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div>
              <span className="text-[#FF2A2A] text-sm font-bold tracking-[0.2em] uppercase">Get In Touch</span>
              <h2 className="text-5xl md:text-6xl font-black text-white mt-4 mb-8 uppercase leading-none">
                Start <br/> Project
              </h2>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 border border-white/10 flex items-center justify-center group-hover:bg-[#FF2A2A] group-hover:border-[#FF2A2A] transition-all duration-300">
                   <Mail className="text-white" size={20} />
                </div>
                <div>
                   <p className="text-xs text-neutral-500 uppercase tracking-widest mb-1">Email</p>
                   <a href="mailto:logic@vrlogics.io" className="text-xl font-bold text-white hover:text-[#FF2A2A] transition-colors">logic@vrlogics.io</a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 border border-white/10 flex items-center justify-center group-hover:bg-[#FF2A2A] group-hover:border-[#FF2A2A] transition-all duration-300">
                   <Phone className="text-white" size={20} />
                </div>
                <div>
                   <p className="text-xs text-neutral-500 uppercase tracking-widest mb-1">Phone</p>
                   <a href="tel:+15550199832" className="text-xl font-bold text-white hover:text-[#FF2A2A] transition-colors">+1 (555) 019-9832</a>
                </div>
              </div>

               <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 border border-white/10 flex items-center justify-center group-hover:bg-[#FF2A2A] group-hover:border-[#FF2A2A] transition-all duration-300">
                   <MapPin className="text-white" size={20} />
                </div>
                <div>
                   <p className="text-xs text-neutral-500 uppercase tracking-widest mb-1">Office</p>
                   <p className="text-xl font-bold text-white">San Francisco, CA</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-[#111111] p-10 md:p-12 border border-white/5"
          >
            <form className="space-y-8">
              {/* Row 1 */}
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#FF2A2A] uppercase tracking-widest">Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:outline-none focus:border-[#FF2A2A] transition-colors" placeholder="Enter name" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#FF2A2A] uppercase tracking-widest">Company</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:outline-none focus:border-[#FF2A2A] transition-colors" placeholder="Enter company name" />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#FF2A2A] uppercase tracking-widest">E-mail Address</label>
                  <input type="email" className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:outline-none focus:border-[#FF2A2A] transition-colors" placeholder="Enter email address" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#FF2A2A] uppercase tracking-widest">Phone Number</label>
                  <input type="tel" className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:outline-none focus:border-[#FF2A2A] transition-colors" placeholder="Enter phone number" />
                </div>
              </div>

              {/* Row 3 */}
               <div className="space-y-2">
                  <label className="text-xs font-bold text-[#FF2A2A] uppercase tracking-widest">Requirements</label>
                  <textarea rows={4} className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:outline-none focus:border-[#FF2A2A] transition-colors resize-none" placeholder="Tell us about your project requirements..."></textarea>
                  <p className="text-xs text-neutral-500 pt-2 leading-relaxed">
                    This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.
                  </p>
              </div>

              <button type="submit" className="w-full bg-[#FF2A2A] text-white py-5 font-bold uppercase tracking-widest hover:bg-[#D92424] transition-colors flex items-center justify-center gap-2 mt-4">
                Send Message <Send size={18} />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
