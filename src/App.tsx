import { motion, useSpring, useMotionValue, useTransform } from "motion/react";
import { Menu, ArrowUpRight, Languages, Share2, Home, Briefcase, Sparkles, Mail } from "lucide-react";
import { useEffect } from "react";
import MouseTracker from "./components/MouseTracker";

const projects = [
  {
    id: "01",
    tag: "Digital Ecosystem",
    title: "CYBER_PHONICS",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA89dQJBqeZMy_U3NIF14dZmhYJRC0hNVQN3-YeFucvv72Eb7mwAZjerHp63rLcDykeltiZSpHEFJqEYxiLY668fdEc8IT6kwxG3BMpbcq9BSpKY-XXDZyJL5a1NzjFETUtlVRjMq_nMiB4Knz7tQkilt9urPRNtPOsHdoJmLxX1OzzioC_ighsKsMb6TLJJCe24eRj9EOVU5PD8dOmNzCCcge1imElY1krnNs8QgFf8oTsid0jAzU7xfLC8YOvm6F1p3CtaAuPeKGa"
  },
  {
    id: "02",
    tag: "Brand Identity",
    title: "BRUTAL_MONO",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD96lAtLgLjcrKYEZtPR7GgtRyT3rm_PW_2LkLkvLKr-4zT8gwrojdD8A3HguSz2a4OFNvKRBu0wsUSUu62_XdlNH6nZSAWkhr26e2rSFZlnAIrgYQtQZjUmXLhZMRIwZfclp6zBez3SdvBSNcUsqyPvpDT0vv9Bm-c7UVl0XEYrEG2PcDsnp-Z1aclxQwKusH2X3LqOVbJgF8zlLUuowt1FZ6ObKBnWMOapyYsJk3Qg-BlVzpVqMZyjJ5bu9wSB0XyR-FJfjZWW_V-",
    offset: true
  },
  {
    id: "03",
    tag: "Generative Art",
    title: "KINETIC_FLUX",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCIqAQniHXVzJ5snXLZw_LH_thjqBcCl99gDlSHaBoRSjSvFPHlT14b1R0yrdrSnaUynonunNbsEoBK5avwv7XuylpWG2c76MHDx1IhStky3OD1gN9WNZEaBD7ihX0HAqZuoO_iN6OyrVYEYF8BIcikA4ai3v5fhfVcPuB-gOzLMrto7ipwBwDK9Lvb4ptPjrjWqu0pR3OfweuyvRGYudJ7sKOStGoPcX1yRosv6LvDV9LX4TeA2S0r6IkP6u0nPyKucZTd_4Mz-SpH"
  },
  {
    id: "04",
    tag: "UI Experience",
    title: "LUX_EDITORIAL",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD4Zq0UFEzVAhRB7gD89zJ5f6YOVVSf7Bhgb3dCv4SCucuuhwzQC6sot61cLySNIDh5fTf8H_wpIGWX0rXU24Kl9SIhGQmEhEbbkTqfCddM05K6VWtQMK-1TZp7w-1fWZzOpNawbsgyokj0T0UWIaMWAo7Z-L9v4_A4pq2q9pmlKKOKDAiL3V6F44mwkBQTgZM8Z6pzmyo47MHqu36lj47_DfmR8c2TXaUdaBKRezOfzDuHXz2DRcJ8ewuyA3lOkAeitTABl5iKlxWq",
    offset: true
  }
];

const collaborations = [
  { company: "Vogue France", role: "Lead Visualist", period: "2022 — PRES." },
  { company: "Framework Studio", role: "UI Architect", period: "2021 — 2022" },
  { company: "Meta-Logic", role: "Design Lead", period: "2019 — 2021" }
];

export default function App() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { damping: 50, stiffness: 100 });
  const springY = useSpring(mouseY, { damping: 50, stiffness: 100 });

  const moveX = useTransform(springX, [-0.5, 0.5], [-30, 30]);
  const moveY = useTransform(springY, [-0.5, 0.5], [-30, 30]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth) - 0.5);
      mouseY.set((e.clientY / window.innerHeight) - 0.5);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="relative min-h-screen selection:bg-white selection:text-black overflow-x-hidden bg-background">
      <MouseTracker />

      {/* Subtle Grid Pattern Overlay */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none grid-overlay z-0" />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-[60] bg-background/40 backdrop-blur-md flex justify-between items-center px-12 py-8">
        <div className="flex items-center gap-8">
          <span className="text-xs font-bold tracking-[0.4em] uppercase font-headline">RAJ.v1</span>
        </div>
        <div className="hidden md:flex gap-12 text-[11px] font-medium tracking-widest uppercase opacity-40">
          <a href="#" className="hover:opacity-100 transition-opacity">Work</a>
          <a href="#" className="hover:opacity-100 transition-opacity">Archive</a>
          <a href="#" className="hover:opacity-100 transition-opacity">Vault</a>
        </div>
        <div className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center group cursor-pointer hover:border-white/30 transition-colors">
          <div className="w-1.5 h-1.5 bg-white rounded-full group-hover:scale-150 transition-transform"></div>
        </div>
      </header>

      {/* Mobile Nav - Sleek Pill */}
      <nav className="fixed bottom-8 left-1/2 -track-x-1/2 z-50 flex gap-4 p-2 bg-white/5 backdrop-blur-2xl rounded-full md:hidden border border-white/5 -translate-x-1/2">
        <a href="#" className="bg-white text-black rounded-full p-3 shadow-lg"><Home className="w-5 h-5 fill-current" /></a>
        <a href="#" className="text-white/40 p-3 hover:text-white transition-all"><Briefcase className="w-5 h-5" /></a>
        <a href="#" className="text-white/40 p-3 hover:text-white transition-all"><Sparkles className="w-5 h-5" /></a>
        <a href="#" className="text-white/40 p-3 hover:text-white transition-all"><Mail className="w-5 h-5" /></a>
      </nav>

      <main className="relative z-10 space-y-32 md:space-y-48">
        
        {/* Hero Section */}
        <section className="min-h-screen px-8 flex flex-col justify-end pb-24 relative overflow-hidden">
          <motion.div 
            initial={{ scale: 1.1, filter: "grayscale(1) brightness(0.5)" }}
            animate={{ scale: 1, filter: "grayscale(1) brightness(0.6)" }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute inset-x-[-10%] inset-y-[-10%] z-0 bg-cover bg-center"
            style={{ 
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBWhcnpVuuIDvbnHMIupt5lTGKfHnq1yxrfj53qV7m855f5AjoFMh7XpDdoqULwTEp3Gj1TGmT_Zkn8YqPeFxiuKFS_N0lktTMHSmBlPyWeH4yuugG46P9vyE3sbRg0yZyEqa2xVt4E8bUL5rWDXGGGlRGInTqT9Y_U4BlnH7gnX3tjReUSulbmUJ71SwVKyDWn0gYFGmnmuNni7zEjwDxrYdI0PnPkjJjIkxwk5DPp8R_TCPc8ZN5JOGJLpl-GZIoervIkhyK5TxX8')`,
              x: moveX,
              y: moveY
            }}
          />
          
          <div className="relative z-10 w-full max-w-7xl mx-auto space-y-12">
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-[10px] font-bold tracking-[0.4em] text-white/40 uppercase"
            >
              Curating Kinetic Experiences
            </motion.p>
            <motion.h1 
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-7xl md:text-9xl font-light tracking-tighter leading-[0.9] max-w-4xl"
            >
              Pure <span className="italic font-serif">Aesthetics.</span><br/>
              Defined by <span className="opacity-40">Kinetic.</span>
            </motion.h1>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mt-12">
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-sm text-white/40 max-w-sm leading-relaxed"
              >
                A minimal portfolio built for those who value clarity. Every pixel is intentional, every interaction is essential.
              </motion.p>
              <div className="flex gap-4">
                <button className="px-8 py-4 bg-white text-black text-[10px] font-bold tracking-[0.2em] uppercase rounded-full hover:scale-105 transition-all">
                  Initialize
                </button>
                <div className="flex items-center gap-4 ml-8">
                  <div className="w-12 h-[1px] bg-white/10"></div>
                  <span className="font-mono text-[10px] tracking-widest text-white/30 uppercase">VER.2024.01</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Intro / Bio */}
        <section className="bg-surface-low py-32 px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-8 md:col-start-3">
              <motion.p 
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                className="font-headline text-3xl md:text-6xl font-light leading-[1.1]"
              >
                Design is not about decoration. It is about the <span className="text-acid italic">intentional collision</span> of space, rhythm, and utility.
              </motion.p>
              <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-20">
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-6"
                >
                  <h3 className="font-headline font-bold uppercase tracking-widest text-xs text-acid">The Vision</h3>
                  <p className="text-white/60 text-sm md:text-base leading-relaxed">
                    Transitioning from brutalist structural principles to high-fashion editorial digital layouts. My work prioritizes the physical weight of digital objects.
                  </p>
                </motion.div>
                <motion.div 
                   initial={{ y: 20, opacity: 0 }}
                   whileInView={{ y: 0, opacity: 1 }}
                   transition={{ delay: 0.4 }}
                  className="space-y-6"
                >
                  <h3 className="font-headline font-bold uppercase tracking-widest text-xs text-acid">The Craft</h3>
                  <p className="text-white/60 text-sm md:text-base leading-relaxed">
                    Specialized in immersive UI/UX, generative brand identities, and kinetic typography. I build for those who demand more than a template.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="px-8 max-w-7xl mx-auto space-y-16">
          <div className="flex justify-between items-end border-b border-white/5 pb-10">
            <div className="space-y-4">
              <span className="text-[10px] font-bold tracking-[0.4em] text-white/40 uppercase">Selected Folio</span>
              <h2 className="text-5xl md:text-7xl font-light tracking-tighter leading-[0.9]">Vault <span className="opacity-40 font-serif italic">Archive</span></h2>
            </div>
            <div className="hidden md:block">
              <span className="text-white/20 font-mono text-[10px] tracking-widest">SYSTEM STATUS [UPTIME 1244H]</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-x-12 md:gap-y-32">
            {projects.map((project, idx) => (
              <motion.div 
                key={project.id}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`group relative aspect-[4/5] overflow-hidden rounded-xl bg-surface-low border border-white/5 ${project.offset ? 'md:translate-y-20' : ''}`}
              >
                <img 
                  src={project.image} 
                  alt={project.title}
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-1000 group-hover:scale-105 brightness-[0.4] group-hover:brightness-[0.7]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
                
                <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end">
                  <div className="space-y-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-[9px] font-bold tracking-[0.4em] text-white/40 uppercase">{project.tag}</span>
                    <h3 className="text-3xl font-light tracking-tighter uppercase">{project.title}</h3>
                  </div>
                  <div className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 hover:bg-white hover:text-black">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section className="py-32 px-8 bg-surface-lowest">
          <div className="max-w-4xl mx-auto space-y-24">
            <div className="space-y-12">
              <h3 className="font-headline text-xs tracking-widest text-acid uppercase font-bold">Collaborations</h3>
              <div className="divide-y divide-white/5">
                {collaborations.map((collab) => (
                  <motion.div 
                    key={collab.company}
                    whileHover={{ x: 20 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="group py-12 flex flex-col md:flex-row md:items-center justify-between transition-colors px-4 cursor-default"
                  >
                    <span className="font-headline text-4xl font-light text-white group-hover:text-acid transition-colors">{collab.company}</span>
                    <div className="flex items-center gap-8 mt-4 md:mt-0">
                      <span className="font-headline text-xs text-white/40 uppercase tracking-widest">{collab.role}</span>
                      <span className="font-headline text-xs text-white/40 uppercase tracking-widest">{collab.period}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Testimonial */}
            <div className="space-y-12 pt-12">
              <h3 className="font-headline text-xs tracking-widest text-pink uppercase font-bold">The Sentiment</h3>
              <div className="relative pl-12 border-l-2 border-acid">
                <motion.p 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="font-headline text-2xl md:text-4xl text-white leading-tight font-light italic"
                >
                  "Raj doesn't just design interfaces; he curates an atmospheric experience that bridges the gap between digital and high-art."
                </motion.p>
                <div className="mt-8">
                  <p className="font-headline font-bold text-white uppercase tracking-tighter">Jean-Luc Moreau</p>
                  <p className="text-xs text-white/40 uppercase tracking-widest">Creative Director, Vogue France</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-48 px-12 text-center flex flex-col items-center gap-12 bg-background border-t border-white/5">
          <motion.h2 
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="text-6xl md:text-[8rem] font-light tracking-tighter leading-[0.9]"
          >
            Start <br /> <span className="opacity-40 italic font-serif">Project.</span>
          </motion.h2>
          <p className="text-white/40 max-w-xl text-sm font-light leading-relaxed">
            Currently accepting elite commissions and high-impact collaborations for the 2024–25 season. 
            Defined by silence, driven by focus.
          </p>
          <motion.a 
            href="mailto:hello@raj.design"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-6 bg-white text-black px-12 py-5 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase"
          >
            Initialize Project
            <ArrowUpRight className="w-5 h-5" />
          </motion.a>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-background py-20 px-12 border-t border-white/5 mx-auto max-w-screen-2xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-white/30 mb-4">Status</div>
            <div className="text-xs font-mono">Operational [001]</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest text-white/30 mb-4">Capacity</div>
            <div className="text-xs font-mono">82.4% Full</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest text-white/30 mb-4">Uptime</div>
            <div className="text-xs font-mono">1,244 hrs</div>
          </div>
          <div className="md:flex md:justify-end items-end">
            <div className="text-[10px] uppercase tracking-widest text-white/30">
              © 2024 Design Collective
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-12 pt-12 border-t border-white/5">
          <div className="flex items-center gap-6">
            <span className="font-bold tracking-[0.4em] text-xs uppercase opacity-80">Aether.v1</span>
            <span className="font-body text-[10px] tracking-widest text-white/20 uppercase">
              Kinetic Curator — Portfolio
            </span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-white/40 hover:text-white transition-colors"><Languages className="w-5 h-5" /></a>
            <a href="#" className="text-white/40 hover:text-white transition-colors"><Share2 className="w-5 h-5" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
