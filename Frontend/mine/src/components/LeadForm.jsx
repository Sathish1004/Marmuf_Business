import React, { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Send, MapPin, Mail, Phone, User, Landmark, Brush, Computer, BarChart3, CheckCircle } from 'lucide-react';

const LeadForm = ({ businessType }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    location: '',
    budget: '',
    extra_data: {}
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSubmitted(false);
    if (name in formData) {
      setFormData(prev => ({ ...prev, [name]: value }));
    } else {
      setFormData(prev => ({
        ...prev,
        extra_data: { ...prev.extra_data, [name]: value }
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitted(false);
    try {
      const payload = { ...formData, business_type: businessType };
      await axios.post('http://localhost:5000/api/leads', payload);
      setSubmitted(true);
      setFormData({
        name: '',
        phone: '',
        email: '',
        location: '',
        budget: '',
        extra_data: {}
      });
    } catch (err) {
      toast.error('Failed to submit. Please check your data and try again.', {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    } finally {
      setLoading(false);
    }
  };

  const renderExtraFields = () => {
    switch(businessType) {
      case 'construction':
        return (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <input type="text" name="land_size" value={formData.extra_data.land_size || ''} onChange={handleChange} placeholder="Land Size (sq ft)" className="p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" required />
              <select name="building_type" value={formData.extra_data.building_type || ''} onChange={handleChange} className="p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" required>
                <option value="">Building Type</option>
                <option value="House">House</option>
                <option value="Apartment">Apartment</option>
                <option value="Commercial">Commercial</option>
              </select>
              <input type="number" name="floors" value={formData.extra_data.floors || ''} onChange={handleChange} placeholder="No. of Floors" className="p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" required />
              <input type="text" name="timeline" value={formData.extra_data.timeline || ''} onChange={handleChange} placeholder="Expected Timeline" className="p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" required />
            </div>
          </>
        );
      case 'interior':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <input type="text" name="room_type" value={formData.extra_data.room_type || ''} onChange={handleChange} placeholder="Room Type (e.g. Kitchen, BHK)" className="p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" required />
            <input type="text" name="design_style" value={formData.extra_data.design_style || ''} onChange={handleChange} placeholder="Design Style (Modern, Classic)" className="p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" required />
            <input type="text" name="area_size" value={formData.extra_data.area_size || ''} onChange={handleChange} placeholder="Area Size" className="p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" required />
            <input type="text" name="material_pref" value={formData.extra_data.material_pref || ''} onChange={handleChange} placeholder="Material Preference" className="p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" required />
          </div>
        );
      case 'software':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <input type="text" name="project_type" value={formData.extra_data.project_type || ''} onChange={handleChange} placeholder="Project Type (Web, App, CRM)" className="p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" required />
            <input type="text" name="features" value={formData.extra_data.features || ''} onChange={handleChange} placeholder="Features Required" className="p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" required />
            <input type="text" name="tech_stack" value={formData.extra_data.tech_stack || ''} onChange={handleChange} placeholder="Technology Preference" className="p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" required />
            <input type="text" name="deadline" value={formData.extra_data.deadline || ''} onChange={handleChange} placeholder="Deadline" className="p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" required />
          </div>
        );
      case 'marketing':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <select name="service_type" value={formData.extra_data.service_type || ''} onChange={handleChange} className="p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" required>
              <option value="">Service Type</option>
              <option value="SEO">SEO</option>
              <option value="SMM">SMM (Social Media)</option>
              <option value="PPC">PPC (Ads)</option>
              <option value="Content">Content Marketing</option>
            </select>
            <input type="text" name="business_cat" value={formData.extra_data.business_cat || ''} onChange={handleChange} placeholder="Business Category" className="p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" required />
            <input type="text" name="target_audience" value={formData.extra_data.target_audience || ''} onChange={handleChange} placeholder="Target Audience" className="p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" required />
            <input type="text" name="mkt_budget" value={formData.extra_data.mkt_budget || ''} onChange={handleChange} placeholder="Monthly Marketing Budget" className="p-3 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" required />
          </div>
        );
      default:
        return null;
    }
  };

  const getIcon = () => {
    switch(businessType) {
      case 'construction': return <Landmark className="w-12 h-12 text-primary-500 mb-4" />;
      case 'interior': return <Brush className="w-12 h-12 text-primary-500 mb-4" />;
      case 'software': return <Computer className="w-12 h-12 text-primary-500 mb-4" />;
      case 'marketing': return <BarChart3 className="w-12 h-12 text-primary-500 mb-4" />;
      default: return null;
    }
  };

  return (
    <div className="card w-full max-w-2xl mx-auto border-lavender-blue/20">
      <ToastContainer />
      <AnimatePresence>
        {submitted && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-12">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
              onClick={() => setSubmitted(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-[40px] p-12 text-center shadow-2xl border border-emerald-100"
            >
              <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle className="w-12 h-12 text-emerald-500" />
              </div>
              <h2 className="text-3xl font-bold text-slate-800 mb-4">Inquiry Received!</h2>
              <p className="text-slate-500 mb-10 leading-relaxed italic font-medium tracking-tight">
                "Your message has been sent successfully. Our team will contact you shortly to discuss your project requirements."
              </p>
              <button 
                onClick={() => setSubmitted(false)}
                className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-bold transition-all shadow-lg shadow-emerald-500/20 active:scale-95"
              >
                Close & Continue
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex flex-col items-center mb-10">
        {getIcon()}
        <h2 className="text-4xl font-bold text-text-dark capitalize tracking-tight">{businessType} Inquiry</h2>
        <p className="text-text-light mt-3 text-lg font-light">Fill the form and get a callback within 24 hours.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="relative">
          <User className="absolute left-4 top-4 w-5 h-5 text-lavender-blue" />
          <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Full Name *" className="w-full pl-12 p-4 bg-bg-light border border-lavender-blue/10 rounded-2xl focus:ring-2 focus:ring-sky-blue outline-none transition-all" required />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative">
            <Phone className="absolute left-4 top-4 w-5 h-5 text-lavender-blue" />
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone Number *" className="w-full pl-12 p-4 bg-bg-light border border-lavender-blue/10 rounded-2xl focus:ring-2 focus:ring-sky-blue outline-none transition-all" required />
          </div>
          <div className="relative">
            <Mail className="absolute left-4 top-4 w-5 h-5 text-lavender-blue" />
            <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email *" className="w-full pl-12 p-4 bg-bg-light border border-lavender-blue/10 rounded-2xl focus:ring-2 focus:ring-sky-blue outline-none transition-all" required />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative">
            <MapPin className="absolute left-4 top-4 w-5 h-5 text-lavender-blue" />
            <input type="text" name="location" value={formData.location} onChange={handleChange} placeholder="Location *" className="w-full pl-12 p-4 bg-bg-light border border-lavender-blue/10 rounded-2xl focus:ring-2 focus:ring-sky-blue outline-none transition-all" required />
          </div>
          <input type="text" name="budget" value={formData.budget} onChange={handleChange} placeholder="Estimated Budget *" className="w-full p-4 bg-bg-light border border-lavender-blue/10 rounded-2xl focus:ring-2 focus:ring-sky-blue outline-none transition-all" required />
        </div>

        <div className="pt-6 border-t border-lavender-blue/10 mt-6">
          <h3 className="text-[10px] font-bold text-lavender-blue uppercase tracking-[0.3em] mb-6">Expertise-Specific Details (Required *)</h3>
          {renderExtraFields()}
        </div>

        <button 
          disabled={loading}
          type="submit" 
          className={`w-full mt-10 py-5 rounded-2xl bg-[#2B3A67] text-white font-bold text-lg tracking-widest uppercase shadow-xl shadow-gray-200/50 hover:bg-[#3d4f8a] active:scale-95 transition-all flex items-center justify-center gap-3 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {loading ? 'Processing Lead...' : 'Send Inquiry Now'}
        </button>
      </form>
    </div>
  );
};

export default LeadForm;
