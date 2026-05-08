import { motion } from 'motion/react';

const stats = [
  { label: "Projects Delivered", value: "24+" },
  { label: "Problems Solved", value: "120+" },
  { label: "Active Builders", value: "48+" },
  { label: "Success Rate", value: "98%" }
];

export default function ImpactSection() {
  return (
    <section className="py-6" id="impact">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-12 bg-blue-600 rounded-[2rem] p-10 lg:p-20 text-white relative overflow-hidden flex flex-col lg:flex-row items-center gap-12"
          >
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-400 rounded-full blur-[120px] opacity-20 -mr-48 -mt-48" />
            
            <div className="relative z-10 flex-1">
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Execution that moves the needle.</h2>
              <p className="text-blue-100/70 text-lg leading-relaxed max-w-xl">
                Our metric for success is the real-world impact our tools create. From local SMEs to regional platforms, we build for scale.
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 w-full lg:w-auto">
              {stats.map((stat, index) => (
                <div key={stat.label} className="p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm text-center">
                  <div className="text-3xl font-display font-bold mb-1">{stat.value}</div>
                  <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
