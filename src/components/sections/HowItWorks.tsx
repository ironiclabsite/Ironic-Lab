import { motion } from 'motion/react';
import { Target, Lightbulb, Blocks, BarChart4 } from 'lucide-react';

const steps = [
  {
    icon: <Target className="text-primary" />,
    title: "Identify Problem",
    description: "We dive deep into social and business gaps to find problems worth solving."
  },
  {
    icon: <Lightbulb className="text-primary" />,
    title: "Design Solution",
    description: "Rapidly architecting smart, AI-driven solutions that address root causes."
  },
  {
    icon: <Blocks className="text-primary" />,
    title: "Build Using AI",
    description: "Leveraging exponential technology to execute with 10x efficiency."
  },
  {
    icon: <BarChart4 className="text-primary" />,
    title: "Deploy & Scale",
    description: "Pushing production-ready code that impacts users and scales seamlessly."
  }
];

export default function HowItWorks() {
  return (
    <section className="py-6" id="how-it-works">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-12 bento-card p-12 lg:p-20 text-center"
          >
            <h2 className="text-3xl font-display font-bold mb-16">Our Execution Framework</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, index) => (
                <div key={step.title} className="relative group text-left">
                  <div className="w-12 h-12 bg-white border border-slate-100 rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                    {step.icon}
                    <div className="absolute -top-2 -left-2 w-5 h-5 bg-blue-600 text-white text-[8px] font-bold rounded-lg flex items-center justify-center">0{index + 1}</div>
                  </div>
                  <h3 className="text-lg font-bold mb-3">{step.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
