import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Scale, 
  Users, 
  Heart, 
  Award, 
  ChevronRight, 
  Menu, 
  X,
  Quote,
  Baby,
  Gavel,
  FileText,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Αρχική', href: '#home' },
    { name: 'Υπηρεσίες', href: '#services' },
    { name: 'Φιλοσοφία', href: '#philosophy' },
    { name: 'Βιογραφικό', href: '#bio' },
    { name: 'Επικοινωνία', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex flex-col">
          <span className={`text-xl font-serif font-bold tracking-tight ${scrolled ? 'text-midnight-blue' : 'text-white'}`}>
            ΒΑΣΙΛΕΙΟΣ Σ. ΡΑΦΑΗΛΙΔΗΣ
          </span>
          <span className={`text-[10px] uppercase tracking-[0.2em] font-medium ${scrolled ? 'text-slate-gray' : 'text-slate-200'}`}>
            Δικηγόρος - Δικηγορικό Γραφείο
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-sm font-medium transition-colors hover:text-gold-accent ${scrolled ? 'text-midnight-blue' : 'text-white'}`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? (
            <X className={scrolled ? 'text-midnight-blue' : 'text-white'} />
          ) : (
            <Menu className={scrolled ? 'text-midnight-blue' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl py-6 flex flex-col items-center space-y-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-midnight-blue text-lg font-medium hover:text-gold-accent"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="tel:2310512378" 
              className="flex items-center space-x-2 bg-midnight-blue text-white px-6 py-3 rounded-full text-sm font-bold"
            >
              <Phone size={16} />
              <span>2310 512378</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden bg-midnight-blue">
      {/* Modern Minimalist Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(197,160,89,0.15),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.05),transparent_50%)]"></div>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }}></div>
      </div>

      <div className="relative z-10 section-padding text-white">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="inline-block px-4 py-1 border border-white/30 rounded-full text-xs uppercase tracking-widest mb-6 bg-white/10 backdrop-blur-sm">
            Από το 2005 στη Θεσσαλονίκη
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold leading-tight mb-8">
            Βασίλειος Σ. Ραφαηλίδης: 18+ Έτη Μάχιμης Δικηγορίας με Ήθος και Επιστημονική Αρτιότητα.
          </h1>
          <p className="text-lg md:text-xl text-slate-200 mb-10 font-light leading-relaxed">
            Εξειδικευμένη νομική υποστήριξη στο Οικογενειακό Δίκαιο, με απόλυτο σεβασμό στον άνθρωπο και προτεραιότητα στο μέλλον των παιδιών.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#contact" 
              className="bg-white text-midnight-blue px-8 py-4 rounded-sm font-bold text-center hover:bg-slate-100 transition-colors flex items-center justify-center space-x-2"
            >
              <span>Προγραμματισμός Ραντεβού</span>
              <ChevronRight size={18} />
            </a>
            <a 
              href="tel:2310512378" 
              className="border-2 border-white/50 text-white px-8 py-4 rounded-sm font-bold text-center hover:bg-white/10 transition-colors flex items-center justify-center space-x-2"
            >
              <Phone size={18} />
              <span>2310 512378</span>
            </a>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 hidden md:block"
      >
        <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent mx-auto"></div>
      </motion.div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: 'Διαζύγια & Χωρισμός',
      description: 'Συναινετικά και κατ\' αντιδικία διαζύγια με έμφαση στη διασφάλιση των δικαιωμάτων σας.',
      icon: <Scale className="text-gold-accent" size={32} />
    },
    {
      title: 'Επιμέλεια Τέκνων',
      description: 'Προτεραιότητα στο συμφέρον του παιδιού και στην ομαλή μετάβαση στη νέα πραγματικότητα.',
      icon: <Baby className="text-gold-accent" size={32} />
    },
    {
      title: 'Διατροφή & Επικοινωνία',
      description: 'Ρύθμιση οικονομικών υποχρεώσεων και προγράμματος επικοινωνίας με τα τέκνα.',
      icon: <Users className="text-gold-accent" size={32} />
    },
    {
      title: 'Περιουσιακές Διαφορές',
      description: 'Διευθέτηση αποκτημάτων και περιουσιακών ζητημάτων που προκύπτουν από το γάμο.',
      icon: <FileText className="text-gold-accent" size={32} />
    }
  ];

  return (
    <section id="services" className="bg-slate-50">
      <div className="section-padding">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-midnight-blue mb-4">Εξειδικευμένες Νομικές Υπηρεσίες</h2>
          <div className="w-20 h-1 bg-gold-accent mx-auto mb-6"></div>
          <p className="text-slate-gray max-w-2xl mx-auto">
            Παρέχουμε ολοκληρωμένη νομική υποστήριξη σε όλο το φάσμα του Οικογενειακού Δικαίου, συνδυάζοντας τη μάχιμη δικηγορία με την ευαισθησία.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className="modern-classic-card p-8 flex flex-col items-center text-center"
            >
              <div className="mb-6 p-4 bg-slate-50 rounded-full">
                {service.icon}
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">{service.title}</h3>
              <p className="text-slate-gray text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Philosophy = () => {
  return (
    <section id="philosophy" className="relative overflow-hidden">
      <div className="section-padding grid md:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop" 
            alt="Philosophy" 
            className="rounded-sm shadow-2xl relative z-10"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-gold-accent/10 -z-0"></div>
          <div className="absolute -top-6 -left-6 w-32 h-32 border-t-2 border-l-2 border-gold-accent -z-0"></div>
        </div>
        
        <div>
          <span className="text-gold-accent font-bold tracking-widest uppercase text-xs mb-4 block">Η Φιλοσοφία μας</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-midnight-blue mb-8">
            Το "Ήθος" ως θεμέλιο της νομικής επιστήμης.
          </h2>
          <div className="space-y-6 text-slate-gray leading-relaxed">
            <p>
              Η επίλυση των οικογενειακών διαφορών δεν είναι απλώς μια νομική διαδικασία. Είναι μια βαθιά ανθρώπινη στιγμή που απαιτεί λεπτούς χειρισμούς και απόλυτο σεβασμό στην προσωπικότητα των εμπλεκομένων.
            </p>
            <p className="font-medium italic border-l-4 border-gold-accent pl-6 py-2 bg-slate-50">
              "Η φιλοσοφία του γραφείου μας εστιάζει στην επίλυση των διαφορών με γνώμονα το συμφέρον της οικογένειας και, πρωτίστως, την ψυχική υγεία και το μέλλον των παιδιών."
            </p>
            <p>
              Πιστεύουμε ότι η "νίκη" στο δικαστήριο είναι ουσιαστική μόνο όταν συνοδεύεται από μια ομαλή μετάβαση της οικογένειας στη νέα της πραγματικότητα. Η καλή φήμη και ο σεβασμός μεταξύ συναδέλφων και δικαστικών αρχών είναι για εμάς το πολυτιμότερο κεφάλαιο.
            </p>
          </div>
          
          <div className="mt-10 grid grid-cols-2 gap-6">
            <div className="flex items-center space-x-3">
              <div className="bg-midnight-blue/5 p-2 rounded-full">
                <Award className="text-midnight-blue" size={20} />
              </div>
              <span className="text-sm font-bold">Επιστημονική Κατάρτιση</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="bg-midnight-blue/5 p-2 rounded-full">
                <Heart className="text-midnight-blue" size={20} />
              </div>
              <span className="text-sm font-bold">Ανθρωποκεντρική Προσέγγιση</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Bio = () => {
  return (
    <section id="bio" className="bg-midnight-blue text-white">
      <div className="section-padding flex flex-col md:flex-row gap-16 items-center">
        <div className="w-full md:w-1/3">
          <div className="aspect-[3/4] bg-white/5 border border-white/10 rounded-sm flex items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-gold-accent/20 to-transparent opacity-50"></div>
            <div className="relative z-10 flex flex-col items-center text-center p-8">
              <Scale size={80} className="text-gold-accent mb-6 opacity-80" strokeWidth={1} />
              <div className="text-xl font-serif font-bold tracking-tight text-white/90">Β. Σ. Ρ.</div>
              <div className="w-12 h-px bg-gold-accent/50 my-4"></div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-slate-400">Δικηγορικό Γραφείο</div>
            </div>
          </div>
        </div>
        
        <div className="w-full md:w-2/3">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-2">Βασίλειος Σ. Ραφαηλίδης</h2>
          <p className="text-gold-accent font-medium mb-8 tracking-wide">Δικηγόρος παρ' Αρείω Πάγω</p>
          
          <div className="space-y-6 text-slate-300 leading-relaxed font-light">
            <p>
              Με περισσότερα από 18 έτη μάχιμης δικηγορίας (από το 2005), ο Βασίλειος Ραφαηλίδης έχει αφιερώσει την καριέρα του στην υπεράσπιση των δικαιωμάτων των πολιτών, με ιδιαίτερη έμφαση στο Οικογενειακό Δίκαιο.
            </p>
            <p>
              Η επιστημονική του κατάρτιση σε συνδυασμό με την πολυετή εμπειρία στις δικαστικές αίθουσες, του επιτρέπουν να διαχειρίζεται σύνθετες υποθέσεις διαζυγίων, επιμέλειας και περιουσιακών διαφορών με στρατηγική σκέψη και αποτελεσματικότητα.
            </p>
            <p>
              Είναι μέλος του Δικηγορικού Συλλόγου Θεσσαλονίκης και συμμετέχει ενεργά σε συνέδρια και επιστημονικές ημερίδες, παραμένοντας πάντα στην αιχμή των νομικών εξελίξεων.
            </p>
          </div>
          
          <div className="mt-10 flex flex-wrap gap-4">
            <div className="bg-white/5 border border-white/10 px-6 py-4 rounded-sm">
              <div className="text-2xl font-serif font-bold text-gold-accent">18+</div>
              <div className="text-xs uppercase tracking-widest text-slate-400">Έτη Εμπειρίας</div>
            </div>
            <div className="bg-white/5 border border-white/10 px-6 py-4 rounded-sm">
              <div className="text-2xl font-serif font-bold text-gold-accent">1500+</div>
              <div className="text-xs uppercase tracking-widest text-slate-400">Υποθέσεις</div>
            </div>
            <div className="bg-white/5 border border-white/10 px-6 py-4 rounded-sm">
              <div className="text-2xl font-serif font-bold text-gold-accent">100%</div>
              <div className="text-xs uppercase tracking-widest text-slate-400">Αφοσίωση</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      text: "Εξαιρετικός επαγγελματίας με ήθος που σπανίζει στις μέρες μας. Με βοήθησε σε μια πολύ δύσκολη φάση της ζωής μου με απόλυτη ειλικρίνεια και επιστημονική επάρκεια.",
      author: "Μ. Κ.",
      role: "Πελάτης"
    },
    {
      text: "Ο κ. Ραφαηλίδης δεν είναι μόνο ένας ικανότατος δικηγόρος, αλλά ένας άνθρωπος που ακούει και καταλαβαίνει. Η προσέγγισή του στο θέμα της επιμέλειας των παιδιών μου ήταν υποδειγματική.",
      author: "Γ. Π.",
      role: "Πελάτης"
    },
    {
      text: "Συνεπής, σοβαρός και πάντα διαθέσιμος. Η γνώση του στο οικογενειακό δίκαιο είναι βαθιά και η στρατηγική του στις δικαστικές αίθουσες αποτελεσματική.",
      author: "Α. Σ.",
      role: "Πελάτης"
    }
  ];

  return (
    <section className="bg-slate-50">
      <div className="section-padding">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-midnight-blue mb-4">Μαρτυρίες Πελατών</h2>
          <div className="w-20 h-1 bg-gold-accent mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-10 rounded-sm shadow-sm relative"
            >
              <Quote className="absolute top-6 right-6 text-slate-100" size={48} />
              <div className="relative z-10">
                <p className="text-slate-gray italic mb-8 leading-relaxed">
                  "{review.text}"
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-midnight-blue rounded-full flex items-center justify-center text-white font-bold">
                    {review.author[0]}
                  </div>
                  <div>
                    <div className="font-bold text-midnight-blue">{review.author}</div>
                    <div className="text-xs text-slate-400 uppercase tracking-widest">{review.role}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact">
      <div className="section-padding grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-midnight-blue mb-8">Επικοινωνία</h2>
          <p className="text-slate-gray mb-10 leading-relaxed">
            Βρισκόμαστε στο κέντρο της Θεσσαλονίκης, έτοιμοι να σας ακούσουμε και να σας προσφέρουμε τις κατάλληλες νομικές συμβουλές.
          </p>
          
          <div className="space-y-8">
            <div className="flex items-start space-x-6">
              <div className="bg-midnight-blue p-4 rounded-sm text-white">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold text-midnight-blue mb-1">Διεύθυνση</h4>
                <p className="text-slate-gray">Πλατεία Δημοκρατίας 12, Θεσσαλονίκη (Κέντρο), Τ.Κ. 54626</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-6">
              <div className="bg-midnight-blue p-4 rounded-sm text-white">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-bold text-midnight-blue mb-1">Τηλέφωνο</h4>
                <a href="tel:2310512378" className="text-slate-gray hover:text-gold-accent transition-colors text-lg font-medium">2310 512378</a>
              </div>
            </div>
            
            <div className="flex items-start space-x-6">
              <div className="bg-midnight-blue p-4 rounded-sm text-white">
                <Clock size={24} />
              </div>
              <div>
                <h4 className="font-bold text-midnight-blue mb-1">Ώρες Λειτουργίας</h4>
                <p className="text-slate-gray">Δευτέρα - Παρασκευή: 09:00 - 21:00 (Κατόπιν ραντεβού)</p>
              </div>
            </div>
          </div>
          
          <div className="mt-12">
            <a 
              href="tel:2310512378" 
              className="inline-flex items-center space-x-3 bg-gold-accent text-white px-10 py-5 rounded-sm font-bold hover:bg-gold-accent/90 transition-all shadow-lg hover:shadow-xl w-full sm:w-auto justify-center"
            >
              <Phone size={20} />
              <span>Κλήση Τώρα</span>
            </a>
          </div>
        </div>
        
        <div className="h-[400px] lg:h-auto bg-slate-200 rounded-sm overflow-hidden shadow-inner relative">
          {/* Placeholder for Map */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3027.674064567285!2d22.9365553!3d40.6370447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14a83908f978059b%3A0x6000000000000000!2zzqDOu86xz4TOtc6vzrEgzpTOt868zr_Ous+BzrHPhM6vzrHPgiAxMiwgzpjOtc+Dz4POsc67zr_Ovc6vzrrOtyA1NDYgMjY!5e0!3m2!1sel!2sgr!4v1712470000000!5m2!1sel!2sgr" 
            className="w-full h-full border-0 grayscale contrast-125 opacity-80"
            allowFullScreen={true}
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-midnight-blue text-white py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
        <div className="flex flex-col items-center md:items-start">
          <span className="text-xl font-serif font-bold tracking-tight">ΒΑΣΙΛΕΙΟΣ Σ. ΡΑΦΑΗΛΙΔΗΣ</span>
          <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-slate-400">Δικηγόρος - Δικηγορικό Γραφείο</span>
        </div>
        
        <div className="text-slate-400 text-sm text-center md:text-right">
          <p>© {new Date().getFullYear()} Βασίλειος Σ. Ραφαηλίδης. Με επιφύλαξη παντός δικαιώματος.</p>
          <p className="mt-2">Σχεδιασμός με έμφαση στο Ήθος και την Επιστήμη.</p>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Philosophy />
        <Bio />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      
      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-6 right-6 z-40 md:hidden">
        <a 
          href="tel:2310512378" 
          className="bg-gold-accent text-white p-4 rounded-full shadow-2xl flex items-center justify-center animate-bounce"
        >
          <Phone size={24} />
        </a>
      </div>
    </div>
  );
}
