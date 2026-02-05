
import React, { useState, useRef } from 'react';
import { EMAIL_ADDRESS, FB_LINK } from '../constants.tsx';

/**
 * EMAILJS CONFIGURATION:
 * 1. Service ID: service_ym43hag
 * 2. Public Key: WXGg08BuTyhhgEXW_
 * 3. Notification Template (To You): template_fxt5mki
 * 4. Auto-Reply Template (To Client): template_wg86su8
 */

const EMAILJS_SERVICE_ID = "service_ym43hag";
const EMAILJS_PUBLIC_KEY = "WXGg08BuTyhhgEXW_";

// YOUR EXISTING TEMPLATE (Sends mail to kunduservices26@gmail.com)
const NOTIFICATION_TEMPLATE_ID = "template_fxt5mki";

// NEW TEMPLATE (Sends confirmation to the user)
const AUTO_REPLY_TEMPLATE_ID = "template_wg86su8";

interface ContactSectionProps {
  darkMode: boolean;
}

const ContactSection: React.FC<ContactSectionProps> = ({ darkMode }) => {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSending, setIsSending] = useState(false);
  const [sentStatus, setSentStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSending(true);
    setSentStatus('idle');

    try {
      // @ts-ignore - Loaded via script in index.html
      const emailjs = window.emailjs;
      
      if (!emailjs) throw new Error("EmailJS SDK not loaded");

      // 1. Send Notification to Amit Kundu
      const sendNotification = emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        NOTIFICATION_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );

      // 2. Send Auto-Reply to Customer
      const sendAutoReply = emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        AUTO_REPLY_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );

      // Wait for both to complete
      await Promise.all([sendNotification, sendAutoReply]);
      
      setSentStatus('success');
      formRef.current.reset();
    } catch (error) {
      console.error("Email Error:", error);
      setSentStatus('error');
    } finally {
      setIsSending(false);
      setTimeout(() => setSentStatus('idle'), 7000);
    }
  };

  return (
    <section id="contact" className="px-8 max-w-7xl mx-auto py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        {/* Contact Info */}
        <div className="space-y-10 lg:sticky lg:top-32">
          <div className="space-y-4">
            <h2 className="text-6xl md:text-8xl font-black leading-tight tracking-tighter">
              Let's <span className="text-cyan-500">Connect.</span>
            </h2>
            <p className={`text-xl leading-relaxed max-w-md ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Directed by Amit Kundu. Fill out the form below. You will receive an automated confirmation email instantly upon submission.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className={`p-6 rounded-3xl border transition-all ${darkMode ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200 shadow-sm'}`}>
              <div className="w-12 h-12 rounded-2xl bg-cyan-500 flex items-center justify-center text-white mb-4">
                <i className="fas fa-envelope"></i>
              </div>
              <p className="text-[10px] opacity-40 font-bold uppercase tracking-widest mb-1">Official Email</p>
              <p className="font-bold text-sm truncate">{EMAIL_ADDRESS}</p>
            </div>
            
            <a 
              href={FB_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-6 rounded-3xl border transition-all hover:scale-[1.03] ${darkMode ? 'bg-white/5 border-white/10 hover:border-cyan-500/50' : 'bg-white border-gray-200 shadow-sm hover:shadow-xl'}`}
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white mb-4">
                <i className="fab fa-facebook-f"></i>
              </div>
              <p className="text-[10px] opacity-40 font-bold uppercase tracking-widest mb-1">Facebook</p>
              <p className="font-bold text-sm">Amit Kundu</p>
            </a>
          </div>
        </div>

        {/* Form Container */}
        <div className={`relative p-8 md:p-12 rounded-[50px] border shadow-2xl transition-all duration-500 ${
          darkMode ? 'bg-[#0a0a0a] border-white/10' : 'bg-white border-gray-200'
        }`}>
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-cyan-500/10 blur-[100px] rounded-full"></div>
          
          <form ref={formRef} onSubmit={handleSubmit} className="relative z-10 space-y-6">
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-[0.3em] opacity-50 ml-2">Your Name</label>
              <input 
                name="user_name"
                type="text" 
                required
                placeholder="Name"
                className={`w-full px-6 py-4 rounded-2xl outline-none border transition-all ${
                  darkMode ? 'bg-white/5 border-white/10 focus:border-cyan-500 text-white' : 'bg-gray-50 border-gray-200 focus:border-cyan-500 text-gray-900'
                }`}
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-[0.3em] opacity-50 ml-2">Email (For Confirmation)</label>
              <input 
                name="user_email"
                type="email" 
                required
                placeholder="your@email.com"
                className={`w-full px-6 py-4 rounded-2xl outline-none border transition-all ${
                  darkMode ? 'bg-white/5 border-white/10 focus:border-cyan-500 text-white' : 'bg-gray-50 border-gray-200 focus:border-cyan-500 text-gray-900'
                }`}
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-[0.3em] opacity-50 ml-2">WhatsApp Number</label>
              <input 
                name="user_number"
                type="tel" 
                required
                placeholder="+91"
                className={`w-full px-6 py-4 rounded-2xl outline-none border transition-all ${
                  darkMode ? 'bg-white/5 border-white/10 focus:border-cyan-500 text-white' : 'bg-gray-50 border-gray-200 focus:border-cyan-500 text-gray-900'
                }`}
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-[0.3em] opacity-50 ml-2">Message</label>
              <textarea 
                name="user_purpose"
                required
                rows={4}
                placeholder="How can we help?"
                className={`w-full px-6 py-4 rounded-2xl outline-none border transition-all resize-none ${
                  darkMode ? 'bg-white/5 border-white/10 focus:border-cyan-500 text-white' : 'bg-gray-50 border-gray-200 focus:border-cyan-500 text-gray-900'
                }`}
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={isSending}
              className={`w-full py-5 rounded-2xl font-black text-lg uppercase tracking-widest transition-all transform active:scale-95 flex items-center justify-center gap-4 ${
                isSending ? 'bg-gray-700 cursor-not-allowed' : 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-xl hover:shadow-cyan-500/40'
              }`}
            >
              {isSending ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Processing...
                </>
              ) : (
                <>
                  <i className="fas fa-paper-plane"></i>
                  Send Inquiry
                </>
              )}
            </button>

            {sentStatus === 'success' && (
              <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-500 text-center font-bold text-sm animate-fade-in">
                <i className="fas fa-check-circle mr-2"></i> Sent! Please check your email inbox.
              </div>
            )}
            
            {sentStatus === 'error' && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-center font-bold text-sm">
                <i className="fas fa-exclamation-triangle mr-2"></i> Sending failed. Please use WhatsApp.
              </div>
            )}
          </form>
        </div>
      </div>
      <style>{`
        @keyframes fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.5s ease forwards; }
      `}</style>
    </section>
  );
};

export default ContactSection;
