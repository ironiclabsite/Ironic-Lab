import { motion } from 'motion/react';
import { ArrowRight, ExternalLink, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { db } from '../../lib/firebase';

const staticProjects = [
  {
    title: "ScanDish",
    category: "AI & QR System",
    description: "A smart QR-based contactless menu and ordering system for modern restaurants.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800",
    link: "/projects"
  },
  {
    title: "GETPaid",
    category: "Payment Logic",
    description: "Simplified payment request platform designed for African freelancers and agencies.",
    image: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&q=80&w=800",
    link: "/projects"
  }
];

export default function FeaturedProjects() {
  const [projects, setProjects] = useState<any[]>([]);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'), limit(4));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({ 
          id: doc.id, 
          ...doc.data()
        }));
        if (data.length > 0) {
          setProjects(data);
        } else {
          setProjects(staticProjects.map(p => ({ ...p, caseStudyLink: p.link })));
        }
      } catch (e) {
        setProjects(staticProjects.map(p => ({ ...p, caseStudyLink: p.link })));
      }
    };
    fetchProjects();
  }, []);
  return (
    <section className="py-6" id="featured-projects">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Projects Block */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-[2rem] p-8 lg:p-12 text-white relative overflow-hidden"
          >
            <h2 className="text-2xl font-display font-bold mb-8">Featured Solutions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((project, index) => (
                <div key={project.id || project.title} className="flex items-center space-x-6 p-5 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors group">
                  <div className="w-16 h-16 bg-blue-500/10 rounded-xl overflow-hidden shrink-0">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-bold mb-1">{project.title}</div>
                    <div className="text-[10px] text-white/40 uppercase tracking-widest">{project.category}</div>
                  </div>
                  {project.caseStudyLink && (
                    <a href={project.caseStudyLink} target="_blank" rel="noopener noreferrer" className="text-white/20 group-hover:text-blue-500 transition-colors">
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Contact / Mini CTA Block */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-4 bg-blue-50 border border-blue-100 rounded-[2rem] p-8 flex flex-col items-center text-center"
          >
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-200">
              <Phone size={20} />
            </div>
            <h3 className="text-xl font-display font-bold text-blue-900 mb-2">Ready to execute?</h3>
            <p className="text-xs text-blue-700/70 mb-8 max-w-[200px]">
              Talk to a team that builds solutions, not just ideas.
            </p>
            <div className="w-full space-y-4">
              <input 
                type="email" 
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-white rounded-xl text-xs border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400/20"
              />
              <Link 
                to={`/contact${email ? `?email=${encodeURIComponent(email)}` : ''}`}
                className="w-full block py-3 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
