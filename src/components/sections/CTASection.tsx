import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CTASection() {
  return (
    <section className="py-6 mb-12" id="cta">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-slate-50 border border-slate-100 rounded-[2rem] p-12 lg:p-24 text-center relative overflow-hidden"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-100 rounded-full blur-[120px] opacity-30 -z-10" />

          <div className="max-w-2xl mx-auto relative z-10">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-8">
              Work with a team that builds solutions — not just ideas.
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/contact" className="btn-primary w-full sm:w-auto">Start a Project</Link>
              <Link to="/contact" className="btn-secondary w-full sm:w-auto text-center">Contact Us</Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
