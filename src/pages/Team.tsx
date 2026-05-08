import { motion } from 'motion/react';
import { Linkedin, Twitter, ShieldCheck } from 'lucide-react';
import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';

const staticTeam = [
  {
    name: "Iyonzima Christian",
    role: "Founder & Lead Architect",
    bio: "Visionary lead focused on the intersection of AI integration and socio-economic impact in developing markets.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
  },
  {
    name: "Sarah Kimani",
    role: "AI Builder & ML Engineer",
    bio: "Specialist in RAG architectures and fine-tuning LLMs for specialized niche industry applications.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400",
  }
];

export default function Team() {
  const [team, setTeam] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const q = query(collection(db, 'team'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        if (data.length > 0) {
          setTeam(data);
        } else {
          setTeam(staticTeam);
        }
      } catch (e) {
        console.error("Firestore fetch failed, using static data", e);
        setTeam(staticTeam);
      } finally {
        setLoading(false);
      }
    };
    fetchTeam();
  }, []);
  return (
    <main className="pt-32 pb-24">
      <div className="container-custom">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20 px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 text-primary text-[10px] font-bold uppercase tracking-widest mb-6 border border-primary/10">
              <ShieldCheck size={14} />
              <span>Selective Access Team</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-8">The Elite <span className="text-primary italic">Execution</span> Unit.</h1>
            <p className="text-xl text-gray-500 leading-relaxed">
              We are a private squad of builders. Our team is small, selective, and focused on delivering results that broad agencies can't match.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-24">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 bg-white border border-gray-100 rounded-[40px] card-hover text-center"
            >
              <div className="relative mb-8 mx-auto w-40 h-40">
                <div className="absolute inset-0 bg-primary rounded-[32px] rotate-6 group-hover:rotate-12 transition-transform duration-500" />
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="relative w-40 h-40 object-cover rounded-[32px] border-4 border-white shadow-xl group-hover:-rotate-3 transition-transform duration-500" 
                />
              </div>
              <h3 className="text-2xl font-display font-bold mb-2">{member.name}</h3>
              <div className="text-primary text-sm font-bold uppercase tracking-widest mb-4">{member.role}</div>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 px-4">
                {member.bio}
              </p>
              <div className="flex justify-center space-x-4">
                <a href="#" className="w-10 h-10 bg-surface rounded-full flex items-center justify-center text-gray-400 hover:bg-primary/10 hover:text-primary transition-colors">
                  <Linkedin size={18} />
                </a>
                <a href="#" className="w-10 h-10 bg-surface rounded-full flex items-center justify-center text-gray-400 hover:bg-primary/10 hover:text-primary transition-colors">
                  <Twitter size={18} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Talent CTA */}
        <div className="p-12 lg:p-20 bg-primary-dark rounded-[40px] text-center text-white relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full blur-[100px] opacity-20 -mr-32 -mt-32" />
           <div className="relative z-10 max-w-2xl mx-auto font-display">
             <h2 className="text-3xl font-bold mb-6">Are you an elite builder?</h2>
             <p className="text-primary-100 opacity-70 mb-10 leading-relaxed text-lg">
               We are always looking for private contractors who live and breathe execution. If you build with AI at an elite level, we'd like to hear from you.
             </p>
             <button className="px-10 py-4 bg-white text-primary-dark rounded-xl font-bold hover:bg-primary-50 transition-colors shadow-lg">
               Apply for Invitation
             </button>
           </div>
        </div>
      </div>
    </main>
  );
}
