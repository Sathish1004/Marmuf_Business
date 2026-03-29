import React from 'react';
import { useParams, Link } from 'react-router-dom';
import LeadForm from '../components/LeadForm';
import { ChevronRight, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const BusinessPage = () => {
  const { type } = useParams();

  const bizContent = {
    construction: {
      title: 'Construction Services',
      subtitle: 'Building Foundations, Creating Realities',
      desc: 'Top-tier construction services for residential, commercial and industrial projects. We manage everything from planning to completion.',
      color: 'bg-sky-blue',
      heroImage: 'bg-gradient-to-br from-sky-blue to-lavender-blue'
    },
    interior: {
      title: 'Interior Design',
      subtitle: 'Designing Spaces, Elevating Lifestyles',
      desc: 'Modern and functional interior designs for homes, offices, and retail spaces. Our expert designers bring your vision to life.',
      color: 'bg-blossom-pink',
      heroImage: 'bg-gradient-to-br from-blossom-pink to-rose-pink'
    },
    software: {
      title: 'Software Services',
      subtitle: 'Innovating Digital Landscapes',
      desc: 'Expert custom software development, web applications, and mobile apps tailored to your business goals.',
      color: 'bg-soft-purple',
      heroImage: 'bg-gradient-to-br from-soft-purple to-lavender-blue'
    },
    marketing: {
      title: 'Digital Marketing',
      subtitle: 'Amplifying Your Brand Globally',
      desc: 'Innovative digital marketing strategies, SEO, social media, and PPC campaigns that drive results and grow your business.',
      color: 'bg-rose-pink',
      heroImage: 'bg-gradient-to-br from-rose-pink to-blossom-pink'
    }
  };

  const current = bizContent[type] || bizContent.construction;

  return (
    <div className="bg-[#F7F9FC] min-h-screen">
      {/* Breadcrumb & Navigation */}
      <div className="bg-white/40 backdrop-blur-xl border-b border-lavender-blue/10 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-text-light">
             <Link to="/" className="hover:text-blossom-pink transition flex items-center gap-2 group">
               <ArrowLeft className="w-4 h-4" /> Home
             </Link>
             <ChevronRight className="w-4 h-4 text-lavender-blue/30" />
             <span className="text-text-dark font-extrabold capitalize tracking-tighter">{type} Studio</span>
           </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className={`relative text-white py-32 ${current.heroImage} overflow-hidden shadow-xl shadow-sky-blue/10`}>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/20 rounded-full blur-[100px] -z-0 translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-white/10 rounded-full blur-[100px] -z-0 -translate-x-1/2 translate-y-1/2" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-5 py-2 bg-white/20 text-white rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-10 shadow-inner">
               Exclusive {type} Solution
            </span>
            <h1 className="text-5xl md:text-8xl font-bold mb-8 leading-none tracking-tighter drop-shadow-lg">{current.title}</h1>
            <p className="text-2xl md:text-3xl text-white/90 mb-10 max-w-3xl font-light italic leading-relaxed">
               "{current.subtitle}"
            </p>
            <p className="text-xl text-white/80 max-w-3xl leading-relaxed font-light">
               {current.desc}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content & Form Section */}
      <section className="py-32 relative">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
              <div>
                <h2 className="text-5xl font-bold text-text-dark mb-12 tracking-tight">Why Choose <span className="text-lavender-blue capitalize">{type}</span> at Marmuf?</h2>
                <div className="space-y-6">
                  {[
                    "Highly experienced professionals with deep domain expertise",
                    "Customized solutions tailored to your specific business requirements",
                    "High-quality assurance and rigorous project management",
                    "Cost-effective and time-efficient delivery models",
                    "Extensive portfolio of successful projects and happy clients",
                    "Ongoing support and transparent communication"
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-6 p-6 bg-white border border-lavender-blue/5 rounded-3xl hover:border-blossom-pink/20 hover:shadow-2xl hover:shadow-lavender-blue/10 transition-all duration-300 group">
                      <div className="w-14 h-14 bg-sky-blue/10 rounded-2xl flex items-center justify-center flex-shrink-0 text-sky-blue font-bold group-hover:bg-gradient-to-r group-hover:from-sky-blue group-hover:to-blossom-pink group-hover:text-white transition-all shadow-inner">
                        {idx + 1}
                      </div>
                      <p className="text-text-light leading-loose font-light flex items-center text-lg">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:sticky lg:top-32 h-fit">
                <LeadForm businessType={type} />
              </div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default BusinessPage;
