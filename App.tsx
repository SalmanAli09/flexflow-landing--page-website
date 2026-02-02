
import React, { useState, useEffect } from 'react';
import { FEATURES, PRICING_PLANS, FAQS } from './constants';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Scroll Reveal Effect
  useEffect(() => {
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-neonGreen/30 bg-darkBg text-offWhite overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 bg-neonGreen rounded-lg flex items-center justify-center neon-glow-green group-hover:rotate-12 transition-transform">
              <i className="fa-solid fa-bolt text-darkBg text-xl"></i>
            </div>
            <span className="text-2xl font-display font-bold tracking-tight">flex<span className="text-neonGreen">Flow</span></span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            <a href="#features" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Features</a>
            <a href="#problem" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">The Killer</a>
            <a href="#pricing" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Pricing</a>
            <a href="#faq" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">FAQ</a>
            <button className="bg-neonGreen text-darkBg px-6 py-2.5 rounded-full font-bold text-sm hover:scale-105 active:scale-95 transition-all neon-glow-green">
              Get Started
            </button>
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white text-2xl p-2">
            <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars-staggered'}`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden fixed inset-0 top-20 bg-darkBg/95 backdrop-blur-xl transition-all duration-300 ${isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}>
          <div className="p-8 flex flex-col gap-8 text-center">
            <a href="#features" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold">Features</a>
            <a href="#problem" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold">The Killer</a>
            <a href="#pricing" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold">Pricing</a>
            <a href="#faq" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold">FAQ</a>
            <button className="bg-neonGreen text-darkBg px-6 py-4 rounded-2xl font-bold text-xl mt-4 shadow-lg shadow-neonGreen/20">
              Get Started Free
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-48 pb-32 px-6 relative overflow-hidden">
        {/* Animated Background Gradients */}
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-neonGreen/10 rounded-full blur-[140px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-neonPurple/10 rounded-full blur-[140px] animate-pulse delay-700"></div>

        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] md:text-xs font-bold mb-8 tracking-[0.2em] uppercase reveal">
            <span className="flex h-2 w-2 rounded-full bg-neonGreen shadow-[0_0_8px_#00dc82]"></span>
            Built for the Future of Fitness in Pakistan
          </div>
          <h1 className="text-5xl md:text-8xl font-display font-extrabold leading-[1.05] mb-8 reveal max-w-5xl">
            Modernizing Gyms. <br />
            <span className="text-gradient">No Hardware Required.</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-2xl max-w-3xl mb-12 leading-relaxed reveal">
            Pakistan's first "On-Demand" Gym POS. Replace bulky biometric machines with AI Selfie Check-ins, JazzCash billing, and automated WhatsApp growth tools.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 reveal">
            <button className="bg-neonGreen text-darkBg px-12 py-5 rounded-full font-bold text-xl hover:neon-glow-green transition-all transform hover:-translate-y-1 active:scale-95 shadow-xl shadow-neonGreen/10">
              Launch Your Gym Free
            </button>
            <button className="bg-white/5 border border-white/10 px-12 py-5 rounded-full font-bold text-xl hover:bg-white/10 transition-all flex items-center justify-center gap-3 backdrop-blur-sm">
              <i className="fa-solid fa-circle-play text-neonPurple"></i> View System Demo
            </button>
          </div>
          
          <div className="mt-24 reveal opacity-60">
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] mb-10">Trusted by modern fitness centers across</p>
            <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 text-2xl font-display font-bold text-gray-400">
              <span className="hover:text-white transition-colors">LAHORE</span>
              <span className="hover:text-white transition-colors">KARACHI</span>
              <span className="hover:text-white transition-colors">ISLAMABAD</span>
              <span className="hover:text-white transition-colors">MULTAN</span>
            </div>
          </div>
        </div>
      </section>

      {/* Problem/Solution Section */}
      <section id="problem" className="py-32 px-6 bg-gradient-to-b from-darkBg to-black/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="reveal">
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">Stop wasting money <br />on <span className="text-neonPurple underline decoration-neonPurple/30 underline-offset-8">expensive hardware.</span></h2>
              <p className="text-gray-400 text-xl mb-10 leading-relaxed">
                Biometric machines cost Rs. 40,000+, require technical staff to fix, and fail often. flexFlow runs on the devices you already own.
              </p>
              <div className="space-y-6">
                {[
                  { title: "Selfie Check-ins", desc: "AI recognizes members instantly from their own phones.", icon: "fa-face-smile" },
                  { title: "JazzCash & EasyPaisa", desc: "Native integration for the Pakistani market. No credit cards needed.", icon: "fa-wallet" },
                  { title: "WhatsApp Drip", desc: "Automatically chase payments while you sleep.", icon: "fa-comments" }
                ].map((item, i) => (
                  <div key={i} className="flex gap-5 items-start">
                    <div className="w-12 h-12 shrink-0 rounded-2xl bg-neonPurple/10 border border-neonPurple/20 flex items-center justify-center">
                      <i className={`fa-solid ${item.icon} text-neonPurple text-xl`}></i>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white mb-1">{item.title}</h4>
                      <p className="text-gray-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative reveal">
              <div className="absolute inset-0 bg-neonPurple/10 blur-[120px] -z-10 rounded-full animate-pulse"></div>
              <div className="glass p-1 rounded-[3rem] border border-white/10 shadow-2xl">
                <div className="bg-cardBg rounded-[2.8rem] overflow-hidden p-8 md:p-12 border border-white/5">
                  <div className="flex justify-between items-center mb-8">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-neonPurple to-neonGreen p-[2px]">
                        <div className="w-full h-full rounded-full bg-cardBg flex items-center justify-center font-bold text-xl">MK</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold">M. Salman</div>
                        <div className="text-xs text-neonGreen font-bold flex items-center gap-1">
                          <i className="fa-solid fa-circle-check"></i> ACTIVE MEMBER
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-500 font-bold uppercase tracking-widest">Fees Due</div>
                      <div className="text-xl font-display font-black">Rs. 0.00</div>
                    </div>
                  </div>
                  
                  <div className="aspect-[4/5] rounded-3xl bg-black/40 border border-white/5 flex flex-col items-center justify-center relative group">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end justify-center pb-8 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-xs font-bold tracking-widest text-neonGreen">AI ANALYZING...</span>
                    </div>
                    <i className="fa-solid fa-user-astronaut text-7xl text-white/10 group-hover:scale-110 transition-transform duration-500"></i>
                    <div className="absolute top-4 right-4 bg-neonGreen/20 text-neonGreen text-[10px] px-2 py-1 rounded font-bold">VERIFIED</div>
                  </div>
                  
                  <div className="mt-10 grid grid-cols-2 gap-4">
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                      <div className="text-[10px] text-gray-500 font-bold mb-1 uppercase">Today's Session</div>
                      <div className="font-bold text-sm">Leg Day (Heavy)</div>
                    </div>
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                      <div className="text-[10px] text-gray-500 font-bold mb-1 uppercase">Next Renewal</div>
                      <div className="font-bold text-sm">12 Oct, 2024</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 reveal">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Built by Gym Owners, <br />for <span className="text-neonGreen">Growth.</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">We didn't just build a POS. We built a marketing powerhouse that helps you retain members and maximize profit.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURES.map((feature, idx) => (
              <div key={idx} className="glass p-10 rounded-[2.5rem] hover:border-neonGreen/40 transition-all group reveal border border-white/5 flex flex-col h-full">
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-neonGreen group-hover:text-darkBg transition-all duration-500 shadow-xl group-hover:shadow-neonGreen/20">
                  <i className={`${feature.icon} text-3xl`}></i>
                </div>
                <div className="text-[10px] font-black text-neonGreen uppercase tracking-[0.2em] mb-4 opacity-70">{feature.category}</div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-white transition-colors">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">{feature.description}</p>
                <div className="h-1 w-12 bg-white/10 group-hover:w-full group-hover:bg-neonGreen transition-all duration-500 rounded-full"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 px-6 relative">
        <div className="absolute inset-0 bg-neonPurple/5 blur-[150px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 reveal">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Simple, Fair <span className="text-neonPurple">Pricing.</span></h2>
            <p className="text-gray-400 text-lg">One monthly fee. No hidden setup costs. No transaction fees.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {PRICING_PLANS.map((plan, idx) => (
              <div key={idx} className={`glass p-12 rounded-[3rem] flex flex-col relative reveal border border-white/10 ${plan.highlight ? 'neon-glow-purple scale-105 z-10' : ''}`}>
                {plan.highlight && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-neonPurple text-white text-xs font-black px-6 py-2 rounded-full uppercase tracking-widest shadow-xl">
                    Most Popular
                  </div>
                )}
                <div className="mb-10 text-center md:text-left">
                  <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
                  <div className="flex items-baseline justify-center md:justify-start gap-2 mb-6">
                    <span className="text-5xl font-black font-display">{plan.price}</span>
                    <span className="text-gray-500 font-bold uppercase text-xs tracking-widest">/mo</span>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">{plan.description}</p>
                </div>
                <div className="space-y-5 mb-12 flex-grow">
                  {plan.features.map((feat, fidx) => (
                    <div key={fidx} className="flex items-start gap-4">
                      <div className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${plan.highlight ? 'bg-neonPurple shadow-[0_0_8px_#8b5cf6]' : 'bg-neonGreen shadow-[0_0_8px_#00dc82]'}`}></div>
                      <span className="text-sm font-medium text-gray-300">{feat}</span>
                    </div>
                  ))}
                </div>
                <button className={`w-full py-5 rounded-2xl font-bold text-lg transition-all transform active:scale-95 ${plan.highlight ? 'bg-neonPurple text-white shadow-xl shadow-neonPurple/20 hover:-translate-y-1' : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'}`}>
                  {plan.name === 'Enterprise' ? 'Custom Quote' : 'Start 14-Day Trial'}
                </button>
              </div>
            ))}
          </div>
          <div className="mt-16 text-center reveal">
            <p className="text-gray-500 font-medium">Looking for a custom solution for 10+ branches? <a href="#" className="text-neonPurple underline underline-offset-4 hover:text-white transition-colors">Talk to Enterprise Team</a></p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 reveal">
            <h2 className="text-4xl font-display font-bold mb-4">Common <span className="text-neonGreen">Questions.</span></h2>
          </div>
          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div key={idx} className="reveal glass rounded-2xl border border-white/5 overflow-hidden transition-all duration-500">
                <button 
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                >
                  <span className="text-lg font-bold">{faq.question}</span>
                  <i className={`fa-solid fa-chevron-down transition-transform duration-300 ${activeFaq === idx ? 'rotate-180 text-neonGreen' : 'text-gray-500'}`}></i>
                </button>
                <div className={`px-8 transition-all duration-300 ease-in-out ${activeFaq === idx ? 'max-h-96 py-6 opacity-100' : 'max-h-0 py-0 opacity-0 pointer-events-none'}`}>
                  <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-32 px-6 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neonGreen/5 rounded-full blur-[160px] -z-10 animate-pulse"></div>
        <div className="max-w-4xl mx-auto reveal">
          <h2 className="text-5xl md:text-7xl font-display font-black mb-8 leading-[1.1]">Join the <span className="text-gradient">Gym Revolution.</span></h2>
          <p className="text-gray-400 text-xl md:text-2xl mb-12">No credit card. No hardware. 14 days of full access to grow your gym business starting today.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button className="bg-neonGreen text-darkBg px-14 py-6 rounded-full font-black text-2xl hover:neon-glow-green transition-all transform hover:scale-105 active:scale-95 shadow-2xl shadow-neonGreen/20">
              CREATE FREE ACCOUNT
            </button>
          </div>
          <div className="mt-12 flex items-center justify-center gap-8 text-gray-500 font-bold uppercase tracking-widest text-[10px]">
            <span className="flex items-center gap-2"><i className="fa-solid fa-bolt-lightning text-neonGreen"></i> ZERO TRANSACTION FEES</span>
            <span className="flex items-center gap-2"><i className="fa-solid fa-bolt-lightning text-neonGreen"></i> 24/7 WHATSAPP SUPPORT</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-neonGreen rounded-lg flex items-center justify-center">
                <i className="fa-solid fa-bolt text-darkBg text-xl"></i>
              </div>
              <span className="text-2xl font-display font-bold">flexFlow</span>
            </div>
            <p className="text-gray-500 text-lg max-w-sm mb-10 leading-relaxed">
              Replacing legacy hardware with smart, on-demand SaaS for the modern Pakistani fitness industry.
            </p>
            <div className="flex gap-5">
              {['facebook', 'instagram', 'linkedin-in', 'twitter'].map((social, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-gray-400 hover:text-neonGreen hover:border-neonGreen/50 transition-all border border-white/5">
                  <i className={`fa-brands fa-${social} text-xl`}></i>
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Platform</h4>
            <ul className="space-y-5 text-gray-500 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">How it Works</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Hardware Alternatives</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing Plans</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API for Developers</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Support & Help</h4>
            <ul className="space-y-5 text-gray-500 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Migration Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-bold text-gray-600 tracking-widest">
          <p>© 2025 FLEXFLOW SYSTEMS (PVT) LTD.</p>
          <p>DESIGNED & BUILT WITH ❤️ FOR THE PAKISTANI FITNESS ECOSYSTEM</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
