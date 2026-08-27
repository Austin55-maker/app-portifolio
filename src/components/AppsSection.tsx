import { motion } from "motion/react";
import { APPS } from "../data";
import { ExternalLink } from "lucide-react";

export function AppsSection() {
  return (
    <section id="apps" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold text-white mb-4"
          >
            Our Portfolio
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 max-w-2xl mx-auto text-lg"
          >
            A collection of high-performance applications designed to enhance your daily life.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {APPS.map((app, index) => (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-slate-900 border border-slate-800 rounded-3xl p-6 transition-all hover:border-slate-700"
            >
              {/* Icon Placeholder */}
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${app.iconGradient} shadow-lg mb-6 flex items-center justify-center`}
              >
                <div className="w-8 h-8 bg-white/20 rounded-full backdrop-blur-sm" />
              </div>

              <div className="mb-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 mb-2 px-2 py-1 bg-blue-500/10 rounded-md inline-block">
                  {app.category}
                </span>
                <h3 className="text-xl font-bold text-white mb-2">{app.name}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {app.description}
                </p>
              </div>

              <a
                href={app.playStoreUrl}
                className="inline-flex items-center gap-2 text-xs font-semibold text-blue-400 group-hover:text-blue-300 transition-colors mt-4"
              >
                View on Google Play
                <ExternalLink size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
