import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { Menu, X, MapPin, Phone, Clock, Droplets, Sparkles, Wrench, ChevronRight, Mail, FileText } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Custom Cursor
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springConfig = { damping: 25, stiffness: 150, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };
    window.addEventListener('mousemove', moveCursor);
    return () => {
      window.removeEventListener('mousemove', moveCursor);
    };
  }, []);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    datetime: '',
    vehicle: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSendMessage = () => {
    const { name, email, datetime, vehicle, message } = formData;
    
    let formattedDateTime = "Not specified";
    if (datetime) {
      const selectedDate = new Date(datetime);
      formattedDateTime = selectedDate.toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      });
    }

    const text = `*New Service Inquiry*\n*Preferred Date & Time:* ${formattedDateTime}\n\n*Name:* ${name}\n*Email:* ${email}\n*Vehicle Details:* ${vehicle}\n\n*Message:*\n${message}`;
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/919881002648?text=${encodedText}`, '_blank');
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#05010F] text-[#ffffff] selection:bg-[#B065FF] selection:text-white font-sans overflow-x-hidden">
      {/* Custom Cursor */}
      <motion.div
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
        className="hidden md:block fixed w-8 h-8 rounded-full border-2 border-[#B065FF] pointer-events-none z-[9999] mix-blend-difference shadow-[0_0_10px_rgba(176,101,255,0.5)]"
      />
      <motion.div
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
        className="hidden md:block fixed w-2 h-2 ml-3 mt-3 bg-[#B065FF] rounded-full pointer-events-none z-[9999] mix-blend-difference"
      />

      {/* Background Gradient */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1f0e47] via-[#05010F] to-[#05010F] opacity-70"></div>
      
      <div className="relative z-10">
        {/* Navigation */}
        <nav
          className={cn(
            "fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-in-out py-3 sm:py-4 px-4 sm:px-6 md:px-12 flex justify-between items-center backdrop-blur-xl",
            isScrolled ? "bg-[#05010F]/80 border-b border-[#2E1C59]" : "bg-transparent border-transparent py-4 sm:py-6"
          )}
        >
          <div className="flex flex-col">
            <span className="font-extrabold text-lg sm:text-xl md:text-2xl tracking-tight text-white hover:text-[#B065FF] transition-colors cursor-pointer">
              ShivGanga<span className="text-[#B065FF]"> Water Servicing</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#about" className="text-[#A398C2] hover:text-white transition-colors">About</a>
            <a href="#services" className="text-[#A398C2] hover:text-white transition-colors">Services</a>
            <a href="#pricing" className="text-[#A398C2] hover:text-white transition-colors">Pricing</a>
            <a href="#contact" className="text-[#A398C2] hover:text-white transition-colors">Contact</a>
          </div>

          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} strokeWidth={2} /> : <Menu size={28} strokeWidth={2} />}
          </button>
        </nav>

        {/* Mobile Menu Overlay */}
        <motion.div 
          className={cn(
            "fixed inset-0 z-40 bg-[#0A051A]/95 backdrop-blur-xl flex flex-col justify-center items-center gap-8 md:hidden",
            isMenuOpen ? "pointer-events-auto" : "pointer-events-none"
          )}
          initial={{ opacity: 0 }}
          animate={{ opacity: isMenuOpen ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        >
          {["About", "Services", "Pricing", "Contact"].map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsMenuOpen(false)}
              className="font-bold text-3xl tracking-wide hover:text-[#B065FF] transition-colors text-white"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: isMenuOpen ? 0 : 20, opacity: isMenuOpen ? 1 : 0 }}
              transition={{ delay: 0.1 * i, duration: 0.4 }}
            >
              {item}
            </motion.a>
          ))}
        </motion.div>

        {/* Hero Section */}
        <section id="about" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 md:py-0 md:pt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full flex flex-col lg:flex-row items-center justify-between gap-10 md:gap-12">
            
            {/* Left Content */}
            <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left z-10 w-full mt-4 md:mt-0">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <p className="text-[#A398C2] text-base sm:text-lg lg:text-xl font-medium mb-2">Hello, welcome to</p>
                <h1 className="font-extrabold text-4xl sm:text-5xl md:text-7xl lg:text-8xl mb-4 md:mb-6 leading-[1.1] tracking-tight">
                  ShivGanga <br/>
                  <span className="text-white">Water Servicing</span>
                </h1>
              </motion.div>
              
              <motion.div 
                className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              >
                <a href="#contact" className="border border-[#B065FF] bg-transparent backdrop-blur-sm px-8 py-3.5 rounded-full text-white font-semibold flex items-center justify-center gap-2 hover:bg-[#B065FF]/10 transition-all shadow-[0_0_15px_rgba(176,101,255,0.15)] hover:shadow-[0_0_25px_rgba(176,101,255,0.4)] w-full sm:w-auto">
                  <Mail size={18} />
                  <span>Get in Touch</span>
                </a>
                <a href="#services" className="border border-[#2E1C59] bg-[#110A24]/50 px-8 py-3.5 rounded-full text-[#A398C2] font-semibold flex items-center justify-center gap-2 hover:text-white hover:border-[#A398C2] transition-colors shadow-none hover:shadow-[0_0_15px_rgba(46,28,89,0.5)] w-full sm:w-auto">
                  <FileText size={18} />
                  <span>View Services</span>
                </a>
              </motion.div>
            </div>

            {/* Right Content - Circle Graphic */}
            <motion.div 
              className="flex-1 flex justify-center items-center z-10 mt-10 lg:mt-0"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            >
              <div className="relative w-[240px] h-[240px] sm:w-[280px] sm:h-[280px] md:w-[400px] md:h-[400px] rounded-full overflow-hidden border-[4px] md:border-[6px] border-[#0A051A] shadow-[0_0_50px_rgba(176,101,255,0.2)] bg-gradient-to-tr from-[#1d0a3d] to-red-600">
                <img 
                  src="https://images.unsplash.com/photo-1552930294-6b595f4c2974?auto=format&fit=crop&q=80" 
                  alt="Water Servicing Details"
                  className="w-full h-full object-cover mix-blend-overlay opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A051A]/80 to-transparent" />
              </div>
            </motion.div>

            {/* Floating text - right side */}
            <motion.div
              className="hidden xl:flex flex-col items-end absolute right-12 top-1/2 -translate-y-1/2 text-right"
               initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <p className="text-[#A398C2] font-medium text-lg">Building Premium</p>
              <h2 className="text-4xl font-extrabold text-[#B065FF] tracking-tight">Auto Services</h2>
              <h2 className="text-4xl font-extrabold text-white tracking-tight">& Maintenance</h2>
              <p className="text-sm text-[#A398C2] mt-4 max-w-[200px]">*for Vehicle Care<br/>& Quality Delivery</p>
            </motion.div>

          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-24 px-4 sm:px-6 md:px-12 relative border-y border-[#2E1C59]/30">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: Droplets,
                title: "Advanced Wash",
                desc: "High-pressure, precision-controlled water systems ensuring spotless surfaces without paint damage."
              },
              {
                icon: Sparkles,
                title: "Nano Polish",
                desc: "Meticulous compounding and finishing for a mirror-like depth that shines under city lights."
              },
              {
                icon: Wrench,
                title: "Tech Greasing",
                desc: "Automated diagnostics and precision lubrication for silent, smooth, and perfect mechanical operation."
              }
            ].map((pillar, i) => (
              <motion.div 
                key={pillar.title}
                className="flex flex-col p-8 rounded-3xl bg-[#0B051A] border border-[#2E1C59]/50 hover:border-[#B065FF]/50 transition-all group shadow-lg shadow-black/20"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
              >
                <div className="w-14 h-14 rounded-2xl bg-[#1D0F3B] flex items-center justify-center mb-6 text-[#B065FF] group-hover:bg-[#B065FF] group-hover:text-white transition-colors shadow-inner">
                  <pillar.icon strokeWidth={2} size={24} />
                </div>
                <h3 className="font-bold text-2xl mb-3 text-white">{pillar.title}</h3>
                <p className="text-[#A398C2] text-sm leading-relaxed">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 md:py-32 px-4 sm:px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col mb-10 md:mb-16 gap-2 text-center md:text-left">
              <p className="text-[#B065FF] text-sm font-bold uppercase tracking-wider mb-2">Projects / Services</p>
              <h2 className="font-extrabold text-3xl sm:text-4xl md:text-5xl text-white">Experience the Quality.</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Service Card 1 */}
              <motion.div 
                className="group rounded-3xl overflow-hidden bg-[#0A051A] border border-[#2E1C59]/50 hover:border-[#B065FF]/50 transition-all flex flex-col hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(176,101,255,0.15)]"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="h-56 overflow-hidden relative p-4">
                  <div className="absolute inset-0 bg-[#0A051A] opacity-60 z-10 group-hover:opacity-20 transition-opacity"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&q=80" 
                    alt="Service" 
                    className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700 filter grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute top-8 left-8 z-20">
                     <span className="text-[#ffffff] font-bold text-xs bg-[#B065FF] px-3 py-1 rounded-full shadow-lg">POPULAR</span>
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col bg-[#0A051A] z-20">
                  <h3 className="font-extrabold text-2xl text-white mb-4">Exterior Wash</h3>
                  <p className="text-[#A398C2] text-sm leading-relaxed mb-8 flex-1 font-medium">
                    High-pressure foam wash, wheel detailing, and undercarriage purification using state-of-the-art tech.
                  </p>
                  <button className="flex items-center text-sm font-bold text-white group-hover:text-[#B065FF] transition-colors">
                    Learn more <ChevronRight size={16} className="ml-1" />
                  </button>
                </div>
              </motion.div>

              {/* Service Card 2 */}
              <motion.div 
                className="group rounded-3xl overflow-hidden bg-[#0A051A] border border-[#2E1C59]/50 hover:border-[#B065FF]/50 transition-all flex flex-col hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(176,101,255,0.15)]"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="h-56 overflow-hidden relative p-4">
                  <div className="absolute inset-0 bg-[#0A051A] opacity-60 z-10 group-hover:opacity-20 transition-opacity"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80" 
                    alt="Service" 
                    className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700 filter grayscale group-hover:grayscale-0"
                  />
                </div>
                <div className="p-8 flex-1 flex flex-col bg-[#0A051A] z-20">
                  <h3 className="font-extrabold text-2xl text-white mb-4">Paint Correction</h3>
                  <p className="text-[#A398C2] text-sm leading-relaxed mb-8 flex-1 font-medium">
                    Multi-stage machine polish eliminating swirls and scratches for a flawless, mirror finish.
                  </p>
                  <button className="flex items-center text-sm font-bold text-white group-hover:text-[#B065FF] transition-colors">
                    Learn more <ChevronRight size={16} className="ml-1" />
                  </button>
                </div>
              </motion.div>

              {/* Service Card 3 */}
              <motion.div 
                className="group rounded-3xl overflow-hidden bg-[#0A051A] border border-[#2E1C59]/50 hover:border-[#B065FF]/50 transition-all flex flex-col hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(176,101,255,0.15)]"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="h-56 overflow-hidden relative p-4">
                   <div className="absolute inset-0 bg-[#0A051A] opacity-60 z-10 group-hover:opacity-20 transition-opacity"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80" 
                    alt="Service" 
                    className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700 filter grayscale group-hover:grayscale-0"
                  />
                </div>
                <div className="p-8 flex-1 flex flex-col bg-[#0A051A] z-20">
                  <h3 className="font-extrabold text-2xl text-white mb-4">Polishing</h3>
                  <p className="text-[#A398C2] text-sm leading-relaxed mb-8 flex-1 font-medium">
                    Restore your vehicle's original showroom shine. We carefully remove minor scratches, swirl marks, and enhance the clear coat for a brilliant finish.
                  </p>
                  <button className="flex items-center text-sm font-bold text-white group-hover:text-[#B065FF] transition-colors">
                    Learn more <ChevronRight size={16} className="ml-1" />
                  </button>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 md:py-24 px-4 sm:px-6 md:px-12 bg-[#0B051A]/80 border-t border-[#2E1C59]/30">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-24">
            
            <div className="lg:w-5/12 text-center lg:text-left">
              <p className="text-[#B065FF] text-sm font-bold uppercase tracking-wider mb-2">Contact</p>
              <h2 className="font-extrabold text-3xl sm:text-4xl md:text-5xl mb-6 md:mb-8 leading-tight text-white tracking-tight">Drop us a line to <br className="hidden sm:block"/><span className="text-[#A398C2]">book an appointment</span></h2>
              
              <p className="text-[#A398C2] font-medium mb-10 md:mb-12">
                Whether you need a quick wash, full detailing, or expert advice on vehicle maintenance, our tech-forward facility is ready.
              </p>

              <div className="space-y-8 text-left max-w-sm mx-auto lg:max-w-none">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#110A24] text-[#B065FF] flex items-center justify-center shrink-0 border border-[#2E1C59] shadow-inner text-[#B065FF]">
                    <MapPin size={20} />
                  </div>
                  <div className="w-full">
                    <h4 className="font-bold text-lg text-white">Location</h4>
                    <a href="https://maps.app.goo.gl/biyCxLHKmM269Qma7?g_st=ac" target="_blank" rel="noreferrer" className="text-[#A398C2] mt-1 font-medium hover:text-[#B065FF] transition-colors block">
                      Risod Malegaon Road, Jijau Nagar,<br/>Akola, Maharashtra
                    </a>
                    
                    <div className="mt-4 w-full h-32 rounded-xl overflow-hidden border border-[#2E1C59]">
                      <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119438.36987178822!2d76.9248744093952!3d20.704257134371974!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd7280a9d16b3d1%3A0xe549bb3cdeae3db2!2sAkola%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1709483321484!5m2!1sen!2sin" 
                        width="100%" 
                        height="100%" 
                        style={{ border: 0 }} 
                        allowFullScreen={false} 
                        loading="lazy" 
                        referrerPolicy="no-referrer-when-downgrade"
                      ></iframe>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 mt-8">
                  <div className="w-12 h-12 rounded-full bg-[#110A24] text-[#B065FF] flex items-center justify-center shrink-0 border border-[#2E1C59] shadow-inner text-[#B065FF]">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-white">Contact</h4>
                    <p className="text-[#B065FF] mt-1 font-bold tracking-wider">+91 98810 02648</p>
                    <p className="text-[#A398C2] font-medium">abhishekjadhao2017@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-7/12">
              <div className="bg-[#05010F] rounded-[1.5rem] sm:rounded-[2rem] p-6 sm:p-8 lg:p-12 border border-[#2E1C59] shadow-2xl shadow-black/50">
                <h3 className="font-bold text-2xl mb-6 md:mb-8 text-white text-center md:text-left">Send a Message</h3>
                
                <form className="space-y-4 sm:space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-[#A398C2] uppercase tracking-wider">Your Name</label>
                      <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="bg-[#0A051A] border border-[#2E1C59] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#B065FF] focus:ring-1 focus:ring-[#B065FF] transition-all font-medium"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-[#A398C2] uppercase tracking-wider">Email Address</label>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="bg-[#0A051A] border border-[#2E1C59] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#B065FF] focus:ring-1 focus:ring-[#B065FF] transition-all font-medium"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div className="flex flex-col gap-2 sm:col-span-2">
                      <label className="text-xs font-bold text-[#A398C2] uppercase tracking-wider">Preferred Date & Time</label>
                      <input 
                        type="datetime-local" 
                        name="datetime"
                        value={formData.datetime}
                        onChange={handleInputChange}
                        className="bg-[#0A051A] border border-[#2E1C59] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#B065FF] focus:ring-1 focus:ring-[#B065FF] transition-all font-medium appearance-none"
                      />
                    </div>
                    <div className="flex flex-col gap-2 sm:col-span-2">
                      <label className="text-xs font-bold text-[#A398C2] uppercase tracking-wider">Vehicle Details</label>
                      <input 
                        type="text" 
                        name="vehicle"
                        value={formData.vehicle}
                        onChange={handleInputChange}
                        className="bg-[#0A051A] border border-[#2E1C59] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#B065FF] focus:ring-1 focus:ring-[#B065FF] transition-all font-medium"
                        placeholder="Make, Model, Year"
                      />
                    </div>
                    <div className="flex flex-col gap-2 sm:col-span-2">
                      <label className="text-xs font-bold text-[#A398C2] uppercase tracking-wider">Message / Service Needed</label>
                      <textarea 
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={4}
                        className="bg-[#0A051A] border border-[#2E1C59] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#B065FF] focus:ring-1 focus:ring-[#B065FF] transition-all resize-none font-medium"
                        placeholder="How can we help you?"
                      ></textarea>
                    </div>
                  </div>

                  <button 
                    type="button" 
                    onClick={handleSendMessage}
                    className="w-full bg-black border border-[#B065FF] text-[#B065FF] py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-[#B065FF] hover:text-white transition-all duration-300 hover:shadow-[0_0_20px_rgba(176,101,255,0.4)] mt-4"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-[#05010F] border-t border-[#2E1C59]/30 relative z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-10 md:py-12 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
            <div>
              <span className="font-extrabold text-xl md:text-2xl tracking-tight text-white block mb-1">
                ShivGanga<span className="text-[#B065FF]"> Water Servicing</span>
              </span>
              <p className="text-[#A398C2] text-sm font-medium">
                Premium water servicing and detailing.
              </p>
            </div>

            <div className="flex items-center gap-6 text-[#A398C2] text-sm font-medium">
              <a href="https://instagram.com/shivganga_car_care_point" target="_blank" rel="noreferrer" className="hover:text-[#B065FF] transition-colors">Instagram</a>
            </div>
          </div>
          
          <div className="border-t border-[#2E1C59]/20 py-6 text-center">
            <p className="text-xs text-[#A398C2] font-medium tracking-wide">
              © 2026 ShivGanga Water Servicing. All rights reserved.
            </p>
          </div>
        </footer>
      </div>

      {/* Floating Action / WhatsApp Button */}
      <a 
        href="https://wa.me/919881002648" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#0A051A] border-2 border-[#B065FF] text-[#B065FF] rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(176,101,255,0.3)] hover:scale-110 transition-transform duration-300 z-50 hover:bg-[#B065FF] hover:text-white"
      >
        <svg xmlns="http://www.w3.org/title" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
        </svg>
      </a>
    </div>
  );
}
