import { motion } from "motion/react";
import { Mail, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    // Simulate network request
    setTimeout(() => {
      setStatus("success");
      setTimeout(() => setStatus("idle"), 3000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 relative bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
              Let's Build Something Great.
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Have a question about our apps, need support, or want to suggest a feature? We'd love to hear from you.
            </p>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-blue-600 w-max mb-8 transition-colors">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-blue-600">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-blue-100 uppercase tracking-widest">Contact Developer</p>
                <a href="mailto:borngreatproperties@gmail.com" className="text-white font-semibold text-sm">
                  borngreatproperties@gmail.com
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden"
          >
            {status === "success" && (
              <div className="absolute inset-0 bg-blue-600 flex flex-col items-center justify-center z-20 text-white p-8 text-center animate-in fade-in duration-300">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4">
                  <Send size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                <p className="text-white/80">We'll get back to you as soon as possible.</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-1">Name</label>
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-1">Email</label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-1">Message</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none"
                  placeholder="How can we help?"
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full bg-white text-slate-950 font-semibold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-100 transition-colors disabled:opacity-50"
              >
                {status === "submitting" ? "Sending..." : "Send Message"}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
