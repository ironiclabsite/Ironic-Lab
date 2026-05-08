import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare, Linkedin, Twitter, Instagram, CheckCircle } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useSearchParams } from 'react-router-dom';
import { db } from '../lib/firebase';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    name: '',
    email: searchParams.get('email') || '',
    type: 'AI Application Development',
    message: ''
  });

  useEffect(() => {
    const emailFromParam = searchParams.get('email');
    if (emailFromParam) {
      setFormData(prev => ({ ...prev, email: emailFromParam }));
    }
  }, [searchParams]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'messages'), {
        ...formData,
        createdAt: serverTimestamp()
      });
      setIsSuccess(true);
      setFormData({ name: '', email: '', type: 'AI Application Development', message: '' });
    } catch (error) {
      console.error('Error submitting message:', error);
      alert('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <main className="pt-32 pb-24">
      <div className="container-custom">
        <div className="max-w-3xl mb-16 px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-8">Let's Discuss <span className="text-primary italic">Execution.</span></h1>
            <p className="text-xl text-gray-500">Ready to start a project or request access to our internal tools? Fill out the form below and our team will get back to you within 24 hours.</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-8 lg:p-12 rounded-[40px] border border-gray-100 shadow-xl shadow-primary/5"
          >
            {isSuccess ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={40} />
                </div>
                <h2 className="text-2xl font-bold mb-4">Message Sent!</h2>
                <p className="text-gray-500 mb-8">Thank you for reaching out. Our team will review your message and get back to you shortly.</p>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="px-8 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-all"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide px-1">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full px-5 py-4 bg-surface border border-gray-100 rounded-xl focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all text-sm font-medium" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide px-1">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full px-5 py-4 bg-surface border border-gray-100 rounded-xl focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all text-sm font-medium" 
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide px-1">Project Type</label>
                  <select 
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full px-5 py-4 bg-surface border border-gray-100 rounded-xl focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all text-sm font-medium appearance-none"
                  >
                    <option>AI Application Development</option>
                    <option>Automation Workflow</option>
                    <option>Custom Software</option>
                    <option>Private Training</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide px-1">Message</label>
                  <textarea 
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={6} 
                    placeholder="Tell us about the problem you want to solve..."
                    className="w-full px-5 py-4 bg-surface border border-gray-100 rounded-xl focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all text-sm font-medium resize-none"
                  />
                </div>
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-5 bg-primary text-white rounded-xl font-bold flex items-center justify-center space-x-3 hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-12 lg:pt-12"
          >
            <div>
              <h3 className="text-2xl font-display font-bold mb-8 flex items-center space-x-3">
                <MessageSquare className="text-primary" />
                <span>Contact Details</span>
              </h3>
              <div className="space-y-6">
                 <div className="flex items-center space-x-6 p-6 bg-surface rounded-3xl border border-gray-100 group hover:border-primary/20 transition-all">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm">
                      <Mail size={22} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Email Us</div>
                      <div className="text-gray-900 font-bold">hello@ironiclab.site</div>
                    </div>
                 </div>
                 <div className="flex items-center space-x-6 p-6 bg-surface rounded-3xl border border-gray-100 group hover:border-primary/20 transition-all">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm">
                      <Phone size={22} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Call Us</div>
                      <div className="text-gray-900 font-bold">+250 781822350</div>
                    </div>
                 </div>
                 <div className="flex items-center space-x-6 p-6 bg-surface rounded-3xl border border-gray-100 group hover:border-primary/20 transition-all">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm">
                      <MapPin size={22} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">HQ Location</div>
                      <div className="text-gray-900 font-bold">Kigali, Rwanda</div>
                    </div>
                 </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-display font-bold mb-8">Follow Our Work</h3>
              <div className="flex space-x-4">
                 <a href="#" className="w-12 h-12 border border-gray-100 rounded-2xl flex items-center justify-center text-gray-600 hover:bg-primary-dark hover:text-white hover:border-primary-dark transition-all"><Linkedin size={20} /></a>
                 <a href="#" className="w-12 h-12 border border-gray-100 rounded-2xl flex items-center justify-center text-gray-600 hover:bg-primary-dark hover:text-white hover:border-primary-dark transition-all"><Twitter size={20} /></a>
                 <a href="#" className="w-12 h-12 border border-gray-100 rounded-2xl flex items-center justify-center text-gray-600 hover:bg-primary-dark hover:text-white hover:border-primary-dark transition-all"><Instagram size={20} /></a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
