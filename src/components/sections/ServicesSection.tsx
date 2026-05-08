import { motion } from 'motion/react';
import { Cpu, Code2, LineChart, ShieldCheck, Zap } from 'lucide-react';

const services = [
  {
    icon: <Cpu className="text-primary" />,
    title: "AI Application Development",
    description: "Custom AI-powered applications tailored to solve complex business challenges."
  },
  {
    icon: <Zap className="text-primary" />,
    title: "Automation Systems",
    description: "Intelligent workflows that eliminate repetitive tasks and boost team productivity."
  },
  {
    icon: <LineChart className="text-primary" />,
    title: "Business Tools for SMEs",
    description: "Scalable software solutions designed to give small businesses an elite technical edge."
  },
  {
    icon: <Code2 className="text-primary" />,
    title: "Custom Software Solutions",
    description: "Full-stack development built with modern architectures for performance and scale."
  },
  {
    icon: <ShieldCheck className="text-primary" />,
    title: "AI Training (Internal)",
    description: "Exclusive access to our proprietary AI framework and execution methodology."
  },
  {
    icon: <Code2 className="text-primary" />,
    title: "Technology Solution",
    description: "Comprehensive technical strategies and high-performance infrastructure builds."
  }
];

export default function ServicesSection() {
  return (
    <section className="py-6" id="services-preview">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Header Block */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-5 bento-card flex flex-col justify-center"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-display font-bold">Core Services</h2>
              <span className="text-xs text-blue-600 font-bold uppercase tracking-widest">Execution Built &rarr;</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-8">
              We don't just consult. We build, deploy, and scale tools that deliver immediate value to your organization.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {services.map((service, index) => (
                <div key={index} className="p-4 bg-white rounded-2xl border border-slate-100 group hover:border-blue-200 transition-colors">
                  <div className="w-8 h-8 bg-blue-50 rounded-lg mb-3 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    {service.icon}
                  </div>
                  <div className="text-[10px] font-bold uppercase tracking-tight leading-tight">{service.title}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right side large block (Visual or Highlight) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-7 bg-slate-900 rounded-[2rem] p-10 text-white flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full blur-[100px] opacity-20 -mr-32 -mt-32" />
            
            <div className="relative z-10">
              <h3 className="text-3xl font-display font-bold mb-6">Built for Impact</h3>
              <p className="text-slate-400 max-w-md mb-8">
                Every line of code we write is aimed at solving a specific real-world problem. We prioritize impact over complex features.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap gap-4">
               {['Automated', 'AI-Powered', 'Scalable', 'Execution-First'].map(tag => (
                 <span key={tag} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest">
                   {tag}
                 </span>
               ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
