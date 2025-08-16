import React, { useState, useEffect } from 'react';
import oilImage from '../images/oil.jpg';
import { Menu, X, Star, Leaf, Droplet, Heart, Users, Mail, Phone, MapPin } from 'lucide-react';

function App() {

  const [isScrolled, setIsScrolled] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const testimonials = [
    {
      name: "Priya Sharma",
      rating: 5,
      text: "This coconut hair oil has completely transformed my hair! It's softer, shinier, and my dandruff is completely gone. Highly recommended!",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      name: "Anita Patel",
      rating: 5,
      text: "I've been using this oil for 3 months and my hair growth has visibly increased. The natural ingredients make all the difference!",
      image: "https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      name: "Meera Reddy",
      rating: 5,
      text: "Love how this oil moisturizes my scalp without making it greasy. The aloe vera and neem combination works wonders!",
      image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150"
    }
  ];

  const benefits = [
    {
      icon: <Droplet className="w-8 h-8 text-emerald-600" />,
      title: "Deep Moisturization",
      description: "Penetrates deep into hair follicles to provide long-lasting moisture and prevent dryness."
    },
    {
      icon: <Leaf className="w-8 h-8 text-emerald-600" />,
      title: "Reduces Dandruff",
      description: "Natural antifungal properties of neem help eliminate dandruff and maintain scalp health."
    },
    {
      icon: <Heart className="w-8 h-8 text-emerald-600" />,
      title: "Promotes Growth",
      description: "Rich in vitamins and minerals that stimulate hair follicles for stronger, faster hair growth."
    },
    {
      icon: <Users className="w-8 h-8 text-emerald-600" />,
      title: "Suitable for All",
      description: "Gentle formula perfect for all hair types - dry, oily, curly, straight, or chemically treated."
    }
  ];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    message: '',
    file: null as File | null
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData(prev => ({
      ...prev,
      file
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const formDataToSend = new FormData();
    formDataToSend.append('name', formData.name);
    formDataToSend.append('email', formData.email);
    formDataToSend.append('phone', formData.phone);
    formDataToSend.append('address', formData.address);
    formDataToSend.append('message', formData.message);
    
    if (formData.file) {
      formDataToSend.append('file', formData.file);
    }

    try {
      const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        body: formDataToSend,
      });

      if (response.ok) {
        alert('Thank you! Your order has been submitted successfully. We will contact you soon!');
        setFormData({
          name: '',
          email: '',
          phone: '',
          address: '',
          message: '',
          file: null
        });
      } else {
        alert('There was an error submitting your order. Please try again.');
      }
    } catch (error) {
      alert('There was an error submitting your order. Please try again.');
    }
  };

  return (
  <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 font-sans">
      {/* Header */}
      <header className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-slate-900/95 backdrop-blur-xl shadow-2xl py-3 border-b border-emerald-500/30' : 'bg-transparent py-6'}`}>
        <nav className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-3 group cursor-pointer hover:scale-105 transition-all duration-300">
            <div className="p-2 bg-emerald-500 rounded-full group-hover:bg-emerald-400 transition-all duration-300 group-hover:scale-110 shadow-lg group-hover:shadow-emerald-500/50">
              <Leaf className="w-8 h-8 text-white" />
            </div>
            <span className="text-2xl font-extrabold tracking-wide font-poppins text-white group-hover:text-emerald-300 transition-all duration-300">NAMAH NATURALS</span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {[
              { name: 'Home', id: 'home' },
              { name: 'About', id: 'about' },
              { name: 'Benefits', id: 'benefits' },
              { name: 'Reviews', id: 'reviews' },
              { name: 'Contact', id: 'contact' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="relative text-lg font-semibold text-slate-300 hover:text-emerald-400 transition-all duration-300 group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-400 group-hover:w-full transition-all duration-300"></span>
              </button>
            ))}
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700">
        <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 animate-gradient-move"></div>
        <div className="absolute inset-0 w-full h-full bg-black bg-opacity-20"></div>
        <div className="relative z-10 w-full h-full flex flex-col justify-center items-center text-center text-white overflow-hidden" style={{minHeight: '100vh'}}>
          {/* Slogan - improved placement and style */}
          <div className="w-full flex flex-col items-center justify-center mb-10 mt-24 md:mt-32">
            <h2 className="text-4xl md:text-6xl font-extrabold font-poppins text-emerald-400 drop-shadow-xl text-center animate-fade-in-up leading-tight hover:text-emerald-300 transition-all duration-500">
              Nourish. Shine. Grow.
            </h2>
            <p className="mt-4 text-lg md:text-2xl text-slate-200 font-inter font-semibold text-center animate-slide-in-delay max-w-xl hover:text-emerald-200 transition-all duration-500">
              Experience the power of nature for beautiful, healthy hair.
            </p>
          </div>
          <div className="mb-12 animate-fade-in-delay-2 w-full flex justify-center items-center">
            <div className="relative flex justify-center items-center group" style={{minHeight:'400px'}}>
              {/* Parallax radial background glow */}
              <div className="absolute w-[420px] h-[420px] md:w-[560px] md:h-[560px] rounded-full bg-gradient-radial from-emerald-400/30 via-blue-400/20 to-transparent blur-3xl opacity-80 animate-parallax"></div>
              {/* Glassy border and shadow */}
              <div className="absolute w-[270px] h-[270px] md:w-[390px] md:h-[390px] rounded-full bg-white/20 backdrop-blur-xl border-4 border-emerald-400/60 shadow-2xl group-hover:border-emerald-300/80 transition-all duration-500"></div>
              {/* Animated sparkles */}
              <div className="absolute left-10 top-10 w-6 h-6 bg-emerald-300 rounded-full opacity-70 animate-sparkle group-hover:scale-150 transition-all duration-500"></div>
              <div className="absolute right-12 bottom-12 w-4 h-4 bg-blue-300 rounded-full opacity-60 animate-sparkle-delay group-hover:scale-150 transition-all duration-500"></div>
              {/* Floating bottle animation */}
              <img
                src={oilImage}
                alt="Premium Coconut Hair Oil"
                className="relative w-full max-w-[230px] md:max-w-[340px] aspect-square mx-auto rounded-full shadow-3xl border-8 border-emerald-400/80 group-hover:scale-110 group-hover:rotate-6 group-hover:border-emerald-300 transition-all duration-700 animate-float object-cover bg-white"
                style={{zIndex:2}}
              />
              {/* Floating label with drop shadow */}
              <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-blue-500 text-white px-5 py-2 rounded-full text-base font-extrabold shadow-2xl animate-bounce-in hover:scale-110 transition-all duration-300">100% Natural & Pure</span>
            </div>
          </div>
          <button
            onClick={() => window.open('https://www.amazon.in/dp/YOUR_PRODUCT_ID', '_blank')}
            className="mx-auto block bg-gradient-to-r from-emerald-500 via-emerald-600 to-blue-600 text-white px-12 py-6 rounded-full font-extrabold text-2xl shadow-2xl hover:shadow-emerald-500/60 hover:scale-105 active:scale-95 transition-all duration-300 border-none focus:outline-none focus:ring-4 focus:ring-emerald-400/50 tracking-wide drop-shadow-lg mb-16 relative overflow-hidden animate-bounce-in group"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-blue-500 opacity-0 group-hover:opacity-40 transition duration-700 animate-shimmer"></span>
            <span className="absolute inset-0 w-full h-full pointer-events-none group-hover:animate-ripple"></span>
            <span className="relative z-10 inline-block animate-pulse hover:scale-110 transition-all duration-300">Order Now</span>
          </button>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 hover:text-emerald-300 transition-all duration-300">
              Our Story
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-emerald-400 to-blue-400 mx-auto mb-6 hover:w-40 transition-all duration-500"></div>
            <p className="text-xl text-slate-200 max-w-3xl mx-auto hover:text-emerald-200 transition-all duration-300">
              From personal struggle to natural healing - the journey that birthed Namah Naturals
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/20">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-bold text-emerald-300 mb-4">
                "How My Broken Dreams Grew Back Stronger"
              </h3>
              <p className="text-lg text-slate-300 italic">
                — Naman Bothara, Founder of Namah Naturals
              </p>
            </div>

            <div className="space-y-8 text-slate-200">
              <div className="group">
                <h4 className="text-2xl font-bold text-emerald-300 mb-4 group-hover:text-emerald-200 transition-all duration-300">
                  The Dream That Almost Broke Me
                </h4>
                <p className="text-lg leading-relaxed group-hover:text-white transition-all duration-300">
                  After surviving COVID's isolation, I thought my biggest battle was over. When I got into VJTI Mumbai – Maharashtra's crown jewel of engineering – my family celebrated. But deep down? I was drowning.
                </p>
                <div className="mt-4 p-4 bg-slate-800/50 rounded-xl border-l-4 border-emerald-400 italic">
                  "Sitting in lecture halls, I'd watch complex equations fill the board – concepts that just wouldn't click for me. Nights blurred into frustrated study sessions, and I'd catch myself wondering: 'Why does everyone else get this? What's wrong with me?'"
                </div>
                <p className="text-lg leading-relaxed mt-4 group-hover:text-white transition-all duration-300">
                  Taking the drop year for finance felt like treason. Relatives whispered: "VJTI to chhod diya? Madness!" Society's stares became my shadow. Then came the sleepless nights, the panic attacks at 3 AM, and finally – my hair's rebellion.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                  <div className="text-center p-3 bg-red-500/20 rounded-lg border border-red-400/30">
                    <span className="text-red-400 text-2xl">✖</span>
                    <p className="text-sm text-red-300 mt-1">Clumps in shower</p>
                  </div>
                  <div className="text-center p-3 bg-red-500/20 rounded-lg border border-red-400/30">
                    <span className="text-red-400 text-2xl">✖</span>
                    <p className="text-sm text-red-300 mt-1">Dandruff snow</p>
                  </div>
                  <div className="text-center p-3 bg-red-500/20 rounded-lg border border-red-400/30">
                    <span className="text-red-400 text-2xl">✖</span>
                    <p className="text-sm text-red-300 mt-1">Thinning patches</p>
                  </div>
                  <div className="text-center p-3 bg-red-500/20 rounded-lg border border-red-400/30">
                    <span className="text-red-400 text-2xl">✖</span>
                    <p className="text-sm text-red-300 mt-1">Premature grays</p>
                  </div>
                </div>
              </div>

              <div className="group">
                <h4 className="text-2xl font-bold text-emerald-300 mb-4 group-hover:text-emerald-200 transition-all duration-300">
                  Midnight in My Mom's Kitchen
                </h4>
                <p className="text-lg leading-relaxed group-hover:text-white transition-all duration-300">
                  She crushed fresh neem leaves—bitter, green, smelling of wet soil after first rain. "Neem is fire," she said. "It burns away impurity." Then she split open a fat aloe vera stalk from her garden. Cold gel, like moonlight, oozed out. "Aloe is the moon," she whispered. "It cools the fire. Balances."
                </p>
                <p className="text-lg leading-relaxed mt-4 group-hover:text-white transition-all duration-300">
                  No shortcuts, No machines. Just her hands, the mortar, and patience.
                </p>
              </div>

              <div className="group">
                <h4 className="text-2xl font-bold text-emerald-300 mb-4 group-hover:text-emerald-200 transition-all duration-300">
                  The Transformation No Lab Could Replicate
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                  <div className="text-center p-3 bg-emerald-500/20 rounded-lg border border-emerald-400/30">
                    <span className="text-emerald-400 text-2xl">✅</span>
                    <p className="text-sm text-emerald-300 mt-1">Hairfall stopped</p>
                  </div>
                  <div className="text-center p-3 bg-emerald-500/20 rounded-lg border border-emerald-400/30">
                    <span className="text-emerald-400 text-2xl">✅</span>
                    <p className="text-sm text-emerald-300 mt-1">Scalp healed</p>
                  </div>
                  <div className="text-center p-3 bg-emerald-500/20 rounded-lg border border-emerald-400/30">
                    <span className="text-emerald-400 text-2xl">✅</span>
                    <p className="text-sm text-emerald-300 mt-1">New hair grew</p>
                  </div>
                  <div className="text-center p-3 bg-emerald-500/20 rounded-lg border border-emerald-400/30">
                    <span className="text-emerald-400 text-2xl">✅</span>
                    <p className="text-sm text-emerald-300 mt-1">Grays darkened</p>
                  </div>
                </div>
                <p className="text-lg leading-relaxed mt-6 group-hover:text-white transition-all duration-300">
                  Friends asked: "New serum? Expensive clinic?" I smiled: "Just my mom's garden."
                </p>
              </div>

              <div className="text-center p-6 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 rounded-2xl border border-emerald-400/30">
                <p className="text-2xl md:text-3xl font-bold text-emerald-300 italic mb-4">
                  "Your hair fell when the world crushed you.<br/>
                  Let it grow back, wild, black, unapologetic.<br/>
                  That's the Namah way."
                </p>
                <p className="text-lg text-slate-300">
                  — Naman Bothara<br/>
                  <span className="text-emerald-400">Founder | VJTI Dropout | Mental Health Warrior</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
        {/* Product Features & Benefits and Ingredients Section */}
        <section className="py-20 bg-gradient-to-br from-slate-50 via-emerald-50 to-blue-50">
          <div className="max-w-7xl mx-auto px-6">
            {/* Section Header */}
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-6 hover:text-emerald-700 transition-all duration-300">
                Product Features & Ingredients
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-emerald-500 to-blue-500 mx-auto mb-6 hover:w-40 transition-all duration-500"></div>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto hover:text-slate-700 transition-all duration-300">
                Discover the natural power behind our premium hair oil formulation
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* Features & Benefits */}
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl md:text-3xl font-bold text-emerald-800 mb-4 hover:text-emerald-700 transition-all duration-300">
                    ✨ Key Benefits
                  </h3>
                  <div className="w-20 h-0.5 bg-emerald-400 mx-auto"></div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {benefits.map((benefit, idx) => (
                    <div key={idx} className="group relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-2xl blur opacity-0 group-hover:opacity-20 transition-all duration-500"></div>
                      <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl p-6 border border-emerald-100 hover:border-emerald-300 transition-all duration-500 hover:scale-105 hover:-translate-y-2">
                        <div className="mb-4 flex justify-center">
                          <div className="p-3 bg-gradient-to-br from-emerald-100 to-blue-100 rounded-full group-hover:from-emerald-200 group-hover:to-blue-200 transition-all duration-300">
                            <div className="text-emerald-600 group-hover:text-emerald-700 transition-all duration-300">
                              {benefit.icon}
                            </div>
                          </div>
                        </div>
                        <h4 className="text-lg font-bold text-emerald-800 mb-3 group-hover:text-emerald-700 transition-all duration-300 text-center">
                          {benefit.title}
                        </h4>
                        <p className="text-slate-600 text-sm group-hover:text-slate-700 transition-all duration-300 text-center leading-relaxed">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ingredients */}
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl md:text-3xl font-bold text-emerald-800 mb-4 hover:text-emerald-700 transition-all duration-300">
                    🌿 Natural Ingredients
                  </h3>
                  <div className="w-20 h-0.5 bg-emerald-400 mx-auto"></div>
                </div>
                
                <div className="space-y-6">
                  <div className="group relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-2xl blur opacity-0 group-hover:opacity-20 transition-all duration-500"></div>
                    <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl p-6 border border-emerald-100 hover:border-emerald-300 transition-all duration-500 hover:scale-105 hover:-translate-y-2">
                      <div className="flex items-center space-x-4">
                        <div className="flex-shrink-0">
                          <img 
                            src="https://images.pexels.com/photos/357756/pexels-photo-357756.jpeg?auto=compress&w=150" 
                            alt="Coconut Oil" 
                            className="w-20 h-20 rounded-full shadow-lg object-cover group-hover:scale-110 transition-transform duration-300 border-4 border-emerald-100 group-hover:border-emerald-300" 
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xl font-bold text-emerald-800 mb-2 group-hover:text-emerald-700 transition-all duration-300">
                            Coconut Oil
                          </h4>
                          <p className="text-slate-600 group-hover:text-slate-700 transition-all duration-300 leading-relaxed">
                            Coldpressed for maximum nutrients and natural goodness.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="group relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-2xl blur opacity-0 group-hover:opacity-20 transition-all duration-500"></div>
                    <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl p-6 border border-emerald-100 hover:border-emerald-300 transition-all duration-500 hover:scale-105 hover:-translate-y-2">
                      <div className="flex items-center space-x-4">
                        <div className="flex-shrink-0">
                          <img 
                            src="https://images.pexels.com/photos/678414/pexels-photo-678414.jpeg?auto=compress&w=150" 
                            alt="Aloe Vera" 
                            className="w-20 h-20 rounded-full shadow-lg object-cover group-hover:scale-110 transition-transform duration-300 border-4 border-emerald-100 group-hover:border-emerald-300" 
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xl font-bold text-emerald-800 mb-2 group-hover:text-emerald-700 transition-all duration-300">
                            Aloe Vera
                          </h4>
                          <p className="text-slate-600 group-hover:text-slate-700 transition-all duration-300 leading-relaxed">
                            Deep moisturization and soothing properties for healthy scalp.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="group relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-2xl blur opacity-0 group-hover:opacity-20 transition-all duration-500"></div>
                    <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl p-6 border border-emerald-100 hover:border-emerald-300 transition-all duration-500 hover:scale-105 hover:-translate-y-2">
                      <div className="flex items-center space-x-4">
                        <div className="flex-shrink-0">
                          <img 
                            src="https://images.pexels.com/photos/461382/pexels-photo-461382.jpeg?auto=compress&w=150" 
                            alt="Neem" 
                            className="w-20 h-20 rounded-full shadow-lg object-cover group-hover:scale-110 transition-transform duration-300 border-4 border-emerald-100 group-hover:border-emerald-300" 
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xl font-bold text-emerald-800 mb-2 group-hover:text-emerald-700 transition-all duration-300">
                            Neem
                          </h4>
                          <p className="text-slate-600 group-hover:text-slate-700 transition-all duration-300 leading-relaxed">
                            Natural antifungal and antibacterial properties for scalp health.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
                        </div>
          </div>
        </section>

        {/* Company Commitment Section */}
        <section className="py-20 bg-gradient-to-br from-white to-slate-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6 hover:text-emerald-700 transition-all duration-300">
                Our Commitment to Nature
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-emerald-500 to-blue-500 mx-auto mb-6 hover:w-40 transition-all duration-500"></div>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto hover:text-slate-700 transition-all duration-300">
                Every batch crafted with the same love and care as Maa's kitchen
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="group">
                  <h3 className="text-2xl font-bold text-emerald-800 mb-4 group-hover:text-emerald-700 transition-all duration-300 flex items-center">
                    <span className="text-3xl mr-3">✨</span>
                    Wild-Harvested Neem
                  </h3>
                  <p className="text-lg text-slate-600 group-hover:text-slate-700 transition-all duration-300">
                    Nature's antibiotic, carefully harvested and processed to maintain its potent antifungal and antibacterial properties.
                  </p>
                </div>

                <div className="group">
                  <h3 className="text-2xl font-bold text-emerald-800 mb-4 group-hover:text-emerald-700 transition-all duration-300 flex items-center">
                    <span className="text-3xl mr-3">🌿</span>
                    Hand-Filleted Aloe Vera
                  </h3>
                  <p className="text-lg text-slate-600 group-hover:text-slate-700 transition-all duration-300">
                    Scalp's natural cool compress, manually extracted to preserve all healing and moisturizing benefits.
                  </p>
                </div>

                <div className="group">
                  <h3 className="text-2xl font-bold text-emerald-800 mb-4 group-hover:text-emerald-700 transition-all duration-300 flex items-center">
                    <span className="text-3xl mr-3">🔄</span>
                    Small Batches, Hand-Stirred
                  </h3>
                  <p className="text-lg text-slate-600 group-hover:text-slate-700 transition-all duration-300">
                    Every batch is carefully crafted in small quantities, hand-stirred with patience and love, just like Maa taught.
                  </p>
                </div>

                <div className="group">
                  <h3 className="text-2xl font-bold text-emerald-800 mb-4 group-hover:text-emerald-700 transition-all duration-300 flex items-center">
                    <span className="text-3xl mr-3">❌</span>
                    Zero Compromise
                  </h3>
                  <p className="text-lg text-slate-600 group-hover:text-slate-700 transition-all duration-300">
                    No mineral oils, no shortcuts, no compromise. Only pure, natural ingredients that nature intended.
                  </p>
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-emerald-100 to-blue-100 rounded-3xl p-8 border border-emerald-200">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-emerald-800 mb-6">
                      Why This Journey Birthed Namah Naturals
                    </h3>
                    <p className="text-lg text-slate-700 mb-6 italic">
                      "Stress doesn't just live in minds – It bleeds into scalps. And healing requires Nature's honesty, not chemicals' lies."
                    </p>
                    <p className="text-lg text-slate-700">
                      When dandruff shampoos and hair clinics scammed our neighbors, when friends whispered about "chemical burns" from cheap oils, I knew we all needed her remedy. So I created Namah Naturals.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="py-20 bg-gradient-to-b from-slate-100 to-white">
  <div className="w-full max-w-6xl mx-auto px-4 md:px-10 animate-fade-in-up">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4 hover:text-emerald-700 transition-all duration-300">
                About Our Premium Hair Oil
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-blue-500 mx-auto mb-6 hover:w-32 transition-all duration-500"></div>
              <p className="text-lg text-slate-600 max-w-3xl mx-auto hover:text-slate-700 transition-all duration-300">
                Our coldpressed coconut hair oil is carefully crafted using traditional methods to preserve all natural nutrients and benefits.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 border-l-4 border-l-emerald-500 hover:border-l-emerald-400">
                  <h3 className="text-xl font-semibold text-emerald-800 mb-3 hover:text-emerald-600 transition-all duration-300">Coldpressed Coconut Oil</h3>
                  <p className="text-slate-600 hover:text-slate-700 transition-all duration-300">
                    Extracted using traditional cold-pressing methods to retain maximum nutrients, vitamins, and natural goodness.
                  </p>
                </div>
                
                <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 border-l-4 border-l-emerald-500 hover:border-l-emerald-400">
                  <h3 className="text-xl font-semibold text-emerald-800 mb-3 hover:text-emerald-600 transition-all duration-300">Enriched with Aloe Vera</h3>
                  <p className="text-slate-600 hover:text-slate-700 transition-all duration-300">
                    Natural aloe vera extracts provide deep moisturization and soothing properties for healthy scalp.
                  </p>
                </div>
                
                <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 border-l-4 border-l-emerald-500 hover:border-l-emerald-400">
                  <h3 className="text-xl font-semibold text-emerald-800 mb-3 hover:text-emerald-600 transition-all duration-300">Enhanced with Neem</h3>
                  <p className="text-slate-600 hover:text-slate-700 transition-all duration-300">
                    Neem's natural antifungal and antibacterial properties help maintain scalp health and prevent dandruff.
                  </p>
                </div>
              </div>

              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/6621280/pexels-photo-6621280.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Natural ingredients"
                  className="w-full rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-600/20 to-transparent rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Success Story Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 to-blue-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6 hover:text-emerald-700 transition-all duration-300">
              Real Results, Real Stories
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-emerald-500 to-blue-500 mx-auto mb-6 hover:w-40 transition-all duration-500"></div>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto hover:text-slate-700 transition-all duration-300">
              Discover how Namah Naturals transformed lives, one scalp at a time
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-emerald-100 hover:border-emerald-200 transition-all duration-500">
            <div className="text-center mb-8">
              <h3 className="text-3xl md:text-4xl font-bold text-emerald-800 mb-4">
                "Namah Naturals Hair Oil: The Secret to Strong, Healthy Hair"
              </h3>
            </div>

            <div className="space-y-8">
              <div className="group">
                <h4 className="text-2xl font-bold text-slate-800 mb-4 group-hover:text-emerald-700 transition-all duration-300 flex items-center">
                  <span className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-sm">🔥</span>
                  </span>
                  The Struggle
                </h4>
                <p className="text-lg text-slate-600 leading-relaxed group-hover:text-slate-700 transition-all duration-300">
                  Darshan battled relentless hair thinning, flaky scalp, stubborn dandruff, and premature graying—feeling defeated despite trying countless products.
                </p>
              </div>

              <div className="group">
                <h4 className="text-2xl font-bold text-slate-800 mb-4 group-hover:text-emerald-700 transition-all duration-300 flex items-center">
                  <span className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-sm">🔍</span>
                  </span>
                  The Discovery
                </h4>
                <p className="text-lg text-slate-600 leading-relaxed group-hover:text-slate-700 transition-all duration-300">
                  We recommended Namah Naturals Hair Oil—a pure, chemical-free solution. Skeptical but hopeful, Darshan tried it. The oil absorbed quickly with a refreshing herbal scent, unlike greasy alternatives.
                </p>
              </div>

              <div className="group">
                <h4 className="text-2xl font-bold text-slate-800 mb-4 group-hover:text-emerald-700 transition-all duration-300 flex items-center">
                  <span className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-sm">✨</span>
                  </span>
                  The Transformation
                </h4>
                <p className="text-lg text-slate-600 mb-4 group-hover:text-slate-700 transition-all duration-300">
                  Within weeks:
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="text-center p-3 bg-emerald-100 rounded-lg border border-emerald-200">
                    <span className="text-emerald-600 text-2xl">✅</span>
                    <p className="text-sm text-emerald-700 mt-1">Hairfall reduced drastically</p>
                  </div>
                  <div className="text-center p-3 bg-emerald-100 rounded-lg border border-emerald-200">
                    <span className="text-emerald-600 text-2xl">✅</span>
                    <p className="text-sm text-emerald-700 mt-1">Dandruff vanished</p>
                  </div>
                  <div className="text-center p-3 bg-emerald-100 rounded-lg border border-emerald-200">
                    <span className="text-emerald-600 text-2xl">✅</span>
                    <p className="text-sm text-emerald-700 mt-1">New hair sprouted thicker</p>
                  </div>
                  <div className="text-center p-3 bg-emerald-100 rounded-lg border border-emerald-200">
                    <span className="text-emerald-600 text-2xl">✅</span>
                    <p className="text-sm text-emerald-700 mt-1">Dramatic density boost</p>
                  </div>
                </div>
                <p className="text-lg text-slate-600 italic group-hover:text-slate-700 transition-all duration-300">
                  His barber even noticed the dramatic density boost!
                </p>
              </div>

              <div className="group">
                <h4 className="text-2xl font-bold text-slate-800 mb-4 group-hover:text-emerald-700 transition-all duration-300 flex items-center">
                  <span className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-sm">💎</span>
                  </span>
                  The Promise
                </h4>
                <p className="text-lg text-slate-600 leading-relaxed group-hover:text-slate-700 transition-all duration-300">
                  Namah Naturals delivered no-compromise, natural care—restoring Darshan's confidence and ending his battle with hair woes.
                </p>
                <div className="mt-6 p-6 bg-gradient-to-r from-emerald-100 to-blue-100 rounded-2xl border border-emerald-200">
                  <p className="text-2xl font-bold text-emerald-800 text-center italic">
                    "No more hiding. Just healthier, stronger hair."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 bg-gradient-to-b from-white to-slate-50">
  <div className="w-full max-w-6xl mx-auto px-4 md:px-10 animate-fade-in-up">
          <div className="max-w-6xl mx-auto">


            {/* Why Namah Naturals Section */}
            <div className="text-center mb-16 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-3xl p-8 md:p-12 border border-emerald-200 hover:border-emerald-300 transition-all duration-500 hover:shadow-2xl">
              <h3 className="text-2xl md:text-3xl font-bold text-emerald-800 mb-6 hover:text-emerald-700 transition-all duration-300">
                Why Namah Naturals?
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 text-left">
                    <div className="flex-shrink-0 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center group-hover:bg-emerald-400 transition-all duration-300">
                      <span className="text-white font-bold text-lg">✔</span>
                    </div>
                    <span className="text-slate-700 font-semibold text-lg">Reduces Hairfall</span>
                  </div>
                  <p className="text-slate-600 ml-11 text-left">Strengthens roots, reduces breakage.</p>
                  
                  <div className="flex items-center space-x-3 text-left">
                    <div className="flex-shrink-0 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center group-hover:bg-emerald-400 transition-all duration-300">
                      <span className="text-white font-bold text-lg">✔</span>
                    </div>
                    <span className="text-slate-700 font-semibold text-lg">Prevents Dandruff</span>
                  </div>
                  <p className="text-slate-600 ml-11 text-left">Soothes and hydrates the scalp.</p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 text-left">
                    <div className="flex-shrink-0 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center group-hover:bg-emerald-400 transition-all duration-300">
                      <span className="text-white font-bold text-lg">✔</span>
                    </div>
                    <span className="text-slate-700 font-semibold text-lg">Boosts Growth</span>
                  </div>
                  <p className="text-slate-600 ml-11 text-left">Revives weak follicles.</p>
                  
                  <div className="flex items-center space-x-3 text-left">
                    <div className="flex-shrink-0 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center group-hover:bg-emerald-400 transition-all duration-300">
                      <span className="text-white font-bold text-lg">✔</span>
                    </div>
                    <span className="text-slate-700 font-semibold text-lg">Suitable for All</span>
                  </div>
                  <p className="text-slate-600 ml-11 text-left">Perfect for all hair types.</p>
                  
                  <div className="flex items-center space-x-3 text-left">
                    <div className="flex-shrink-0 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center group-hover:bg-emerald-400 transition-all duration-300">
                      <span className="text-white font-bold text-lg">✔</span>
                    </div>
                    <span className="text-slate-700 font-semibold text-lg">Prevents Graying</span>
                  </div>
                  <p className="text-slate-600 ml-11 text-left">Keeps hair naturally dark and vibrant.</p>
                </div>
              </div>
              
              <div className="border-t border-emerald-200 pt-6">
                <p className="text-xl md:text-2xl font-bold text-emerald-700 mb-2 hover:text-emerald-600 transition-all duration-300">
                  Because Great Hair Starts with Nature's Best.
                </p>
                <span className="text-3xl">🌿</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="text-center p-6 rounded-2xl bg-gradient-to-br from-emerald-50 to-blue-50 hover:from-emerald-100 hover:to-blue-100 shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 border border-emerald-200 hover:border-emerald-300"
                >
                  <div className="mb-4 flex justify-center">
                    <div className="p-4 bg-white rounded-full shadow-md hover:scale-110 transition-all duration-300">
                      {benefit.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-emerald-800 mb-3 hover:text-emerald-600 transition-all duration-300">
                    {benefit.title}
                  </h3>
                  <p className="text-slate-600 text-sm hover:text-slate-700 transition-all duration-300">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 bg-gradient-to-b from-slate-50 to-emerald-50">
  <div className="w-full max-w-4xl mx-auto px-4 md:px-10 animate-fade-in-up">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4 hover:text-emerald-700 transition-all duration-300">
                What Our Customers Say
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-blue-500 mx-auto mb-6 hover:w-32 transition-all duration-500"></div>
              <p className="text-lg text-slate-600 hover:text-slate-700 transition-all duration-300">
                Join thousands of satisfied customers who have transformed their hair naturally.
              </p>
            </div>

            <div className="relative bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <div className="text-center">
                <img
                  src={testimonials[currentTestimonial].image}
                  alt={testimonials[currentTestimonial].name}
                  className="w-20 h-20 rounded-full mx-auto mb-6 border-4 border-emerald-100"
                />
                
                <div className="flex justify-center mb-4">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-lg text-gray-600 mb-6 italic">
                  "{testimonials[currentTestimonial].text}"
                </p>
                
                <h4 className="text-xl font-semibold text-emerald-800">
                  {testimonials[currentTestimonial].name}
                </h4>
              </div>

              {/* Testimonial Navigation */}
              <div className="flex justify-center mt-8 space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                      index === currentTestimonial ? 'bg-emerald-500' : 'bg-emerald-200'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact/Order Form Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-slate-800 to-slate-900">
  <div className="w-full max-w-4xl mx-auto px-4 md:px-10 animate-fade-in-up">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 hover:text-emerald-300 transition-all duration-300">
                Order Your Premium Hair Oil
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-blue-400 mx-auto mb-6 hover:w-32 transition-all duration-500"></div>
              <p className="text-lg text-slate-200 hover:text-emerald-200 transition-all duration-300">
                Fill out the form below and we'll contact you to confirm your order and delivery details.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-colors duration-200"
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-colors duration-200"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
        {/* Product Features & Benefits Section */}
        {/* Features & Ingredients Unified Section */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-colors duration-200"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="file" className="block text-sm font-medium text-gray-700 mb-2">
                      Upload Hair Image (Optional)
                    </label>
                    <input
                      type="file"
                      id="file"
                      name="file"
                      onChange={handleFileChange}
                      accept="image/*"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-colors duration-200"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                    Delivery Address *
                  </label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-colors duration-200"
                    placeholder="Enter your complete address"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Message (Optional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-colors duration-200"
                    placeholder="Any specific requirements or questions?"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-emerald-500 to-blue-600 text-white px-8 py-4 rounded-lg font-bold text-lg shadow-lg hover:shadow-xl hover:from-emerald-600 hover:to-blue-700 transform hover:-translate-y-1 hover:scale-105 transition-all duration-300 border border-emerald-400/30 hover:border-emerald-300/50"
                >
                  Submit Order
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Results Gallery Section */}
      <section className="py-10 bg-gradient-to-br from-emerald-50 via-yellow-50 to-white">
        <div className="max-w-5xl mx-auto px-2 md:px-4">
          <h2 className="text-2xl md:text-4xl font-extrabold text-emerald-700 mb-8 text-center drop-shadow-lg animate-fade-in">Results Gallery</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Card 1 - Full Image Gallery */}
            <div className="bg-white rounded-xl shadow-lg p-0 flex flex-col items-center group hover:scale-105 transition-all duration-500 animate-fade-in">
              <img src="/images/men.jpg" alt="Result 1" className="w-full h-64 md:h-96 object-cover rounded-t-xl border-4 border-emerald-200 group-hover:shadow-2xl transition-all duration-500 bg-white" />
            </div>
            {/* Card 2 */}
            <div className="bg-white rounded-xl shadow-lg p-0 flex flex-col items-center group hover:scale-105 transition-all duration-500 animate-fade-in">
              <img src="/images/women.jpg" alt="Result 2" className="w-full h-64 md:h-96 object-cover rounded-t-xl border-4 border-emerald-200 group-hover:shadow-2xl transition-all duration-500 bg-white" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
  <div className="w-full max-w-6xl mx-auto px-4 md:px-10 animate-fade-in-up">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center space-x-2 mb-4 group cursor-pointer">
                  <div className="p-2 bg-emerald-500 rounded-full group-hover:bg-emerald-400 transition-all duration-300">
                    <Leaf className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-xl font-bold group-hover:text-emerald-300 transition-all duration-300">NAMAH NATURALS</span>
                </div>
                <p className="text-slate-300 mb-4 hover:text-emerald-200 transition-all duration-300">
                  Premium coldpressed coconut hair oil for natural hair care and nourishment.
                </p>
                <div className="flex space-x-4">
                  <a href="#" className="text-slate-300 hover:text-emerald-400 transition-all duration-300 hover:scale-110 inline-block">
                    Facebook
                  </a>
                  <a href="#" className="text-slate-300 hover:text-emerald-400 transition-all duration-300 hover:scale-110 inline-block">
                    Instagram
                  </a>
                  <a href="#" className="text-slate-300 hover:text-emerald-400 transition-all duration-300 hover:scale-110 inline-block">
                    Twitter
                  </a>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold mb-4 text-emerald-300">Contact Info</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 group">
                    <div className="p-1 bg-emerald-500 rounded-full group-hover:bg-emerald-400 transition-all duration-300">
                      <Phone className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-slate-300 group-hover:text-emerald-200 transition-all duration-300">+91 98765 43210</span>
                  </div>
                  <div className="flex items-center space-x-3 group">
                    <div className="p-1 bg-emerald-500 rounded-full group-hover:bg-emerald-400 transition-all duration-300">
                      <Mail className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-slate-300 group-hover:text-emerald-200 transition-all duration-300">info@naturalshairoil.com</span>
                  </div>
                  <div className="flex items-center space-x-3 group">
                    <div className="p-1 bg-emerald-500 rounded-full group-hover:bg-emerald-400 transition-all duration-300">
                      <MapPin className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-slate-300 group-hover:text-emerald-200 transition-all duration-300">Mumbai, Maharashtra, India</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold mb-4 text-emerald-300">Quick Links</h4>
                <div className="space-y-2">
                  {['Home', 'About', 'Benefits', 'Reviews', 'Contact'].map((item) => (
                    <button
                      key={item}
                      onClick={() => scrollToSection(item.toLowerCase())}
                      className="block text-slate-300 hover:text-emerald-400 transition-all duration-300 hover:translate-x-1 transform"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-slate-700 mt-8 pt-8 text-center">
              <p className="text-slate-300 hover:text-emerald-200 transition-all duration-300">
                © 2024 Naturals Coldpressed Coconut Hair Oil. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;