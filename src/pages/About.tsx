import { motion } from 'motion/react';
import { Target, Eye, ShieldAlert } from 'lucide-react';

export default function About() {
  return (
    <main className="pt-32 pb-24">
      <div className="container-custom">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-8">
              We Build Solutions, <span className="text-primary italic">Not Just Skills.</span>
            </h1>
            <p className="text-xl text-gray-500 leading-relaxed">
              Ironic Lab is a private development team based on the belief that the best way to master AI is by using it to solve real-world problems.
            </p>
          </motion.div>
        </div>

        {/* Vision/Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 bg-slate-50 rounded-[40px] border border-slate-100"
          >
            <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg shadow-blue-200">
              <Target size={28} />
            </div>
            <h3 className="text-3xl font-display font-bold mb-6">Our Mission</h3>
            <p className="text-slate-600 leading-relaxed">
              Our mission is to architect and deploy AI systems that address critical social and business gaps. We operate as a high-performance unit where every line of code serves a purpose. We aren't just learning to use AI; we're using AI to lead.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 bg-slate-900 rounded-[40px] text-white"
          >
            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-white mb-8 border border-white/10">
              <Eye size={28} />
            </div>
            <h3 className="text-3xl font-display font-bold mb-6">Our Vision</h3>
            <p className="text-slate-400 opacity-80 leading-relaxed">
              To be the premier private execution lab for AI-driven solutions across Africa and beyond. We see a future where technical elite teams can bypass traditional hurdles using exponential technology to solve global-scale problems.
            </p>
          </motion.div>
        </div>

        {/* Principles */}
        <div className="bg-white rounded-[40px] border border-gray-100 p-12 lg:p-24 relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl font-display font-bold mb-16 text-center">The Ironic Standard</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center">
                <ShieldAlert className="mx-auto text-primary mb-6" size={32} />
                <h4 className="font-display font-bold text-xl mb-4">Private & Selective</h4>
                <p className="text-gray-500 text-sm">We only take on projects where we can deliver 10x value. We value focus over volume.</p>
              </div>
              <div className="text-center">
                <div className="w-1 h-24 bg-gray-100 mx-auto hidden md:block absolute left-1/3 top-1/2 -translate-y-1/2" />
                <div className="w-1 h-24 bg-gray-100 mx-auto hidden md:block absolute left-2/3 top-1/2 -translate-y-1/2" />
                <h4 className="font-display font-bold text-xl mb-4">High Standards</h4>
                <p className="text-gray-500 text-sm">Mediocrity is our enemy. Every build must be polished, performant, and impactful.</p>
              </div>
              <div className="text-center">
                <h4 className="font-display font-bold text-xl mb-4">Real Execution</h4>
                <p className="text-gray-500 text-sm">Ideas are cheap. Shipping to production is everything. We are defined by what we ship.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
