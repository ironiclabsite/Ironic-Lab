import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, ExternalLink } from 'lucide-react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

const categories = ["All", "AI Solutions", "Web Platforms", "Automations", "Technology Solution"];

const staticProjects = [
  {
    id: "1",
    title: "ScanDish",
    category: "AI Solutions",
    description: "A smart QR-based contactless menu and ordering system for modern restaurants. Integrated with AI for menu optimization suggestions.",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "2",
    title: "GETPaid",
    category: "Web Platforms",
    description: "Simplified payment request platform designed for small service providers in growing markets to handle invoice logic effortlessly.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "3",
    title: "EcoTrack AI",
    category: "Automations",
    description: "Internal supply chain monitoring tool that uses computer vision to detect delays in logistics routes for manufacturing clients.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800",
  }
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        if (data.length > 0) {
          setProjects(data);
        } else {
          setProjects(staticProjects);
        }
      } catch (e) {
        console.error("Firestore fetch failed, using static data", e);
        setProjects(staticProjects);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <main className="pt-32 pb-24">
      <div className="container-custom">
        <div className="flex flex-col md:row items-center justify-between mb-16 gap-8">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="max-w-2xl px-4 text-center md:text-left">
            <h1 className="text-5xl font-display font-bold mb-6">Built to <span className="text-primary italic">Last.</span></h1>
            <p className="text-xl text-gray-500">Every solution we build is a showcase of our technical depth and commitment to solving high-impact problems.</p>
          </motion.div>

          <div className="flex bg-surface p-1.5 rounded-2xl border border-gray-100 overflow-x-auto max-w-full">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
                  activeCategory === cat 
                    ? 'bg-white text-primary shadow-sm' 
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-3xl overflow-hidden border border-gray-100 card-hover group flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-wider text-primary border border-white/20">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="text-2xl font-display font-bold mb-4">{project.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-1">
                    {project.description}
                  </p>
                  <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
                    {project.caseStudyLink ? (
                      <a 
                        href={project.caseStudyLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-gray-900 font-bold text-sm tracking-tight hover:text-primary transition-colors flex items-center space-x-2"
                      >
                         <span>Case Study</span>
                         <ExternalLink size={14} />
                      </a>
                    ) : (
                      <button className="text-gray-400 font-bold text-sm tracking-tight cursor-default flex items-center space-x-2">
                         <span>Case Study</span>
                         <ExternalLink size={14} />
                      </button>
                    )}
                    <div className="flex -space-x-2">
                       <div className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white" />
                       <div className="w-6 h-6 rounded-full bg-primary/20 border-2 border-white" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
