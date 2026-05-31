import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects";

export default function Project() {
  const { id } = useParams<{ id: string }>();
  const project = projects.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center p-6 text-center">
        <h1 className="text-4xl font-display font-medium mb-4">Project Not Found</h1>
        <Link to="/" className="text-[var(--color-accent-primary)] hover:underline">Return Home</Link>
      </div>
    );
  }

  return (
    <article className="w-full pb-24 lg:pb-32">
      {/* 1. Hero */}
      <section className="relative min-h-[80vh] flex flex-col items-center justify-center pt-20 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <img 
            src={project.coverImage} 
            alt={project.name} 
            className="w-full h-full object-cover opacity-30 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-background-primary)] via-[var(--color-background-primary)]/80 to-transparent" />
        </div>
        <div className="container relative z-10 mx-auto px-6 lg:px-12 text-center mt-12">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-3 text-sm text-[var(--color-accent-primary)] font-mono uppercase tracking-widest mb-6">
              <span>{project.industry}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
              <span>{project.type}</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-8xl font-display font-medium tracking-tight mb-8">
              {project.name}
            </h1>
            <a 
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-white px-8 text-base font-semibold text-black transition-colors hover:bg-neutral-200"
            >
              Visit Live Site <ArrowUpRight className="h-5 w-5" />
            </a>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-6 lg:px-12 mt-16 lg:mt-24">
        <Link to="/#work" className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white mb-16 transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to projects
        </Link>
        
        {/* 2. Project Overview */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-display font-medium mb-6">Overview</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-sm text-neutral-500 uppercase tracking-widest mb-2">Client</h3>
                <p className="text-lg">{project.overview.client}</p>
              </div>
              <div>
                <h3 className="text-sm text-neutral-500 uppercase tracking-widest mb-2">Tech Stack</h3>
                <div className="flex flex-wrap gap-2 text-sm text-neutral-300">
                  {project.techStack.map(tech => (
                    <span key={tech} className="px-3 py-1 rounded-full border border-white/10 bg-white/5">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-12">
            <div>
              <h3 className="text-sm text-[var(--color-accent-primary)] uppercase tracking-widest mb-4">The Challenge</h3>
              <ul className="space-y-4 text-lg text-neutral-300">
                {project.overview.challenges.map((challenge, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="text-neutral-600 mt-1">—</span>
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm text-[var(--color-accent-primary)] uppercase tracking-widest mb-4">The Goals</h3>
              <ul className="space-y-4 text-lg text-neutral-300">
                {project.overview.goals.map((goal, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="text-neutral-600 mt-1">—</span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. Visual Highlights */}
        <section className="mb-24 flex flex-col gap-8">
          {project.visualHighlights.map((img, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ duration: 0.6 }}
               className={`w-full rounded-2xl overflow-hidden bg-neutral-900 border border-white/5 ${i === 0 ? 'aspect-video' : 'aspect-[16/10]'}`}
             >
               <img src={img} alt={`${project.name} preview ${i+1}`} className="w-full h-full object-cover" loading="lazy" />
             </motion.div>
          ))}
        </section>

        {/* 5. Key Features & 7. Design Process */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24 border-y border-white/10 py-16">
          <div>
            <h2 className="text-2xl font-display font-medium mb-8">Key Features</h2>
            <div className="flex flex-col gap-6">
              {project.keyFeatures.map((feature, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="h-10 w-10 shrink-0 rounded-full bg-[var(--color-accent-primary)]/10 text-[var(--color-accent-primary)] flex items-center justify-center font-mono text-sm border border-[var(--color-accent-primary)]/20">0{i+1}</div>
                  <span className="text-lg text-white font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-display font-medium mb-8">Process Flow</h2>
            <div className="flex flex-col gap-6">
              {project.process.map((step, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="h-10 w-10 shrink-0 rounded-full border border-white/10 flex items-center justify-center text-sm font-mono text-neutral-500">{(i+1).toString().padStart(2, '0')}</div>
                  <span className="text-lg text-neutral-300">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Challenges Solved & 9. Results */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          <div className="rounded-3xl border border-[var(--color-accent-secondary)]/20 bg-[var(--color-accent-secondary)]/5 p-8 md:p-12">
             <h2 className="text-sm font-medium uppercase tracking-widest text-[#818cf8] mb-6">Technical Execution</h2>
             <h3 className="text-2xl md:text-3xl font-display font-medium mb-4">Challenges Solved.</h3>
             <p className="text-lg text-neutral-300 leading-relaxed">{project.challengesSolved}</p>
          </div>
          <div className="rounded-3xl border border-[var(--color-accent-success)]/20 bg-[var(--color-accent-success)]/5 p-8 md:p-12">
             <h2 className="text-sm font-medium uppercase tracking-widest text-[var(--color-accent-success)] mb-6">Impact</h2>
             <h3 className="text-2xl md:text-3xl font-display font-medium mb-4">Results.</h3>
             <p className="text-lg text-neutral-300 leading-relaxed">{project.results}</p>
          </div>
        </section>

        {/* 10. Live Demo CTA */}
        <section className="text-center bg-[#0a0a0a] rounded-3xl border border-white/5 py-24 px-6 relative overflow-hidden">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[var(--color-accent-primary)]/10 rounded-full blur-[100px]" />
           <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-display font-medium mb-8">Experience it live.</h2>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a 
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[var(--color-accent-primary)] px-8 text-base font-semibold text-black transition-colors hover:bg-yellow-500"
                >
                  Visit Live Site <ArrowUpRight className="h-5 w-5" />
                </a>
                <a 
                  href="/#contact"
                  className="inline-flex h-14 items-center justify-center rounded-full border border-white/20 bg-transparent px-8 text-base font-medium text-white transition-colors hover:bg-white/5"
                >
                  Start Similar Project
                </a>
              </div>
           </div>
        </section>

      </div>
    </article>
  );
}
