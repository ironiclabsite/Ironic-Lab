import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  serverTimestamp,
  setDoc,
  query,
  orderBy
} from 'firebase/firestore';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Edit2, Trash2, X, Save, Image as ImageIcon, Briefcase, Users as UsersIcon, LogIn, LogOut, MessageSquare } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  logo?: string;
  caseStudyLink?: string;
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin?: string;
  twitter?: string;
}

export default function AdminPortal() {
  const { user, isAdmin, loading, loginWithEmail, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'projects' | 'team' | 'messages' | 'gallery'>('projects');
  const [projects, setProjects] = useState<Project[]>([]);
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [gallery, setGallery] = useState<any[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<any>(null);
  const [itemToDelete, setItemToDelete] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [formData, setFormData] = useState<any>({});
  
  // Login state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    if (isAdmin) {
      fetchProjects();
      fetchTeam();
      fetchMessages();
      fetchGallery();
    }
  }, [isAdmin]);

  const fetchGallery = async () => {
    try {
      const q = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setGallery(data);
    } catch (e) {
      handleFirestoreError(e, OperationType.LIST, 'gallery');
    }
  };

  const fetchMessages = async () => {
    try {
      const q = query(collection(db, 'messages'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setMessages(data);
    } catch (e) {
      handleFirestoreError(e, OperationType.LIST, 'messages');
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    try {
      await loginWithEmail(email, password);
    } catch (e: any) {
      setAuthError("Invalid credentials or access denied.");
    }
  };

  const fetchProjects = async () => {
    try {
      const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
      setProjects(data);
    } catch (e) {
      handleFirestoreError(e, OperationType.LIST, 'projects');
    }
  };

  const fetchTeam = async () => {
    try {
      const q = query(collection(db, 'team'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as TeamMember));
      setTeam(data);
    } catch (e) {
      handleFirestoreError(e, OperationType.LIST, 'team');
    }
  };

  const handleOpenModal = (item?: any) => {
    if (item) {
      setEditingItem(item);
      setFormData(item);
    } else {
      setEditingItem(null);
      setFormData({});
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    setFormData({});
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const collectionName = activeTab as string;
    const data = {
      ...formData,
      updatedAt: serverTimestamp(),
      createdAt: editingItem ? editingItem.createdAt : serverTimestamp()
    };

    try {
      if (editingItem) {
        const docRef = doc(db, collectionName, editingItem.id);
        await updateDoc(docRef, data);
      } else {
        await addDoc(collection(db, collectionName), data);
      }
      handleCloseModal();
      if (activeTab === 'projects') fetchProjects();
      else if (activeTab === 'team') fetchTeam();
      else if (activeTab === 'gallery') fetchGallery();
    } catch (e) {
      handleFirestoreError(e, editingItem ? OperationType.UPDATE : OperationType.CREATE, collectionName);
    }
  };

  const handleDelete = (item: any) => {
    setItemToDelete(item);
  };

  const confirmDelete = async () => {
    if (!itemToDelete) return;
    const collectionName = activeTab as string;
    try {
      await deleteDoc(doc(db, collectionName, itemToDelete.id));
      if (activeTab === 'projects') fetchProjects();
      else if (activeTab === 'team') fetchTeam();
      else if (activeTab === 'messages') fetchMessages();
      else if (activeTab === 'gallery') fetchGallery();
      setItemToDelete(null);
    } catch (e) {
      handleFirestoreError(e, OperationType.DELETE, collectionName);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-100 shadow-xl">
          <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <LogIn size={32} />
          </div>
          <h1 className="text-3xl font-display font-bold mb-4 text-center">Internal Access</h1>
          <p className="text-slate-500 mb-8 text-center">This area is reserved for the Ironic Lab elite team.</p>
          
          <form onSubmit={handleAuth} className="space-y-4 mb-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="hello@ironiclab.dev"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" 
              />
            </div>
            {authError && <p className="text-xs text-red-500">{authError}</p>}
            <button 
              type="submit"
              className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-100 shadow-xl text-center">
          <h1 className="text-3xl font-display font-bold mb-4 text-red-600">Access Denied</h1>
          <p className="text-slate-500 mb-8">Your account does not have administrative privileges. Contact the lead architect if you believe this is an error.</p>
          <button onClick={logout} className="text-blue-600 font-bold hover:underline">Sign Out</button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 pt-32 pb-24">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-8 px-4">
          <div className="flex items-start space-x-4">
            <div>
              <h1 className="text-4xl font-display font-bold mb-2">Admin Portal</h1>
              <p className="text-slate-500 text-sm">Manage your private execution assets.</p>
            </div>
            <button 
              onClick={logout}
              className="mt-1 p-2 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-red-600 transition-colors shadow-sm"
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
          <div className="flex bg-white p-1 rounded-2xl border border-slate-200 overflow-x-auto">
            <button 
              onClick={() => setActiveTab('projects')}
              className={`px-6 py-3 rounded-xl text-sm font-bold transition-all flex items-center space-x-2 whitespace-nowrap ${activeTab === 'projects' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'text-slate-500 hover:text-slate-900'}`}
            >
              <Briefcase size={18} />
              <span>Projects</span>
            </button>
            <button 
              onClick={() => setActiveTab('team')}
              className={`px-6 py-3 rounded-xl text-sm font-bold transition-all flex items-center space-x-2 whitespace-nowrap ${activeTab === 'team' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'text-slate-500 hover:text-slate-900'}`}
            >
              <UsersIcon size={18} />
              <span>Team</span>
            </button>
            <button 
              onClick={() => setActiveTab('messages')}
              className={`px-6 py-3 rounded-xl text-sm font-bold transition-all flex items-center space-x-2 whitespace-nowrap ${activeTab === 'messages' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'text-slate-500 hover:text-slate-900'}`}
            >
              <MessageSquare size={18} />
              <span>Messages</span>
            </button>
            <button 
              onClick={() => setActiveTab('gallery')}
              className={`px-6 py-3 rounded-xl text-sm font-bold transition-all flex items-center space-x-2 whitespace-nowrap ${activeTab === 'gallery' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'text-slate-500 hover:text-slate-900'}`}
            >
              <ImageIcon size={18} />
              <span>Gallery</span>
            </button>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-slate-50 flex items-center justify-between">
            <h2 className="text-xl font-bold capitalize">{activeTab} List</h2>
            {activeTab !== 'messages' && (
              <button 
                onClick={() => handleOpenModal()}
                className="bg-blue-600 text-white px-6 py-2.5 rounded-xl text-sm font-bold flex items-center space-x-2 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
              >
                <Plus size={18} />
                <span>Add {activeTab === 'projects' ? 'Project' : activeTab === 'team' ? 'Member' : 'Image'}</span>
              </button>
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase tracking-widest font-bold">
                <tr>
                  {activeTab === 'messages' ? (
                    <>
                      <th className="px-8 py-4">Sender</th>
                      <th className="px-8 py-4">Type</th>
                      <th className="px-8 py-4">Date</th>
                      <th className="px-8 py-4 text-right">Actions</th>
                    </>
                  ) : activeTab === 'gallery' ? (
                    <>
                      <th className="px-8 py-4">Image</th>
                      <th className="px-8 py-4">Type</th>
                      <th className="px-8 py-4 text-right">Actions</th>
                    </>
                  ) : (
                    <>
                      <th className="px-8 py-4">{activeTab === 'projects' ? 'Project' : 'Member'}</th>
                      <th className="px-8 py-4">{activeTab === 'projects' ? 'Category' : 'Role'}</th>
                      <th className="px-8 py-4 text-right">Actions</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {(activeTab === 'projects' ? projects : activeTab === 'team' ? team : activeTab === 'messages' ? messages : gallery).map((item: any) => (
                  <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                    {activeTab === 'messages' ? (
                      <>
                        <td className="px-8 py-6">
                          <div className="text-sm font-bold text-slate-900">{item.name}</div>
                          <div className="text-xs text-slate-400">{item.email}</div>
                        </td>
                        <td className="px-8 py-6">
                          <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-widest rounded-full border border-blue-100">
                            {item.type}
                          </span>
                        </td>
                        <td className="px-8 py-6">
                          <div className="text-xs text-slate-500">
                            {item.createdAt?.toDate ? item.createdAt.toDate().toLocaleDateString() : 'Just now'}
                          </div>
                        </td>
                      </>
                    ) : activeTab === 'gallery' ? (
                      <>
                        <td className="px-8 py-6">
                          <div className="flex items-center space-x-4">
                            <img 
                              src={item.image} 
                              alt="" 
                              className={`w-12 h-12 rounded-xl object-cover bg-slate-100 border border-slate-200 ${item.aspectRatio === '16:9' ? 'aspect-video w-16' : ''}`} 
                            />
                            <div className="text-sm font-bold text-slate-900">{item.title}</div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-widest rounded-full border border-blue-100">
                            {item.aspectRatio}
                          </span>
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="px-8 py-6">
                          <div className="flex items-center space-x-4">
                            <img 
                              src={item.image} 
                              alt="" 
                              className="w-12 h-12 rounded-xl object-cover bg-slate-100 border border-slate-200" 
                            />
                            <div className="text-sm font-bold text-slate-900">{item.title || item.name}</div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-widest rounded-full border border-blue-100">
                            {item.category || item.role}
                          </span>
                        </td>
                      </>
                    )}
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        {activeTab === 'messages' ? (
                          <button 
                            onClick={() => {
                              setSelectedMessage(item);
                            }}
                            className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-all"
                            title="View Message"
                          >
                            <MessageSquare size={16} />
                          </button>
                        ) : (
                          <button 
                            onClick={() => handleOpenModal(item)}
                            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                          >
                            <Edit2 size={16} />
                          </button>
                        )}
                        <button 
                          onClick={() => handleDelete(item)}
                          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {itemToDelete && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setItemToDelete(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl p-8 text-center"
            >
              <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Trash2 size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Confirm Removal</h3>
              <p className="text-slate-500 text-sm mb-8">
                Are you sure you want to delete <span className="font-bold text-slate-900">"{itemToDelete.title || itemToDelete.name}"</span>? This action is permanent and cannot be reversed.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setItemToDelete(null)}
                  className="py-3 px-6 text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors"
                >
                  Keep Item
                </button>
                <button 
                  onClick={confirmDelete}
                  className="py-3 px-6 bg-red-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-red-200 hover:bg-red-700 transition-colors"
                >
                  Delete Now
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {selectedMessage && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMessage(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-xl font-bold">Customer Message</h3>
                <button onClick={() => setSelectedMessage(null)} className="p-2 hover:bg-slate-50 rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Sender</label>
                    <p className="text-sm font-bold text-slate-900">{selectedMessage.name}</p>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Email</label>
                    <p className="text-sm font-medium text-blue-600">{selectedMessage.email}</p>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Project Type</label>
                    <p className="text-sm font-medium text-slate-700">{selectedMessage.type}</p>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Date</label>
                    <p className="text-sm font-medium text-slate-500">
                      {selectedMessage.createdAt?.toDate ? selectedMessage.createdAt.toDate().toLocaleString() : 'N/A'}
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Message Content</label>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-sm text-slate-600 leading-relaxed max-h-60 overflow-y-auto">
                    {selectedMessage.message}
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedMessage(null)}
                  className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors"
                >
                  Close Message
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-xl font-bold capitalize">
                  {editingItem ? 'Edit' : 'Add'} {activeTab === 'projects' ? 'Project' : activeTab === 'team' ? 'Member' : 'Gallery Item'}
                </h3>
                <button onClick={handleCloseModal} className="p-2 hover:bg-slate-50 rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
                {activeTab === 'projects' ? (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Title</label>
                        <input name="title" value={formData.title || ''} onChange={handleInputChange} required className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Category</label>
                        <select name="category" value={formData.category || ''} onChange={handleInputChange} required className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20">
                          <option value="">Select Category</option>
                          <option value="AI Solutions">AI Solutions</option>
                          <option value="Web Platforms">Web Platforms</option>
                          <option value="Automations">Automations</option>
                          <option value="Technology Solution">Technology Solution</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Description</label>
                      <textarea name="description" value={formData.description || ''} onChange={handleInputChange} required rows={3} className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Image URL</label>
                        <input name="image" value={formData.image || ''} onChange={handleInputChange} required className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Logo URL (Optional)</label>
                        <input name="logo" value={formData.logo || ''} onChange={handleInputChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Case Study Link (Optional)</label>
                      <input name="caseStudyLink" value={formData.caseStudyLink || ''} onChange={handleInputChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" />
                    </div>
                  </>
                ) : activeTab === 'gallery' ? (
                  <>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Title</label>
                      <input name="title" value={formData.title || ''} onChange={handleInputChange} required className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Image URL</label>
                        <input name="image" value={formData.image || ''} onChange={handleInputChange} required className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Aspect Ratio</label>
                        <select name="aspectRatio" value={formData.aspectRatio || ''} onChange={handleInputChange} required className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20">
                          <option value="">Select Ratio</option>
                          <option value="16:9">16:9 (Featured)</option>
                          <option value="1:1">1:1 (Square)</option>
                        </select>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Full Name</label>
                        <input name="name" value={formData.name || ''} onChange={handleInputChange} required className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Role</label>
                        <input name="role" value={formData.role || ''} onChange={handleInputChange} required className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Bio</label>
                      <textarea name="bio" value={formData.bio || ''} onChange={handleInputChange} required rows={3} className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Profile Image URL</label>
                      <input name="image" value={formData.image || ''} onChange={handleInputChange} required className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-400">LinkedIn URL (Optional)</label>
                        <input name="linkedin" value={formData.linkedin || ''} onChange={handleInputChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Twitter URL (Optional)</label>
                        <input name="twitter" value={formData.twitter || ''} onChange={handleInputChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20" />
                      </div>
                    </div>
                  </>
                )}

                <div className="pt-4 flex items-center justify-end space-x-4">
                  <button type="button" onClick={handleCloseModal} className="px-6 py-3 text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors">
                    Cancel
                  </button>
                  <button type="submit" className="px-8 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-colors flex items-center space-x-2">
                    <Save size={18} />
                    <span>{editingItem ? 'Update' : 'Create'}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
