import { useEffect } from "react";
import { motion } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { projects } from "../data/projects";

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location]);

  return (
    <div className="w-full">
      <Hero />
      <AuthorityBar />
      <FeaturedWork />
      <Services />
      <WhyPixelforge />
      <Process />
      <Story />
      <ContactSection />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden px-6 lg:px-12 pt-20">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_0%,rgba(2,132,199,0.12),transparent_60%)]" />
      <div className="container relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="mb-6 font-display text-5xl font-medium tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
            Premium Websites, <br className="hidden md:block" />
            <span className="text-sky-600/90">Digital Experiences <br className="hidden md:block" /> & Brands</span> Designed To Grow Businesses.
          </h1>
        </motion.div>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-10 max-w-2xl text-lg text-[var(--color-text-secondary)] sm:text-xl font-normal"
        >
          We help ambitious brands stand out, convert more customers, and build memorable online experiences through strategic design and development.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#contact"
            className="inline-flex h-14 w-full items-center justify-center rounded-full bg-[var(--color-accent-primary)] px-8 text-base font-semibold text-white shadow-lg shadow-sky-200 transition-all hover:bg-sky-600 hover:shadow-xl sm:w-auto"
          >
            Start a Project
          </a>
          <a
            href="#work"
            className="inline-flex h-14 w-full items-center justify-center rounded-full border border-sky-200 bg-white/70 px-8 text-base font-medium text-[var(--color-text-primary)] shadow-sm transition-all hover:bg-sky-50/50 sm:w-auto"
          >
            View Our Work
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function AuthorityBar() {
  return (
    <section className="border-y border-sky-100 bg-white/60 backdrop-blur-sm py-12 shadow-sm shadow-sky-50">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {[{ label: "Projects Completed", value: "40+" },
            { label: "Industries Served", value: "12+" },
            { label: "Years Experience", value: "5+" },
            { label: "Client Satisfaction", value: "100%" }].map((stat, i) => (
            <div key={i} className="text-center lg:text-left flex flex-col items-center lg:items-start text-[var(--color-text-secondary)]">
               <span className="text-3xl lg:text-4xl font-display font-semibold text-[var(--color-text-primary)] mb-2">{stat.value}</span>
               <span className="text-xs tracking-wider uppercase text-slate-400 font-medium">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedWork() {
  return (
    <section id="work" className="py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent-primary)] mb-4">Selected Work</h2>
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-display font-semibold tracking-tight text-[var(--color-text-primary)]">World-Class Experiences.</h3>
          </div>
        </div>
        
        <div className="flex flex-col gap-16 md:gap-32">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="group flex flex-col gap-6"
            >
              <Link to={`/work/${project.id}`} className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-sky-50 shadow-md">
                <img 
                  src={project.coverImage} 
                  alt={project.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                />
                <div className="absolute inset-0 bg-sky-950/5 transition-opacity duration-500 group-hover:opacity-0" />
              </Link>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mt-2">
                <div>
                  <h4 className="text-2xl md:text-3xl font-display font-semibold mb-2 text-[var(--color-text-primary)]">{project.name}</h4>
                  <p className="text-[var(--color-text-secondary)]">{project.type} — {project.industry}</p>
                </div>
                <div className="flex items-center gap-4">
                  <Link 
                    to={`/work/${project.id}`}
                    className="inline-flex h-12 items-center justify-center rounded-full bg-white border border-sky-100 text-sm font-semibold text-[var(--color-text-primary)] shadow-sm transition-all hover:bg-sky-50 hover:border-sky-200 px-6"
                  >
                    View Case Study
                  </Link>
                  <a 
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-sky-200 bg-white text-[var(--color-text-primary)] shadow-sm transition-all hover:bg-sky-50"
                  >
                    <ArrowUpRight className="h-5 w-5 text-sky-600" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const services = [
  { title: "Web Design", desc: "Beautiful, conversion-focused websites tailored to your ideal customers." },
  { title: "Web Development", desc: "Modern, responsive, and robust digital experiences built cleanly." },
  { title: "Brand Design", desc: "Comprehensive visual identity systems that communicate your value." },
  { title: "Landing Pages", desc: "High-converting single pages engineered meticulously to sell." },
  { title: "UI/UX Design", desc: "User-centered digital products that feel intuitive and modern." },
  { title: "Conversion Optimization", desc: "Strategic improvements to turn a higher percentage of visitors into buyers." },
];

function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-white/85 backdrop-blur-sm border-y border-sky-100 shadow-sm shadow-sky-50">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="mb-16 max-w-2xl">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent-primary)] mb-4">Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-display font-semibold tracking-tight mb-6">Capabilities & Services.</h3>
          <p className="text-lg text-[var(--color-text-secondary)]">Everything needed to establish a premium presence online.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {services.map((s, i) => (
            <div key={i} className="flex flex-col border-t border-sky-100 pt-8">
              <span className="text-[var(--color-accent-primary)] font-mono text-sm mb-4">0{i+1}</span>
              <h4 className="text-2xl font-display font-semibold mb-3 text-[var(--color-text-primary)]">{s.title}</h4>
              <p className="text-[var(--color-text-secondary)] leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyPixelforge() {
  const reasons = [
    "Strategy Before Visuals",
    "Conversion-Focused Design",
    "Mobile-First Thinking",
    "Blazing Fast Performance",
    "Modern Technologies",
    "Business-Focused Solutions"
  ];
  return (
    <section className="py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-12">
         <div className="rounded-3xl border border-sky-100 bg-gradient-to-br from-white to-sky-50/40 p-8 md:p-16 lg:p-20 relative overflow-hidden shadow-lg shadow-sky-100/50">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-sky-200 opacity-20 blur-[100px]" />
            <div className="max-w-3xl relative z-10">
              <h2 className="text-3xl md:text-5xl font-display font-semibold tracking-tight text-[var(--color-text-primary)] mb-8">Why Brands Choose Pixelforge Studio.</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {reasons.map((r, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <CheckCircle2 className="h-6 w-6 text-[var(--color-accent-primary)] flex-shrink-0" />
                    <span className="text-lg text-[var(--color-text-secondary)]">{r}</span>
                  </div>
                ))}
              </div>
            </div>
         </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { title: "Discover", desc: "Understanding your business goals, target audience, and market positioning." },
    { title: "Strategy", desc: "Planning the architecture, user journey, and technical requirements." },
    { title: "Design", desc: "Crafting the visual systems, UI elements, and interaction concepts." },
    { title: "Development", desc: "Building the digital experience using modern, scalable frameworks." },
    { title: "Launch", desc: "Final testing, optimization, deployment, and post-launch support." }
  ];

  return (
    <section id="process" className="py-24 lg:py-32 bg-white/80 backdrop-blur-sm border-y border-sky-100 shadow-sm">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="mb-16 w-full max-w-2xl">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent-primary)] mb-4">Methodology</h2>
          <h3 className="text-4xl md:text-5xl font-display font-semibold tracking-tight text-[var(--color-text-primary)]">The 5-Step Framework.</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="flex flex-col relative pt-8 border-t border-sky-100">
              {/* Process line for md screens + */}
              <div className="hidden md:block absolute top-[-1px] left-0 w-1/4 h-[2px] bg-[var(--color-accent-primary)]" />
              <span className="text-slate-400 font-mono text-sm mb-4">Phase 0{i+1}</span>
              <h4 className="text-xl font-display font-semibold mb-3 text-[var(--color-text-primary)]">{step.title}</h4>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="aspect-[4/5] w-full rounded-2xl overflow-hidden bg-white border border-sky-100 relative shadow-md">
             <img 
               src="https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=800&q=80" 
               alt="Pixelforge Studio working" 
               className="w-full h-full object-cover grayscale opacity-60 mix-blend-multiply"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-[#F0F6FC] via-[#F0F6FC]/20 to-transparent" />
          </div>
          <div className="flex flex-col">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent-primary)] mb-4">Strategic Partner</h2>
            <h3 className="text-4xl md:text-5xl font-display font-semibold tracking-tight text-[var(--color-text-primary)] mb-8">Not just developers. <br/> A team of digital strategists.</h3>
            <div className="space-y-6 text-lg text-[var(--color-text-secondary)]">
              <p>
                We are <strong className="text-[var(--color-text-primary)]">Pixelforge Studio</strong> — a team of design, development, and digital entrepreneur minds dedicated to crafting premium experiences for ambitious brands.
              </p>
              <p>
                Our philosophy is simple: beautiful design means nothing if it doesn't convert. We combine aesthetic precision with strategic engineering to build platforms that don't just look world-class, but perform as scalable business growth assets.
              </p>
              <p>
                We partner with founders, agencies, and business owners to transform their vision into high-converting realities. If you want to elevate your brand from standard to exceptional, you're in the right place.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-4xl mx-auto rounded-3xl border border-sky-100 bg-white/80 backdrop-blur-sm p-8 md:p-16 shadow-lg shadow-sky-100/50">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-semibold mb-4 text-[var(--color-text-primary)]">Start Your Project</h2>
            <p className="text-[var(--color-text-secondary)]">Fill out the brief form below and we'll get back to you within 24 hours.</p>
          </div>
          
          <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-[var(--color-text-secondary)]">Name</label>
                <input type="text" className="rounded-xl border border-sky-100 bg-sky-50/50 px-4 py-3 text-[var(--color-text-primary)] placeholder-slate-400 focus:border-[var(--color-accent-primary)] focus:outline-none focus:bg-white transition-all shadow-inner" placeholder="John Doe" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-[var(--color-text-secondary)]">Email</label>
                <input type="email" className="rounded-xl border border-sky-100 bg-sky-50/50 px-4 py-3 text-[var(--color-text-primary)] placeholder-slate-400 focus:border-[var(--color-accent-primary)] focus:outline-none focus:bg-white transition-all shadow-inner" placeholder="john@company.com" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-[var(--color-text-secondary)]">Project Type</label>
              <select className="rounded-xl border border-sky-100 bg-sky-50/50 px-4 py-3 text-[var(--color-text-primary)] focus:border-[var(--color-accent-primary)] focus:outline-none focus:bg-white transition-all appearance-none cursor-pointer">
                <option>Web Design & Development</option>
                <option>Landing Page</option>
                <option>Brand Identity</option>
                <option>UI/UX Design</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-[var(--color-text-secondary)]">Project Details</label>
              <textarea rows={4} className="rounded-xl border border-sky-100 bg-sky-50/50 px-4 py-3 text-[var(--color-text-primary)] placeholder-slate-400 focus:border-[var(--color-accent-primary)] focus:outline-none focus:bg-white transition-all shadow-inner" placeholder="Tell me about your goals..."></textarea>
            </div>
            <button className="mt-4 inline-flex h-14 items-center justify-center rounded-xl bg-[var(--color-accent-primary)] px-8 text-base font-semibold text-white transition-colors hover:bg-sky-600 shadow-md shadow-sky-200">
              Submit Inquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
