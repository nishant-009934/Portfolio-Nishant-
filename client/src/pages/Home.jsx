import { motion } from 'framer-motion';
import { ArrowRight, Code2, Database, Palette, ShieldCheck } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection.jsx';
import { BlogCard, ProjectCard, TestimonialCard } from '../components/Cards.jsx';
import { ContactForm } from '../components/Forms.jsx';
import SkeletonGrid from '../components/Skeleton.jsx';
import useFetch from '../hooks/useFetch.js';

const skills = [
  ['Frontend', Code2, 'React, motion systems, accessible UI'],
  ['Backend', Database, 'Node APIs, MongoDB, secure services'],
  ['Design', Palette, 'Responsive interfaces with strong visual systems'],
  ['Security', ShieldCheck, 'JWT auth, protected admin workflows']
];

export default function Home() {
  const projects = useFetch('/projects?featured=true');
  const blogs = useFetch('/blogs');
  const testimonials = useFetch('/testimonials');

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <section className="mx-auto grid min-h-[86vh] max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="eyebrow">Full-stack portfolio CMS</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-black leading-tight text-white md:text-7xl">Jane Developer</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">I build polished products, expressive interfaces, and maintainable systems that make content easy to manage.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="btn-primary">View work <ArrowRight size={18} /></a>
            <a href="#contact" className="btn-secondary">Start a project</a>
          </div>
        </div>
        <div className="relative h-[420px] overflow-hidden rounded-lg border border-line bg-[url('https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=80')] bg-cover bg-center">
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 rounded-md border border-white/10 bg-black/35 p-4 backdrop-blur">
            <p className="text-sm text-cyan">Available for selected builds</p>
            <p className="mt-1 text-2xl font-semibold text-white">Design-led engineering with CMS control.</p>
          </div>
        </div>
      </section>

      <AnimatedSection className="border-y border-line bg-panel/40 py-16">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 md:grid-cols-4">
          {skills.map(([label, Icon, text]) => <div key={label} className="rounded-lg border border-line bg-ink p-5"><Icon className="text-cyan" /><h3 className="mt-4 font-semibold text-white">{label}</h3><p className="mt-2 text-sm text-slate-400">{text}</p></div>)}
        </div>
      </AnimatedSection>

      <AnimatedSection id="work" className="mx-auto max-w-6xl px-4 py-16">
        <Header title="Featured Projects" subtitle="Selected work pulled directly from the CMS." />
        {projects.loading ? <SkeletonGrid /> : <div className="grid gap-5 md:grid-cols-3">{projects.data.slice(0, 3).map((project) => <ProjectCard key={project._id} project={project} />)}</div>}
      </AnimatedSection>

      <AnimatedSection className="mx-auto max-w-6xl px-4 py-16">
        <Header title="What Clients Say" subtitle="A rotating signal of recent collaborations." />
        {testimonials.loading ? <SkeletonGrid /> : <div className="grid gap-5 md:grid-cols-3">{testimonials.data.slice(0, 3).map((item) => <TestimonialCard key={item._id} testimonial={item} />)}</div>}
      </AnimatedSection>

      <AnimatedSection className="mx-auto max-w-6xl px-4 py-16">
        <Header title="Latest Writing" subtitle="Notes and essays managed in the admin blog editor." />
        {blogs.loading ? <SkeletonGrid /> : <div className="grid gap-5 md:grid-cols-3">{blogs.data.slice(0, 3).map((blog) => <BlogCard key={blog._id} blog={blog} />)}</div>}
      </AnimatedSection>

      <AnimatedSection id="contact" className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2">
        <div><Header title="Contact" subtitle="Send a message straight into the protected admin inbox." /></div>
        <ContactForm />
      </AnimatedSection>
    </motion.main>
  );
}

function Header({ title, subtitle }) {
  return <div className="mb-8"><p className="eyebrow">{subtitle}</p><h2 className="mt-2 text-3xl font-bold text-white md:text-4xl">{title}</h2></div>;
}
