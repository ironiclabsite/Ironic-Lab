import { motion } from 'motion/react';
import { Cpu, Zap, LineChart, Code2, ShieldCheck, ArrowRight, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: <Cpu size={32} />,
    title: "AI Application Development",
    description: "End-to-end development of AI-native applications. From RAG systems to intelligent agents, we build the brains of your next product.",
    benefits: ["Custom LLM integration", "Intelligent UX design", "Scalable architectures"]
  },
  {
    icon: <Zap size={32} />,
    title: "Automation Systems",
    description: "Internal and external workflow automation that saves hundreds of man-hours. We turn manual bottlenecks into automated assets.",
    benefits: ["API orchestration", "No-code/Low-code bridges", "Custom bot development"]
  },
  {
    icon: <LineChart size={32} />,
    title: "Business Tools for SMEs",
    description: "Digital transformation for small businesses. We build the specialized tools that larger companies pay millions for, optimized for you.",
    benefits: ["Inventory systems", "Customer portals", "Unified dashboards"]
  },
  {
    icon: <Code2 size={32} />,
    title: "Custom Software Solutions",
    description: "When off-the-shelf doesn't cut it. Bespoke web and mobile applications built for high performance and clean user experience.",
    benefits: ["Technical consulting", "Legacy migration", "Cloud native builds"]
  },
  {
    icon: <ShieldCheck size={32} />,
    title: "Private AI Training",
    description: "Internal team training for select partners. We teach your lead developers how to leverage AI to 10x their output.",
    benefits: ["AI methodology", "Tool stacking", "Execution mindset"]
  },
  {
    icon: <Globe size={32} />,
    title: "Technology Solution",
    description: "Comprehensive hardware and software integrations for industrial and enterprise scaling. We bridge the gap between physical infrastructure and digital intelligence.",
    benefits: ["Hybrid integrations", "IoT ecosystems", "Scalable infrastructure"]
  }
];

export default function Services() {
  return (
    <main className="pt-32 pb-24">
      <div className="container-custom">
        <div className="max-w-3xl mb-20 px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-8">
              Expertise In <span className="text-primary italic">Execution.</span>
            </h1>
            <p className="text-xl text-gray-500 leading-relaxed">
              We offer a range of elite development services designed to move the needle for your business or social impact project.
            </p>
          </motion.div>
        </div>

        <div className="space-y-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 lg:p-12 bg-white border border-slate-100 rounded-[40px] hover:shadow-2xl hover:shadow-blue-600/5 transition-all duration-500 flex flex-col lg:flex-row gap-12 items-start"
            >
              <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500 shrink-0 shadow-sm">
                {service.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-3xl font-display font-bold mb-6 group-hover:text-blue-600 transition-colors">{service.title}</h3>
                <p className="text-lg text-slate-500 mb-8 max-w-2xl leading-relaxed">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-3 mb-10">
                  {service.benefits.map(benefit => (
                    <span key={benefit} className="px-4 py-2 bg-slate-50 text-slate-600 rounded-full text-xs font-semibold uppercase tracking-wider border border-slate-100">
                      {benefit}
                    </span>
                  ))}
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center space-x-3 px-8 py-4 bg-blue-600 text-white rounded-xl font-bold group-hover:shadow-lg shadow-blue-200 transition-all text-sm"
                >
                  <span>Request Proposal</span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
