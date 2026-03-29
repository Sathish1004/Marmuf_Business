import React, { useState, useEffect } from 'react';
import axios from 'axios';
import * as XLSX from 'xlsx';
import { toast } from 'react-toastify';
import { 
  Users, Landmark, Brush, Computer, BarChart3, Search, Filter, 
  Download, Upload, Eye, Trash2, CheckCircle2, XCircle, Clock, MoreHorizontal,
  ChevronRight, ChevronDown, ArrowUpDown, LogOut, LayoutDashboard, Settings, HelpCircle,
  Bell, MessageSquare, FileUp, Database
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Dashboard = () => {
  const [leads, setLeads] = useState([]);
  const [filteredLeads, setFilteredLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedLead, setSelectedLead] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newLead, setNewLead] = useState({
    name: '',
    phone: '',
    email: '',
    location: '',
    budget: '',
    business_type: 'software',
    status: 'New'
  });
  const [importPreview, setImportPreview] = useState([]);
  const [isImporting, setIsImporting] = useState(false);
  const [exportFilters, setExportFilters] = useState({
    datePreset: 'all',
    startDate: '',
    endDate: '',
    businessTypes: ['construction', 'interior', 'software', 'marketing'],
    statuses: ['New', 'Contacted', 'Converted', 'Rejected']
  });
  const navigate = useNavigate();

  // Generate dynamic notifications from real leads
  const notifications = leads
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 5)
    .map(lead => ({
      id: lead.id,
      user: lead.name,
      msg: `New ${lead.business_type} inquiry from ${lead.location}.`,
      time: new Date(lead.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      date: new Date(lead.created_at).toLocaleDateString([], { month: 'short', day: 'numeric' }),
      unread: lead.status === 'New',
      type: lead.business_type
    }));

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (!token) {
      navigate('/');
      return;
    }
    fetchLeads();
    const interval = setInterval(fetchLeads, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchLeads = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/leads');
      setLeads(data);
    } catch (err) {
      toast.error('Failed to fetch leads');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let result = leads.filter(l => 
      (l.name.toLowerCase().includes(search.toLowerCase()) || l.phone.includes(search)) &&
      (typeFilter === '' || l.business_type === typeFilter) &&
      (statusFilter === '' || l.status === statusFilter)
    );
    setFilteredLeads(result);
  }, [search, typeFilter, statusFilter, leads]);

  const updateStatus = async (id, status) => {
    // Optimistic Update: Change the status in the local state immediately for instant feedback
    const originalLeads = [...leads];
    setLeads(prevLeads => prevLeads.map(lead => lead.id === id ? { ...lead, status } : lead));
    
    // Also update the selectedLead if it's currently open
    if (selectedLead && selectedLead.id === id) {
      setSelectedLead(prev => ({ ...prev, status }));
    }

    try {
      await axios.put(`http://localhost:5000/api/leads/${id}`, { status });
      toast.success(`Marked as ${status}`, { 
        position: 'bottom-right', 
        autoClose: 1500,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: false,
        theme: 'colored'
      });
    } catch (err) {
      // Revert if API fails
      setLeads(originalLeads);
      toast.error('Update failed.', { hideProgressBar: true });
    }
  };

  const deleteLead = async (id) => {
    if (window.confirm('Permanent delete this lead?')) {
      try {
        await axios.delete(`http://localhost:5000/api/leads/${id}`);
        toast.success('Deleted', { hideProgressBar: true, autoClose: 1500 });
        fetchLeads();
      } catch (err) {
        toast.error('Deletion failed', { hideProgressBar: true });
      }
    }
  };

  const handleExport = () => {
    let data = [...leads];
    
    // 1. Date Filter
    const now = new Date();
    if (exportFilters.datePreset === 'today') {
      data = data.filter(l => new Date(l.created_at).toDateString() === now.toDateString());
    } else if (exportFilters.datePreset === '7days') {
      const sevenDaysAgo = new Date(now.setDate(now.getDate() - 7));
      data = data.filter(l => new Date(l.created_at) >= sevenDaysAgo);
    } else if (exportFilters.datePreset === '30days') {
      const thirtyDaysAgo = new Date(now.setDate(now.getDate() - 30));
      data = data.filter(l => new Date(l.created_at) >= thirtyDaysAgo);
    } else if (exportFilters.datePreset === 'custom' && exportFilters.startDate && exportFilters.endDate) {
      data = data.filter(l => {
        const d = new Date(l.created_at);
        return d >= new Date(exportFilters.startDate) && d <= new Date(exportFilters.endDate);
      });
    }

    // 2. Business Type Filter
    data = data.filter(l => exportFilters.businessTypes.includes(l.business_type));

    // 3. Status Filter
    data = data.filter(l => exportFilters.statuses.includes(l.status));

    if (data.length === 0) {
      toast.warning('No data found for selected filters');
      return;
    }

    // Create Excel
    const worksheetData = data.map(l => ({
      'Customer Name': l.name,
      'Phone': l.phone,
      'Email': l.email,
      'Location': l.location,
      'Business Stream': l.business_type.charAt(0).toUpperCase() + l.business_type.slice(1),
      'Health Status': l.status,
      'Estimated Budget': l.budget,
      'Received On': new Date(l.created_at).toLocaleDateString()
    }));

    const ws = XLSX.utils.json_to_sheet(worksheetData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Leads Data");
    XLSX.writeFile(wb, `Marmuf_Intelligence_Leads_${new Date().toISOString().split('T')[0]}.xlsx`);
    
    setShowExportModal(false);
    toast.success('Strategy Report Generated');
  };

  const handleImportFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const json = XLSX.utils.sheet_to_json(worksheet);
        
        // Map common column names
        const mappedData = json.map(row => ({
          name: row['Customer Name'] || row.name || row.Name || '',
          phone: String(row['Phone'] || row.phone || row.Phone || ''),
          email: row['Email'] || row.email || row.Email || '',
          location: row['Location'] || row.location || row.Location || '',
          budget: row['Estimated Budget'] || row.budget || row.Budget || '',
          business_type: (row['Business Stream'] || row.business_type || row.business || 'software').toLowerCase(),
          status: row['Health Status'] || row.status || 'New',
          extra_data: row.extra_data ? (typeof row.extra_data === 'string' ? JSON.parse(row.extra_data) : row.extra_data) : {}
        }));

        setImportPreview(mappedData);
        setShowImportModal(true);
      } catch (err) {
        toast.error('Invalid Excel format');
        console.error(err);
      }
    };
    reader.readAsArrayBuffer(file);
    e.target.value = ''; // Reset input
  };

  const finalizeImport = async () => {
    if (importPreview.length === 0) return;
    setIsImporting(true);
    try {
      await axios.post('http://localhost:5000/api/leads/import', importPreview);
      toast.success(`${importPreview.length} Strategic Assets Imported`);
      fetchLeads();
      setShowImportModal(false);
      setImportPreview([]);
    } catch (err) {
      toast.error('Strategic Import Failed');
    } finally {
      setIsImporting(false);
    }
  };

  const handleAddLead = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await axios.post('http://localhost:5000/api/leads', newLead);
      toast.success('Strategy Asset Logged Successfully');
      fetchLeads();
      setShowAddModal(false);
      setNewLead({
        name: '',
        phone: '',
        email: '',
        location: '',
        budget: '',
        business_type: 'software',
        status: 'New'
      });
    } catch (err) {
      toast.error('Strategic Failure: Data not logged');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      New: 'bg-[#F28C63]/10 text-[#F28C63] border-[#F28C63]/20',
      Contacted: 'bg-[#F1C27D]/10 text-[#F1C27D] border-[#F1C27D]/20',
      Converted: 'bg-green-50 text-green-600 border-green-100',
      Rejected: 'bg-[#C44C65]/10 text-[#C44C65] border-[#C44C65]/20'
    };
    return (
      <span className={`px-3 py-1 text-[10px] font-bold rounded-full uppercase tracking-wider border ${styles[status]}`}>
        {status}
      </span>
    );
  };

  const businessIcons = {
    construction: <Landmark className="w-5 h-5" />,
    interior: <Brush className="w-5 h-5" />,
    software: <Computer className="w-5 h-5" />,
    marketing: <BarChart3 className="w-5 h-5" />
  };

  const stats = [
    { title: 'Total Leads', count: leads.length, color: 'text-[#C44C65]', bg: 'bg-[#C44C65]/5', filter: '' },
    { title: 'Converted', count: leads.filter(l => l.status === 'Converted').length, color: 'text-[#F28C63]', bg: 'bg-[#F28C63]/5', filter: 'Converted' },
    { title: 'Pending', count: leads.filter(l => l.status === 'New').length, color: 'text-[#F1C27D]', bg: 'bg-[#F1C27D]/5', filter: 'New' },
  ];

  return (
    <div className="flex min-h-screen bg-[#FDF8F5] font-serif relative">
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/10 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Modern Sidebar */}
      <aside className={`fixed lg:sticky top-0 h-screen w-80 bg-[#E6C7B2]/10 border-r border-[#E6C7B2]/20 flex flex-col p-8 overflow-y-auto z-50 transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="flex items-center justify-between mb-16">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-white rounded-xl shadow-md flex items-center justify-center border border-[#E6C7B2]/30 overflow-hidden">
               <img src="/image.png" alt="M" className="w-full h-full scale-[2.2] object-center" />
            </div>
            <span className="text-xl font-bold text-[#C44C65]">MARMUF</span>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 text-[#C44C65]">
            <XCircle className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 space-y-1">
          <Link to="/dashboard" className="flex items-center gap-4 px-5 py-3.5 bg-[#F28C63]/10 text-[#F28C63] rounded-xl font-bold transition-all">
            <LayoutDashboard className="w-5 h-5" /> Dashboard
          </Link>
          <div className="h-px bg-[#E6C7B2]/20 my-6" />
          <p className="px-5 text-[9px] font-bold text-[#E6C7B2] uppercase tracking-[0.2em] mb-4">Service Segments</p>
          {['Construction', 'Interior', 'Software', 'Marketing'].map(src => (
            <button key={src} onClick={() => { setTypeFilter(src.toLowerCase()); setStatusFilter(''); }} className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-xl font-medium transition-all ${typeFilter === src.toLowerCase() ? 'bg-white shadow-sm text-[#F28C63]' : 'text-gray-500 hover:bg-[#E6C7B2]/5'}`}>
              {businessIcons[src.toLowerCase()]} {src}
            </button>
          ))}
        </nav>

        <button onClick={() => { localStorage.removeItem('admin_token'); navigate('/'); }} className="flex items-center gap-4 px-5 py-4 text-[#C44C65] font-bold rounded-xl hover:bg-[#C44C65]/5 transition-all mt-auto pt-8 border-t border-[#E6C7B2]/20">
          <LogOut className="w-5 h-5" /> Logout
        </button>
      </aside>

      {/* Main Container */}
      <main className="flex-1 p-4 sm:p-6 lg:p-12 relative overflow-x-hidden">
        {/* Mobile Header Toggle */}
        <div className="lg:hidden flex justify-between items-center mb-10 bg-white/50 p-4 rounded-2xl border border-[#E6C7B2]/20 backdrop-blur-sm">
           <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-white rounded-lg shadow-sm flex items-center justify-center border border-[#E6C7B2]/30 overflow-hidden">
                <img src="/image.png" alt="M" className="w-full h-full scale-[2.2] object-center" />
             </div>
             <span className="text-lg font-bold text-[#C44C65]">MARMUF</span>
           </div>
           <button onClick={() => setIsSidebarOpen(true)} className="p-3 bg-white rounded-xl shadow-sm border border-[#E6C7B2]/20 text-[#F28C63]">
              <LayoutDashboard className="w-6 h-6" />
           </button>
        </div>

        {/* Header with Notification Bell */}
        <header className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6 mb-12">
          <div className="w-full xl:w-auto">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#202020] tracking-tight leading-tight">Intelligence Dashboard</h1>
            <p className="text-gray-400 mt-2 font-light text-sm sm:text-base">Strategic oversight of global operations.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full xl:w-auto">
            <div className="relative w-full sm:w-auto flex justify-end">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="w-full sm:w-auto p-4 bg-white rounded-[20px] shadow-sm border border-[#E6C7B2]/20 text-[#F28C63] hover:shadow-md transition-all relative flex justify-center items-center gap-3 md:gap-0"
              >
                <Bell className="w-6 h-6" />
                <span className="sm:hidden font-bold text-sm">Strategic Alerts</span>
                <span className="absolute top-3 right-3 sm:right-3 w-2.5 h-2.5 bg-[#C44C65] rounded-full border-2 border-white" />
              </button>

              <AnimatePresence>
                {showNotifications && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 15, scale: 0.95 }}
                    className="absolute right-0 mt-4 w-[calc(100vw-2rem)] sm:w-96 bg-white rounded-[24px] shadow-2xl border border-[#E6C7B2]/30 z-[100] overflow-hidden"
                  >
                    <div className="p-6 bg-[#FDF8F5] border-b border-[#E6C7B2]/20 flex justify-between items-center">
                      <h3 className="text-lg font-bold text-[#C44C65]">Strategic Notifications</h3>
                      <button onClick={() => setShowNotifications(false)} className="p-1 hover:bg-white rounded-full transition-colors text-[#E6C7B2] hover:text-[#C44C65]">
                        <XCircle className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="max-h-[40vh] sm:max-h-[400px] overflow-y-auto">
                      {notifications.map(n => (
                        <div 
                          key={n.id} 
                          onClick={() => {
                            const targetLead = leads.find(l => l.id === n.id);
                            if (targetLead) setSelectedLead(targetLead);
                            setShowNotifications(false);
                          }}
                          className={`p-5 border-b border-[#E6C7B2]/10 hover:bg-[#FDF8F5]/50 transition-colors cursor-pointer flex gap-4 ${n.unread ? 'bg-[#F28C63]/5' : ''}`}
                        >
                          <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex-shrink-0 flex items-center justify-center ${n.unread ? 'bg-[#F28C63] text-white' : 'bg-[#E6C7B2]/20 text-[#C44C65]'}`}>
                            {n.unread ? <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" /> : <Users className="w-4 h-4 sm:w-5 sm:h-5" />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-start mb-1">
                              <p className="font-bold text-[#333] text-sm truncate">{n.user}</p>
                              <p className="text-[10px] text-gray-400 font-medium">{n.time}</p>
                            </div>
                            <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{n.msg}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-4 text-center bg-gray-50">
                      <button className="text-[11px] font-bold text-[#F28C63] uppercase tracking-widest hover:underline">Clear All</button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button 
              onClick={() => setShowAddModal(true)} 
              className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-white border border-[#E6C7B2]/30 text-[#C44C65] rounded-[20px] font-bold shadow-sm hover:shadow-md hover:border-[#C44C65]/30 transform hover:-translate-y-0.5 transition-all text-sm cursor-pointer"
            >
              <Users className="w-5 h-5 text-[#F28C63]" /> Add Intelligence
            </button>

            <button onClick={() => setShowExportModal(true)} className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[#F28C63] to-[#C44C65] text-white rounded-[20px] font-bold shadow-lg shadow-[#C44C65]/20 hover:shadow-[#C44C65]/30 transform hover:-translate-y-0.5 transition-all text-sm">
              <Download className="w-5 h-5" /> Export Insights
            </button>
          </div>
        </header>

        {/* Stats Grid - Clickable Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {stats.map((s, idx) => (
            <motion.div 
              key={idx} 
              whileHover={{ y: -5, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setStatusFilter(s.filter)}
              className={`p-8 rounded-[20px] transition-all cursor-pointer relative overflow-hidden group shadow-sm border ${statusFilter === s.filter ? 'bg-white border-[#F28C63] ring-2 ring-[#F28C63]/10 shadow-lg' : 'bg-white border-[#E6C7B2]/10 hover:border-[#E6C7B2]/30 hover:shadow-md'}`}
            >
              <div className={`${s.bg} w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}>
                 <Users className={`w-6 h-6 ${s.color}`} />
              </div>
              <p className="text-[10px] font-bold text-[#E6C7B2] uppercase tracking-[0.2em]">{s.title}</p>
              <h3 className={`text-3xl font-bold mt-2 text-[#202020]`}>{s.count}</h3>
              {statusFilter === s.filter && (
                <div className="absolute top-4 right-4 w-2 h-2 bg-[#F28C63] rounded-full" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Search & Filter Section */}
        <div className="bg-white rounded-[24px] shadow-sm border border-[#E6C7B2]/10 overflow-hidden">
          <div className="p-8 border-b border-[#E6C7B2]/10 flex flex-wrap gap-6 items-center">
             <div className="relative flex-1 min-w-[300px]">
                <Search className="absolute left-5 top-4 w-5 h-5 text-[#E6C7B2]" />
                <input 
                  type="text" 
                  value={search} 
                  onChange={(e) => setSearch(e.target.value)} 
                  placeholder="Analyze by customer name or phone..." 
                  className="w-full pl-14 pr-6 py-4 bg-[#FDF8F5]/50 border border-[#E6C7B2]/20 rounded-xl outline-none focus:ring-2 focus:ring-[#F28C63]/10 transition-all font-light text-sm"
                />
             </div>
              <div className="flex flex-wrap gap-4">
                {/* Business Type Filter */}
                <div className="relative group">
                  <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                    <Users className="w-4 h-4 text-[#E6C7B2]/60" />
                  </div>
                  <select 
                    value={typeFilter} 
                    onChange={(e) => setTypeFilter(e.target.value)} 
                    className="pl-12 pr-10 py-4 bg-white border border-[#E6C7B2]/20 rounded-xl outline-none font-bold text-[10px] uppercase tracking-wider text-gray-500 appearance-none cursor-pointer hover:border-[#F28C63]/50 hover:bg-[#FDF8F5]/30 transition-all shadow-sm"
                  >
                    <option value="">All Categories</option>
                    <option value="construction">Construction</option>
                    <option value="interior">Interior</option>
                    <option value="software">Software</option>
                    <option value="marketing">Marketing</option>
                  </select>
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                    <ChevronDown className="w-3 h-3 text-[#E6C7B2]" />
                  </div>
                </div>

                {/* Status Filter */}
                <div className="relative group">
                  <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                    <Filter className="w-4 h-4 text-[#E6C7B2]/60" />
                  </div>
                  <select 
                    value={statusFilter} 
                    onChange={(e) => setStatusFilter(e.target.value)} 
                    className="pl-12 pr-10 py-4 bg-white border border-[#E6C7B2]/20 rounded-xl outline-none font-bold text-[10px] uppercase tracking-wider text-gray-500 appearance-none cursor-pointer hover:border-[#F28C63]/50 hover:bg-[#FDF8F5]/30 transition-all shadow-sm"
                  >
                    <option value="">All Statuses</option>
                    <option value="New">New Opportunities</option>
                    <option value="Contacted">Active Outreach</option>
                    <option value="Converted">Closed Wins</option>
                  </select>
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                    <ChevronDown className="w-3 h-3 text-[#E6C7B2]" />
                  </div>
                </div>
              </div>
            </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#FDF8F5]/50 text-[#E6C7B2] text-[9px] font-bold uppercase tracking-[0.3em] border-b border-[#E6C7B2]/10">
                  <th className="px-8 py-6">Customer Profile</th>
                  <th className="px-8 py-6">Strategic Stream</th>
                  <th className="px-8 py-6">Health Status</th>
                  <th className="px-8 py-6">Logged On</th>
                  <th className="px-8 py-6 text-right">Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6C7B2]/5">
                {filteredLeads.map((l) => (
                  <tr key={l.id} className="hover:bg-[#FDF8F5] transition-all group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E6C7B2] to-[#E8B7B8] flex items-center justify-center text-white font-bold text-sm">
                          {l.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-[#333] text-base">{l.name}</p>
                          <p className="text-xs text-gray-400 font-light italic">{l.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-3 text-gray-500">
                        <div className="p-2 bg-[#E6C7B2]/10 rounded-lg text-[#C44C65]">
                          {businessIcons[l.business_type]}
                        </div>
                        <span className="text-sm font-medium capitalize tracking-tight">{l.business_type}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">{getStatusBadge(l.status)}</td>
                    <td className="px-8 py-6 text-gray-400 font-light text-xs tabular-nums">{new Date(l.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end gap-2 transition-opacity">
                        <button onClick={() => setSelectedLead(l)} className="p-2.5 hover:bg-[#F28C63]/10 text-[#F28C63] rounded-lg transition-all hover:scale-110"><Eye className="w-4 h-4" /></button>
                        <button onClick={() => deleteLead(l.id)} className="p-2.5 hover:bg-[#C44C65]/10 text-[#C44C65] rounded-lg transition-all hover:scale-110"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Details Modal */}
      <AnimatePresence>
        {selectedLead && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-[#202020]/30 backdrop-blur-sm" onClick={() => setSelectedLead(null)} />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative bg-white w-full max-w-2xl rounded-[32px] shadow-2xl overflow-hidden border border-[#E6C7B2]/20">
               <div className="p-8 border-b border-[#E6C7B2]/10 flex justify-between items-center bg-[#FDF8F5]/80">
                 <h2 className="text-2xl font-bold text-[#333]">Detailed Intelligence</h2>
                 <button onClick={() => setSelectedLead(null)} className="p-2 hover:bg-white rounded-full transition shadow-sm border border-[#E6C7B2]/20 text-[#E6C7B2]"><XCircle className="w-5 h-5" /></button>
               </div>
               <div className="p-8 max-h-[60vh] overflow-y-auto">
                 <div className="grid grid-cols-2 gap-8 mb-8">
                   <div>
                     <p className="text-[9px] font-bold text-[#E6C7B2] uppercase tracking-[0.3em] mb-3">Client Information</p>
                     <p className="text-xl font-bold text-[#333] mb-1">{selectedLead.name}</p>
                     <p className="text-gray-500 text-sm">{selectedLead.phone}</p>
                     <p className="text-gray-400 text-xs italic">{selectedLead.email}</p>
                   </div>
                   <div>
                     <p className="text-[9px] font-bold text-[#E6C7B2] uppercase tracking-[0.3em] mb-3">Strategic Parameters</p>
                     <p className="text-base font-bold text-[#333]">{selectedLead.location}</p>
                     <p className="text-[#F28C63] font-bold text-lg mt-2">{selectedLead.budget}</p>
                   </div>
                 </div>
                 
                 <div className="bg-[#FDF8F5] rounded-24px p-6 border border-[#E6C7B2]/10">
                   <p className="text-[9px] font-bold text-[#E6C7B2] uppercase tracking-[0.3em] mb-5">Specific Requirements Data</p>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     {Object.entries(typeof selectedLead.extra_data === 'string' ? JSON.parse(selectedLead.extra_data) : (selectedLead.extra_data || {})).map(([k,v]) => (
                       <div key={k} className="bg-white p-4 rounded-xl border border-[#E6C7B2]/10 shadow-sm">
                         <p className="text-[9px] text-gray-300 font-bold uppercase mb-1 tracking-wider">{k.replace('_',' ')}</p>
                         <p className="text-[#333] font-bold text-sm">{v}</p>
                       </div>
                     ))}
                   </div>
                 </div>
               </div>
               <div className="p-8 bg-[#FDF8F5]/50 border-t border-[#E6C7B2]/10 flex justify-end gap-3 flex-wrap">
                  <button onClick={() => updateStatus(selectedLead.id, 'Contacted')} className="px-6 py-3 border border-[#F28C63] text-[#F28C63] rounded-xl font-bold hover:bg-[#F28C63] hover:text-white transition-all text-sm">Escalate to Outreach</button>
                  <button onClick={() => updateStatus(selectedLead.id, 'Converted')} className="px-6 py-3 bg-[#C44C65] text-white rounded-xl font-bold hover:shadow-lg shadow-[#C44C65]/20 hover:-translate-y-0.5 transition-all text-sm">Close as Success</button>
               </div>
            </motion.div>
          </div>
        )}

        {/* Export Configuration Modal */}
        {showExportModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-12 overflow-y-auto">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-[#202020]/40 backdrop-blur-md" onClick={() => setShowExportModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative bg-white w-full max-w-2xl rounded-[32px] sm:rounded-[40px] shadow-2xl overflow-hidden border border-[#E6C7B2]/20 flex flex-col max-h-[90vh]">
               <div className="p-6 sm:p-10 border-b border-[#E6C7B2]/10 flex justify-between items-center bg-[#FDF8F5]/50">
                 <div>
                   <h2 className="text-xl sm:text-3xl font-bold text-[#333]">Build Strategic Report</h2>
                   <p className="text-gray-400 text-xs sm:text-sm mt-1 font-light italic">Refine intelligence parameters before materializing.</p>
                 </div>
                 <button onClick={() => setShowExportModal(false)} className="p-3 hover:bg-white rounded-2xl transition shadow-sm border border-[#E6C7B2]/20 text-[#E6C7B2]"><XCircle className="w-5 h-5" /></button>
               </div>

               <div className="p-6 sm:p-10 space-y-8 sm:space-y-10 overflow-y-auto">
                  {/* Date Filtering */}
                  <section>
                    <p className="text-[10px] font-bold text-[#F28C63] uppercase tracking-[0.3em] mb-6">Temporal Spectrum</p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                      {[ 
                        {id: 'all', label: 'Complete History'}, 
                        {id: 'today', label: 'Today'}, 
                        {id: '7days', label: 'Last 7 Days'}, 
                        {id: 'custom', label: 'Custom Range'} 
                      ].map(d => (
                        <button 
                          key={d.id}
                          onClick={() => setExportFilters({...exportFilters, datePreset: d.id})}
                          className={`px-3 py-2.5 rounded-xl border text-[10px] sm:text-[11px] font-bold transition-all ${exportFilters.datePreset === d.id ? 'bg-[#F28C63] text-white border-[#F28C63] shadow-md' : 'bg-white text-gray-400 border-[#E6C7B2]/10 hover:border-[#F28C63]/30'}`}
                        >
                          {d.label}
                        </button>
                      ))}
                    </div>

                    {exportFilters.datePreset === 'custom' && (
                      <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-dashed border-[#E6C7B2]/20 pt-6">
                        <div className="space-y-2">
                          <label className="text-[9px] font-bold text-[#E6C7B2] uppercase pl-1 tracking-widest">Start Threshold</label>
                          <input type="date" value={exportFilters.startDate} onChange={e => setExportFilters({...exportFilters, startDate: e.target.value})} className="w-full p-4 bg-[#FDF8F5]/50 border border-[#E6C7B2]/20 rounded-xl outline-none focus:ring-1 focus:ring-[#F28C63]/30 text-sm" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[9px] font-bold text-[#E6C7B2] uppercase pl-1 tracking-widest">End Threshold</label>
                          <input type="date" value={exportFilters.endDate} onChange={e => setExportFilters({...exportFilters, endDate: e.target.value})} className="w-full p-4 bg-[#FDF8F5]/50 border border-[#E6C7B2]/20 rounded-xl outline-none focus:ring-1 focus:ring-[#F28C63]/30 text-sm" />
                        </div>
                      </motion.div>
                    )}
                  </section>

                  {/* Business & Status Segment */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <section>
                      <p className="text-[10px] font-bold text-[#F28C63] uppercase tracking-[0.3em] mb-6">Business Operations</p>
                      <div className="space-y-3">
                        {['construction', 'interior', 'software', 'marketing'].map(type => (
                          <div 
                            key={type} 
                            onClick={() => {
                              const types = exportFilters.businessTypes.includes(type) 
                                ? exportFilters.businessTypes.filter(t => t !== type)
                                : [...exportFilters.businessTypes, type];
                              setExportFilters({...exportFilters, businessTypes: types});
                            }}
                            className="flex items-center gap-4 cursor-pointer group"
                          >
                             <div className={`w-5 h-5 rounded-md border transition-all flex items-center justify-center ${exportFilters.businessTypes.includes(type) ? 'bg-[#F28C63] border-[#F28C63] text-white' : 'bg-white border-[#E6C7B2]/30 group-hover:border-[#F28C63]/50'}`}>
                               {exportFilters.businessTypes.includes(type) && <CheckCircle2 className="w-3 h-3" />}
                             </div>
                             <span className="text-xs font-bold text-gray-500 capitalize tracking-tight group-hover:text-[#333]">{type}</span>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section>
                      <p className="text-[10px] font-bold text-[#F28C63] uppercase tracking-[0.3em] mb-6">Status Parameters</p>
                      <div className="space-y-3">
                        {['New', 'Contacted', 'Converted', 'Rejected'].map(st => (
                          <div 
                            key={st} 
                            onClick={() => {
                              const stats = exportFilters.statuses.includes(st) 
                                ? exportFilters.statuses.filter(s => s !== st)
                                : [...exportFilters.statuses, st];
                              setExportFilters({...exportFilters, statuses: stats});
                            }}
                            className="flex items-center gap-4 cursor-pointer group"
                          >
                             <div className={`w-5 h-5 rounded-md border transition-all flex items-center justify-center ${exportFilters.statuses.includes(st) ? 'bg-[#C44C65] border-[#C44C65] text-white' : 'bg-white border-[#E6C7B2]/30 group-hover:border-[#C44C65]/50'}`}>
                               {exportFilters.statuses.includes(st) && <CheckCircle2 className="w-3 h-3" />}
                             </div>
                             <span className="text-xs font-bold text-gray-500 tracking-tight group-hover:text-[#333]">{st}</span>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
               </div>

               <div className="p-6 sm:p-10 bg-[#FDF8F5]/80 border-t border-[#E6C7B2]/10 flex flex-col sm:flex-row justify-between items-center gap-6 mt-auto">
                  <div className="text-center sm:text-left">
                    <p className="text-[9px] font-bold text-[#E6C7B2] uppercase tracking-[0.2em] mb-1">Materialization Format</p>
                    <p className="text-xs font-bold text-gray-400">Excel Spreadsheet (.xlsx)</p>
                  </div>
                  <button 
                    onClick={handleExport}
                    className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-[#F28C63] to-[#C44C65] text-white rounded-2xl font-bold shadow-xl shadow-[#C44C65]/20 hover:scale-[1.03] active:scale-95 transition-all text-xs uppercase tracking-widest"
                  >
                    Generate report
                  </button>
               </div>
            </motion.div>
          </div>
        )}
        {/* Import Preview Modal */}
        {showImportModal && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 sm:p-12">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-[#202020]/50 backdrop-blur-md" onClick={() => setShowImportModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative bg-white w-full max-w-4xl rounded-[40px] shadow-2xl overflow-hidden border border-[#E6C7B2]/20 flex flex-col max-h-[90vh]">
               <div className="p-8 border-b border-[#E6C7B2]/10 flex justify-between items-center bg-[#FDF8F5]/80">
                 <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#333] flex items-center gap-3">
                      <FileUp className="w-8 h-8 text-[#F28C63]" /> Import Intelligence
                    </h2>
                    <p className="text-gray-400 text-sm mt-1">Reviewing {importPreview.length} strategic assets before merging.</p>
                 </div>
                 <button onClick={() => setShowImportModal(false)} className="p-3 hover:bg-white rounded-2xl transition shadow-sm border border-[#E6C7B2]/20 text-[#E6C7B2]"><XCircle className="w-5 h-5" /></button>
               </div>

               <div className="flex-1 overflow-auto p-0 border-b border-[#E6C7B2]/10">
                 <table className="w-full text-left">
                   <thead className="sticky top-0 bg-[#FDF8F5] z-10 border-b border-[#E6C7B2]/20">
                     <tr className="text-[10px] font-bold text-[#E6C7B2] uppercase tracking-[0.2em]">
                       <th className="px-8 py-4">Name</th>
                       <th className="px-8 py-4">Stream</th>
                       <th className="px-8 py-4">Status</th>
                       <th className="px-8 py-4">Location</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-50">
                     {importPreview.map((p, i) => (
                       <tr key={i} className="text-sm">
                         <td className="px-8 py-4 font-bold text-[#333]">{p.name || <span className="text-red-300 italic">Empty</span>}</td>
                         <td className="px-8 py-4 capitalize text-gray-400">{p.business_type}</td>
                         <td className="px-8 py-4">{getStatusBadge(p.status)}</td>
                         <td className="px-8 py-4 text-xs text-gray-500">{p.location || '-'}</td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>

               <div className="p-10 bg-[#FDF8F5]/50 flex justify-between items-center">
                  <div className="hidden sm:block">
                    <p className="text-[10px] font-bold text-[#E6C7B2] uppercase tracking-[0.2em] mb-1">System Status</p>
                    <div className="flex items-center gap-2 text-xs font-bold text-green-500">
                      <Database className="w-4 h-4" /> Ready for insertion
                    </div>
                  </div>
                  <div className="flex gap-4 w-full sm:w-auto">
                    <button 
                      onClick={() => setShowImportModal(false)}
                      className="flex-1 sm:flex-none px-8 py-4 text-gray-400 font-bold text-xs uppercase tracking-widest hover:text-[#C44C65] transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={finalizeImport}
                      disabled={isImporting}
                      className="flex-1 sm:flex-none px-10 py-4 bg-gradient-to-r from-[#F28C63] to-[#C44C65] text-white rounded-2xl font-bold shadow-xl shadow-[#C44C65]/20 hover:scale-[1.03] active:scale-95 transition-all text-xs uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isImporting ? 'Processing...' : 'Merge Intelligence'}
                    </button>
                  </div>
               </div>
            </motion.div>
          </div>
        )}

        {/* Manual Add Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-6 sm:p-12">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-[#202020]/40 backdrop-blur-md" onClick={() => setShowAddModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative bg-white w-full max-w-2xl rounded-[40px] shadow-2xl overflow-hidden border border-[#E6C7B2]/20 flex flex-col max-h-[90vh]">
               <div className="p-8 border-b border-[#E6C7B2]/10 flex justify-between items-center bg-[#FDF8F5]/80">
                 <div>
                    <h2 className="text-2xl font-bold text-[#333] flex items-center gap-3">
                      <Users className="w-8 h-8 text-[#C44C65]" /> Log Strategic Asset
                    </h2>
                    <p className="text-gray-400 text-sm mt-1">Direct insertion of client intelligence into the matrix.</p>
                 </div>
                 <button onClick={() => setShowAddModal(false)} className="p-3 hover:bg-white rounded-2xl transition shadow-sm border border-[#E6C7B2]/20 text-[#E6C7B2]"><XCircle className="w-5 h-5" /></button>
               </div>

               <form onSubmit={handleAddLead} className="p-10 space-y-6 overflow-y-auto">
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                   <div className="space-y-2">
                     <label className="text-[10px] font-bold text-[#E6C7B2] uppercase tracking-[0.2em] pl-1">Target Name</label>
                     <input required type="text" placeholder="e.g. Alexander Pierce" value={newLead.name} onChange={e => setNewLead({...newLead, name: e.target.value})} className="w-full p-4 bg-[#FDF8F5]/50 border border-[#E6C7B2]/20 rounded-2xl outline-none focus:ring-2 focus:ring-[#F28C63]/10 transition-all font-medium text-[#333]" />
                   </div>
                   <div className="space-y-2">
                     <label className="text-[10px] font-bold text-[#E6C7B2] uppercase tracking-[0.2em] pl-1">Communication Line</label>
                     <input required type="tel" placeholder="+91 000 000 0000" value={newLead.phone} onChange={e => setNewLead({...newLead, phone: e.target.value})} className="w-full p-4 bg-[#FDF8F5]/50 border border-[#E6C7B2]/20 rounded-2xl outline-none focus:ring-2 focus:ring-[#F28C63]/10 transition-all font-medium text-[#333]" />
                   </div>
                 </div>

                 <div className="space-y-2">
                   <label className="text-[10px] font-bold text-[#E6C7B2] uppercase tracking-[0.2em] pl-1">Email Endpoint</label>
                   <input required type="email" placeholder="client@marmuf.core" value={newLead.email} onChange={e => setNewLead({...newLead, email: e.target.value})} className="w-full p-4 bg-[#FDF8F5]/50 border border-[#E6C7B2]/20 rounded-2xl outline-none focus:ring-2 focus:ring-[#F28C63]/10 transition-all font-medium text-[#333]" />
                 </div>

                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                   <div className="space-y-2">
                     <label className="text-[10px] font-bold text-[#E6C7B2] uppercase tracking-[0.2em] pl-1">Base Location</label>
                     <input required type="text" placeholder="Bangalore, IN" value={newLead.location} onChange={e => setNewLead({...newLead, location: e.target.value})} className="w-full p-4 bg-[#FDF8F5]/50 border border-[#E6C7B2]/20 rounded-2xl outline-none focus:ring-2 focus:ring-[#F28C63]/10 transition-all font-medium text-[#333]" />
                   </div>
                   <div className="space-y-2">
                     <label className="text-[10px] font-bold text-[#E6C7B2] uppercase tracking-[0.2em] pl-1">Strategic Stream</label>
                     <select required value={newLead.business_type} onChange={e => setNewLead({...newLead, business_type: e.target.value})} className="w-full p-4 bg-[#FDF8F5]/50 border border-[#E6C7B2]/20 rounded-2xl outline-none focus:ring-2 focus:ring-[#C44C65]/10 transition-all font-bold text-xs uppercase tracking-widest text-gray-500 appearance-none">
                       <option value="construction">Construction</option>
                       <option value="interior">Interior</option>
                       <option value="software">Software</option>
                       <option value="marketing">Marketing</option>
                     </select>
                   </div>
                 </div>

                 <div className="space-y-2">
                   <label className="text-[10px] font-bold text-[#E6C7B2] uppercase tracking-[0.2em] pl-1">Investment Horizon (Budget)</label>
                   <input required type="text" placeholder="e.g. 50L - 1Cr" value={newLead.budget} onChange={e => setNewLead({...newLead, budget: e.target.value})} className="w-full p-4 bg-[#FDF8F5]/50 border border-[#E6C7B2]/20 rounded-2xl outline-none focus:ring-2 focus:ring-[#F28C63]/10 transition-all font-medium text-[#333]" />
                 </div>

                 <div className="pt-6">
                   <button 
                     type="submit" 
                     disabled={isSubmitting}
                     className="w-full py-5 bg-gradient-to-r from-[#F28C63] to-[#C44C65] text-white rounded-2xl font-bold shadow-2xl shadow-[#C44C65]/20 hover:scale-[1.01] active:scale-[0.99] transition-all text-xs uppercase tracking-widest flex items-center justify-center gap-3 disabled:opacity-70"
                   >
                     {isSubmitting ? 'Syncing...' : 'Deploy Data Point'}
                   </button>
                 </div>
               </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
