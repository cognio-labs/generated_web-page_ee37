import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Leaf, Sparkles, Heart, Clock, MapPin, Phone, Mail, Instagram, Facebook, Menu, X, ChevronRight, Star } from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your inquiry! We will contact you shortly.');
    setFormData({ name: '', email: '', phone: '', service: '', message: '' });
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const staggerContainer = {
    initial: {},
    whileInView: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const services = [
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Facial Rejuvenation",
      description: "Advanced skincare treatments including microneedling, chemical peels, and custom facials tailored to your unique skin needs.",
      duration: "60-90 min"
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Botox & Fillers",
      description: "Expert injectable treatments to smooth fine lines, restore volume, and enhance your natural beauty with subtle, elegant results.",
      duration: "30-45 min"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Body Contouring",
      description: "Non-invasive body sculpting treatments including CoolSculpting and radiofrequency therapy for a toned, confident silhouette.",
      duration: "45-60 min"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Laser Therapy",
      description: "State-of-the-art laser treatments for hair removal, skin resurfacing, and pigmentation correction with minimal downtime.",
      duration: "30-90 min"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "Regular Client",
      content: "Aroma Medspa has completely transformed my skincare routine. The staff is incredibly knowledgeable and the atmosphere is so peaceful. My skin has never looked better!",
      rating: 5
    },
    {
      name: "Jennifer Chen",
      role: "First-time Visitor",
      content: "I was nervous about my first Botox treatment, but the team made me feel so comfortable. The results are subtle and natural—exactly what I wanted. Highly recommend!",
      rating: 5
    },
    {
      name: "Amanda Rodriguez",
      role: "Monthly Member",
      content: "From the moment you walk in, you feel pampered. The monthly membership is worth every penny. Best medspa experience I've ever had in the city.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800">
      {/* Navigation */}
      <nav className="fixed w-full bg-stone-50/95 backdrop-blur-md z-50 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <span className="text-3xl font-serif text-emerald-900 tracking-wide">Aroma</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-stone-600 hover:text-emerald-800 transition-colors duration-300 font-medium">Services</a>
              <a href="#testimonials" className="text-stone-600 hover:text-emerald-800 transition-colors duration-300 font-medium">Testimonials</a>
              <a href="#contact" className="text-stone-600 hover:text-emerald-800 transition-colors duration-300 font-medium">Contact</a>
              <button className="bg-emerald-900 text-stone-50 px-6 py-2.5 rounded-full hover:bg-emerald-800 transition-all duration-300 font-medium shadow-md hover:shadow-lg">
                Book Now
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-stone-800 p-2">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-stone-50 border-b border-stone-200"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              <a href="#services" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-stone-600 hover:text-emerald-800 hover:bg-stone-100 rounded-md">Services</a>
              <a href="#testimonials" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-stone-600 hover:text-emerald-800 hover:bg-stone-100 rounded-md">Testimonials</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-stone-600 hover:text-emerald-800 hover:bg-stone-100 rounded-md">Contact</a>
              <button className="w-full mt-4 bg-emerald-900 text-stone-50 px-6 py-3 rounded-full hover:bg-emerald-800 transition-colors font-medium">
                Book Now
              </button>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-stone-50 to-amber-50 opacity-60" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="space-y-6"
            >
              <span className="inline-block text-emerald-800 font-medium tracking-wider text-sm uppercase">Welcome to Aroma</span>
              <h1 className="text-5xl lg:text-7xl font-serif text-emerald-950 leading-tight">
                Rediscover Your <br />
                <span className="italic text-emerald-800">Natural Beauty</span>
              </h1>
              <p className="text-lg text-stone-600 leading-relaxed max-w-lg">
                Experience luxury medical spa treatments in a serene sanctuary. Our expert practitioners blend advanced aesthetics with holistic wellness.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="bg-emerald-900 text-stone-50 px-8 py-4 rounded-full hover:bg-emerald-800 transition-all duration-300 font-medium shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                  Book Consultation <ChevronRight size={20} />
                </button>
                <button className="border-2 border-emerald-900 text-emerald-900 px-8 py-4 rounded-full hover:bg-emerald-900 hover:text-stone-50 transition-all duration-300 font-medium">
                  View Services
                </button>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://placehold.co/800x800/e8f5e9/2d4a3e?text=Aroma+Medspa" 
                  alt="Aroma Medspa Interior" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-stone-50 p-6 rounded-2xl shadow-xl border border-stone-100">
                <div className="flex items-center gap-4">
                  <div className="bg-emerald-100 p-3 rounded-full">
                    <Star className="w-6 h-6 text-emerald-800 fill-emerald-800" />
                  </div>
                  <div>
                    <p className="font-bold text-emerald-950 text-lg">4.9/5</p>
                    <p className="text-sm text-stone-500">From 200+ Reviews</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            {...fadeInUp}
            className="text-center mb-16"
          >
            <span className="text-emerald-800 font-medium tracking-wider text-sm uppercase">Our Services</span>
            <h2 className="text-4xl lg:text-5xl font-serif text-emerald-950 mt-3 mb-4">Curated Treatments</h2>
            <p className="text-stone-600 max-w-2xl mx-auto text-lg">
              Each treatment is personalized to your unique needs, combining medical expertise with spa luxury.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-stone-100 hover:border-emerald-100"
              >
                <div className="bg-emerald-50 w-16 h-16 rounded-2xl flex items-center justify-center text-emerald-800 mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-serif text-emerald-950 mb-3">{service.title}</h3>
                <p className="text-stone-600 mb-4 leading-relaxed">{service.description}</p>
                <div className="flex items-center text-sm text-stone-500 pt-4 border-t border-stone-100">
                  <Clock className="w-4 h-4 mr-2" />
                  {service.duration}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="text-center mt-16"
          >
            <button className="bg-emerald-900 text-stone-50 px-8 py-4 rounded-full hover:bg-emerald-800 transition-all duration-300 font-medium shadow-lg hover:shadow-xl inline-flex items-center gap-2">
              View All Services <ChevronRight size={20} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 bg-emerald-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://placehold.co/1920x1080/1a4d3a/1a4d3a')] opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            {...fadeInUp}
            className="text-center mb-16"
          >
            <span className="text-emerald-200 font-medium tracking-wider text-sm uppercase">Testimonials</span>
            <h2 className="text-4xl lg:text-5xl font-serif text-stone-50 mt-3 mb-4">Client Experiences</h2>
            <p className="text-emerald-100 max-w-2xl mx-auto text-lg">
              Discover why our clients trust Aroma for their aesthetic journey.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-stone-50 rounded-2xl p-8 shadow-lg"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-stone-700 mb-6 italic leading-relaxed">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-800 font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-emerald-950">{testimonial.name}</p>
                    <p className="text-sm text-stone-500">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div 
              {...fadeInUp}
              className="space-y-8"
            >
              <div>
                <span className="text-emerald-800 font-medium tracking-wider text-sm uppercase">Get in Touch</span>
                <h2 className="text-4xl lg:text-5xl font-serif text-emerald-950 mt-3 mb-4">Begin Your Journey</h2>
                <p className="text-stone-600 text-lg leading-relaxed">
                  Schedule a consultation with our expert team. We'll create a personalized treatment plan tailored to your aesthetic goals.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-emerald-100 p-3 rounded-xl text-emerald-800">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald-950 mb-1">Visit Us</h4>
                    <p className="text-stone-600">123 Wellness Boulevard<br />Suite 400, Beverly Hills, CA 90210</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-emerald-100 p-3 rounded-xl text-emerald-800">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald-950 mb-1">Call Us</h4>
                    <p className="text-stone-600">(310) 555-0123<br />Mon-Fri: 9am - 7pm, Sat: 10am - 5pm</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-emerald-100 p-3 rounded-xl text-emerald-800">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald-950 mb-1">Email Us</h4>
                    <p className="text-stone-600">hello@aromamedspa.com</p>
                  </div>
                </div>
              </div>

              <div className="aspect-video rounded-2xl overflow-hidden shadow-xl">
                <img 
                  src="https://placehold.co/800x450/f0fdf4/2d4a3e?text=Location+Map" 
                  alt="Location" 
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-3xl p-8 lg:p-10 shadow-xl border border-stone-100"
            >
              <h3 className="text-2xl font-serif text-emerald-950 mb-6">Request a Consultation</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all duration-300 bg-stone-50"
                    placeholder="Jane Doe"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all duration-300 bg-stone-50"
                      placeholder="jane@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all duration-300 bg-stone-50"
                      placeholder="(310) 555-0123"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">Service Interest</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all duration-300 bg-stone-50"
                  >
                    <option value="">Select a service</option>
                    <option value="facial">Facial Rejuvenation</option>
                    <option value="injectables">Botox & Fillers</option>
                    <option value="body">Body Contouring</option>
                    <option value="laser">Laser Therapy</option>
                    <option value="other">Other / Consultation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="4"
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all duration-300 bg-stone-50 resize-none"
                    placeholder="Tell us about your aesthetic goals..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-900 text-stone-50 py-4 rounded-xl hover:bg-emerald-800 transition-all duration-300 font-medium shadow-lg hover:shadow-xl"
                >
                  Send Request
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-emerald-950 text-stone-300 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-2">
              <span className="text-3xl font-serif text-stone-50 tracking-wide mb-4 block">Aroma</span>
              <p className="text-stone-400 max-w-sm leading-relaxed">
                Where medical expertise meets spa luxury. Experience the art of aesthetic wellness in a serene, welcoming environment.
              </p>
              <div className="flex gap-4 mt-6">
                <a href="#" className="bg-emerald-900 p-2 rounded-full hover:bg-emerald-800 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="bg-emerald-900 p-2 rounded-full hover:bg-emerald-800 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-stone-50 font-bold mb-4">Quick Links</h4>
              <ul className="space-y-3">
                <li><a href="#" className="hover:text-stone-50 transition-colors">About Us</a></li>
                <li><a href="#services" className="hover:text-stone-50 transition-colors">Services</a></li>
                <li><a href="#" className="hover:text-stone-50 transition-colors">Our Team</a></li>
                <li><a href="#" className="hover:text-stone-50 transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-stone-50 transition-colors">Gift Cards</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-stone-50 font-bold mb-4">Legal</h4>
              <ul className="space-y-3">
                <li><a href="#" className="hover:text-stone-50 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-stone-50 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-stone-50 transition-colors">Cancellation Policy</a></li>
                <li><a href="#" className="hover:text-stone-50 transition-colors">HIPAA Notice</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-emerald-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-stone-500">&copy; 2024 Aroma Medspa. All rights reserved.</p>
            <p className="text-sm text-stone-500">Designed with care for your wellness journey.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}