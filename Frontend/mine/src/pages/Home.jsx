import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Landmark, Brush, Computer, BarChart3, CheckCircle, ArrowRight, ChevronLeft, ChevronRight, Users, Clock, MapPin, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeDomain, setActiveDomain] = useState(0);

  const slides = [
    {
      image: '/construction.jpg',
      title: 'Expert Construction Services',
      subtitle: 'Building strong foundations for your future',
    },
    {
      image: '/interior.jpg',
      title: 'Creative Interior Design',
      subtitle: 'Transforming spaces into experiences',
    },
    {
      image: '/software.jpg',
      title: 'Smart Software Solutions',
      subtitle: 'Innovative technology for your business growth',
    },
    {
      image: '/dm.jpg',
      title: 'Digital Marketing Excellence',
      subtitle: 'Grow your brand with powerful strategies',
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  const businesses = [
    {
      type: 'construction',
      title: 'Construction',
      desc: 'Top-tier construction services for residential, commercial, and industrial projects. From initial site planning and architectural design to final structural completion, we ensure the highest standards of safety, quality, and durability. Our engineering experts use state-of-the-art materials to build your vision with precision and structural excellence.',
      icon: <Landmark className="w-8 h-8" />,
      image: '/construction.jpg'
    },
    {
      type: 'interior',
      title: 'Interior Design',
      desc: 'Transform your interior spaces with bespoke modern aesthetics and luxury finishes. Our interior designers collaborate with you to create unique living and working environments that reflect your personal style while maximizing functionality. We focus on premium material selection, lighting design, and ergonomic space planning to deliver exceptional results.',
      icon: <Brush className="w-8 h-8" />,
      image: '/interior.jpg'
    },
    {
      type: 'software',
      title: 'Software Services',
      desc: 'Unlock your business potential with expert custom software development and digital innovation. We specialized in building scalable web applications, cross-platform mobile apps, and robust enterprise CRM systems. Our agile development team leverages modern technology stacks like React, Node.js, and Cloud Infrastructure to deliver high-performance digital products.',
      icon: <Computer className="w-8 h-8" />,
      image: '/software.jpg'
    },
    {
      type: 'marketing',
      title: 'Digital Marketing',
      desc: 'Powerful data-driven strategies to amplify your brand presence and drive exponential growth. From search engine optimization (SEO) and targeted social media marketing (SMM) to lead-generating PPC campaigns and strategic content creation, we build complete marketing funnels that convert. Stay ahead of the competition with our performance-focused marketing ecosystem.',
      icon: <BarChart3 className="w-8 h-8" />,
      image: '/dm.jpg'
    }
  ];

  const features = [
    "Premium quality assurance",
    "Expert team of professionals",
    "On-time project delivery",
    "24/7 client support system",
    "Affordable custom solutions",
    "Modern technology stack"
  ];

  // Auto-play interval for Specialized Domains (3 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveDomain((prev) => (prev === businesses.length - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(interval);
  }, [businesses.length]);

  return (
    <div className="bg-[#F7F9FC] min-h-screen">
      {/* Slider Hero Section */}
      <section className="relative w-full h-[80vh] overflow-hidden bg-gray-900 border-b-8 border-lavender-blue/10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0 w-full h-full"
          >
            <div className="absolute inset-0 bg-black/40 z-10" />
            <img 
              src={slides[currentSlide].image === '/marketing.jpg' ? '/dm.jpg' : slides[currentSlide].image} 
              alt={slides[currentSlide].title}
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Slide Content */}
        <div className="absolute inset-0 z-20 flex items-center justify-center pt-24 px-4">
          <motion.div
            key={currentSlide + 'content'}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="max-w-4xl text-center text-white"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight drop-shadow-2xl">
              {slides[currentSlide].title}
            </h1>
            <p className="text-xl md:text-2xl font-light mb-12 text-white/90 italic tracking-wide">
              {slides[currentSlide].subtitle}
            </p>
            <div className="flex justify-center">
              <Link to="/#businesses" className="btn-primary flex items-center justify-center gap-2 px-12 py-5 rounded-3xl text-xl shadow-2xl shadow-sky-blue/20">
                Explore Services <ArrowRight className="w-6 h-6" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Navigation Arrows */}
        <button 
          onClick={prevSlide}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-30 p-4 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white hover:bg-white/20 transition-all opacity-0 group-hover:opacity-100 md:opacity-100"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-30 p-4 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white hover:bg-white/20 transition-all opacity-0 group-hover:opacity-100 md:opacity-100"
        >
          <ChevronRight className="w-8 h-8" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-4">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2.5 transition-all duration-500 rounded-full ${currentSlide === idx ? 'w-12 bg-sky-blue' : 'w-2.5 bg-white/30 hover:bg-white/50'}`}
            />
          ))}
        </div>
      </section>

      {/* Advanced Animated Specialized Domains Section */}
      <section id="businesses" className="py-16 bg-[#F8F9FB] overflow-hidden min-h-screen flex flex-col justify-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center mb-8">
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-[#2B3A67] mb-4 tracking-tight">Our Specialized Domains</h2>
            <p className="text-[#4E8C9B] text-lg font-medium max-w-2xl mx-auto">Choose from our wide range of professional business services.</p>
          </div>

          {/* Animated Tab Cards Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mb-10 px-4">
            {businesses.map((biz, idx) => (
              <div 
                key={biz.type}
                className={`relative flex items-center gap-3 px-6 py-3.5 rounded-[20px] cursor-pointer transition-all duration-500 overflow-hidden ${activeDomain === idx ? 'bg-white shadow-xl shadow-lavender-blue/10 border-2 border-lavender-blue/20' : 'bg-[#F8F9FB] border-2 border-transparent hover:bg-white/50'}`}
                onClick={() => setActiveDomain(idx)}
              >
                <div className={`p-1.5 rounded-xl transition-colors ${activeDomain === idx ? 'text-lavender-blue' : 'text-gray-400'}`}>
                  {biz.icon}
                </div>
                <h3 className={`text-base font-bold transition-all duration-500 ${activeDomain === idx ? 'text-text-dark' : 'text-gray-400'}`}>
                  {biz.title}
                </h3>
                
                {/* Loader Line Animation at Bottom */}
                <div className="absolute bottom-0 left-0 w-full h-[5px] bg-transparent">
                  {activeDomain === idx && (
                    <motion.div 
                      key={`line-${idx}`}
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 3, ease: "linear" }}
                      className="h-full bg-gradient-to-r from-sky-blue to-lavender-blue shadow-[0_-2px_8px_rgba(110,135,255,0.4)]"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* SaaS-Style Content Container */}
          <div className="flex justify-center px-4">
            <div className="relative w-full max-w-6xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDomain}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="bg-white rounded-[40px] p-8 md:p-10 shadow-2xl shadow-lavender-blue/10 border border-lavender-blue/5 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center overflow-hidden"
                >
                  {/* Left Column: Text Content */}
                  <div className="flex flex-col justify-center text-left">
                    <h4 className="text-[26px] md:text-[32px] font-semibold text-[#2B3A67] mb-3 leading-tight font-poppins">
                      {activeDomain === 0 ? "Expert Construction Services" : 
                       activeDomain === 1 ? "Modern Interior Design" : 
                       activeDomain === 2 ? "Smart Software Solutions" : 
                       "Digital Marketing Growth"}
                    </h4>
                    <p className="text-[#6B7280] text-[15px] md:text-[16px] font-normal mb-6 leading-[1.6] max-w-md font-poppins">
                      {businesses[activeDomain].desc}
                    </p>
                    <Link 
                      to={`/business/${businesses[activeDomain].type}`}
                      className="inline-flex items-center w-fit gap-3 px-8 py-3.5 bg-transparent border border-lavender-blue/40 text-lavender-blue rounded-xl font-semibold text-[14px] uppercase tracking-widest hover:bg-lavender-blue hover:text-white transition-all transform active:scale-95 shadow-sm"
                    >
                      LEARN MORE <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>

                   {/* Right Column: Visual Showcase - Using Real Images */}
                   <div className="relative h-full min-h-[320px] max-h-[400px] overflow-hidden rounded-[32px] group/viz">
                     <motion.img 
                       key={activeDomain + '-img'}
                       src={businesses[activeDomain].image}
                       alt={businesses[activeDomain].title}
                       initial={{ scale: 1.1, opacity: 0 }}
                       animate={{ scale: 1, opacity: 1 }}
                       transition={{ duration: 0.8, ease: "easeOut" }}
                       className="w-full h-full object-cover rounded-[32px] shadow-2xl transition-transform duration-700 group-hover/viz:scale-110"
                     />
                     
                     {/* Floating Icon Overlay for brand consistency */}
                     <div className="absolute top-5 left-5 p-3.5 bg-white/20 backdrop-blur-md rounded-2xl border border-white/30 text-white shadow-xl">
                        {businesses[activeDomain].icon}
                     </div>

                     {/* Soft Gradient Overlay */}
                     <div className="absolute inset-0 bg-gradient-to-t from-[#2B3A67]/40 to-transparent pointer-events-none" />
                   </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Modern Enterprise Feature Grid */}
      <section id="why-choose-us" className="py-24 md:py-32 min-h-screen flex flex-col justify-center bg-gradient-to-b from-[#EBF5FF] via-[#F4F9FF] to-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 relative z-10 w-full">
          <div className="text-center mb-24">
            <p className="text-[10px] font-bold text-lavender-blue uppercase tracking-[0.4em] mb-4">Core Competencies</p>
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-[#202020] mb-8 tracking-tight max-w-4xl mx-auto leading-[1.15]">
              Discover Why Marmuf is the Strategic Choice—for High-Growth Enterprises
            </h2>
            <div className="w-12 h-1 bg-gradient-to-r from-sky-blue to-lavender-blue mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-20 items-start">
            {[
              { title: "Powerful, intuitive apps", desc: "Build scalable, high-performance software that supports your business productivity and growth—from anywhere.", icon: <Computer className="w-5 h-5" /> },
              { title: "Expert design & build", desc: "Transform your spaces and structures with professional architectural and interior excellence.", icon: <Brush className="w-5 h-5" /> },
              { title: "Secure Strategic Growth", desc: "Our data-driven marketing strategies ensure your brand remains safe and prominent in the digital landscape.", icon: <BarChart3 className="w-5 h-5" /> },
              { title: "Easy Global Outreach", desc: "Simplify and reduce outreach friction with our lead-generating marketing funnels and CRM solutions.", icon: <Users className="w-5 h-5" /> },
              { title: "On-Time Strategic Logic", desc: "We adhere strictly to project timelines, delivering high-value solutions exactly when they are required.", icon: <Clock className="w-5 h-5" /> },
              { title: "Unstoppable Security", desc: "Marmuf continuously improves with monthly updates and never goes out of support, keeping you compliant.", icon: <Landmark className="w-5 h-5" /> }
            ].map((feat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col items-start group"
              >
                {/* Small Square Icon Wrapper */}
                <div className="w-12 h-12 bg-white shadow-xl shadow-gray-200/50 rounded-2xl flex items-center justify-center border border-gray-100 mb-8 transform group-hover:-translate-y-1 transition-transform duration-500">
                  <div className="text-lavender-blue">
                    {feat.icon}
                  </div>
                </div>

                {/* Title with Vertical Bar Accent */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-1 h-6 bg-text-dark/80 rounded-full" />
                  <h3 className="text-lg font-bold text-[#202020] tracking-tight">{feat.title}</h3>
                </div>

                {/* Description */}
                <p className="text-gray-500 leading-relaxed font-normal text-[15px] pr-6">
                  {feat.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
