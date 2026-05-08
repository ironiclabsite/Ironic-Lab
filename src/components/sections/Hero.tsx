import { motion } from 'motion/react';
import { ArrowRight, Globe, Zap, Shield, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { collection, getCountFromServer } from 'firebase/firestore';
import { db } from '../../lib/firebase';

export default function Hero() {
  const [counts, setCounts] = useState({ projects: 12, team: 3 });

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [projectsSnap, teamSnap] = await Promise.all([
          getCountFromServer(collection(db, 'projects')),
          getCountFromServer(collection(db, 'team'))
        ]);
        setCounts({
          projects: Math.max(12, projectsSnap.data().count),
          team: Math.max(3, teamSnap.data().count)
        });
      } catch (e) {
        console.error(e);
      }
    };
    fetchCounts();
  }, []);

  return (
    <section className="pt-24 pb-12 overflow-hidden bg-white" id="hero">
      <div className="container-custom">
        <div className="w-full">
          {/* Main Hero Card - Now Full Width */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative bg-slate-900 rounded-[3rem] p-8 lg:p-24 overflow-hidden min-h-[calc(100vh-theme(spacing.36))] flex flex-col justify-center border border-slate-800 shadow-2xl"
          >
            {/* Animated Grid Background */}
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#3b82f6 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }} />
            
            {/* 3D Rotating Globe Background Accessory - Repositioned for center-right */}
            <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] pointer-events-none opacity-40 mix-blend-screen hidden lg:block">
              <motion.div 
                animate={{ rotateY: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="w-full h-full relative"
                style={{ perspective: "1000px", transformStyle: "preserve-3d" }}
              >
                <div className="absolute inset-0 rounded-full border-[1px] border-blue-500/40" />
                <div className="absolute inset-0 rounded-full border-[1px] border-blue-500/20 rotate-45" />
                <div className="absolute inset-0 rounded-full border-[1px] border-blue-500/20 -rotate-45" />
                <div className="absolute inset-0 rounded-full border-[1px] border-blue-500/10 rotate-90" />
                
                {/* Internal Rings */}
                <div className="absolute inset-10 rounded-full border-[0.5px] border-blue-400/10" />
                <div className="absolute inset-20 rounded-full border-[0.5px] border-blue-300/10 rotate-12" />
              </motion.div>
            </div>

            <div className="relative z-10">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-4xl md:text-8xl font-display font-extrabold leading-[1] mb-10 text-white tracking-tight"
              >
                Intelligent AI <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-blue-600">
                  Built to Execute.
                </span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed mb-14"
              >
                Moving beyond the theoretical. Ironic Lab architecturally builds, deploys, and scales high-impact AI infrastructure for the continent's most complex challenges.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-8"
              >
                <Link to="/contact" className="group px-12 py-6 bg-blue-600 text-white rounded-[2rem] font-bold flex items-center justify-center space-x-4 hover:bg-blue-500 transition-all shadow-2xl shadow-blue-600/30 w-full sm:w-auto">
                  <span className="text-lg">Start Building</span>
                  <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform" />
                </Link>
                <Link to="/about" className="px-12 py-6 bg-transparent border border-slate-700 text-white rounded-[2rem] font-bold hover:bg-slate-800/50 transition-all flex items-center justify-center space-x-3 w-full sm:w-auto">
                  <Globe size={20} className="text-blue-500" />
                  <span className="text-lg">Our Framework</span>
                </Link>
              </motion.div>

              {/* Added bottom stats in a clean row */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-20 pt-12 border-t border-slate-800/50 grid grid-cols-2 lg:grid-cols-4 gap-8"
              >
                <div>
                  <div className="text-3xl font-bold text-white font-display mb-1">{counts.projects}+</div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Client Deployments</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white font-display mb-1">99.9%</div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">System Reliability</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white font-display mb-1">{counts.team}</div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Elite Builders</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white font-display mb-1">24/7</div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Active Monitoring</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
