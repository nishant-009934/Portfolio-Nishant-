import { ExternalLink, Github, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ProjectCard({ project }) {
  return (
    <article className="card overflow-hidden">
      <img src={project.thumbnail?.url || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80'} alt="" className="h-48 w-full object-cover" />
      <div className="space-y-4 p-5">
        <div>
          <h3 className="text-xl font-semibold text-white">{project.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">{project.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">{project.techStack?.map((tag) => <span key={tag} className="tag">{tag}</span>)}</div>
        <div className="flex gap-3 text-sm">
          {project.githubUrl && <a className="link" href={project.githubUrl} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>}
          {project.liveUrl && <a className="link" href={project.liveUrl} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Live</a>}
        </div>
      </div>
    </article>
  );
}

export function BlogCard({ blog }) {
  return (
    <Link to={`/blog/${blog.slug}`} className="card block overflow-hidden">
      <img src={blog.coverImage?.url || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=80'} alt="" className="h-48 w-full object-cover" />
      <div className="space-y-3 p-5">
        <p className="text-xs uppercase tracking-[0.2em] text-cyan">{new Date(blog.createdAt).toLocaleDateString()} · {blog.readTime} min read</p>
        <h3 className="text-xl font-semibold text-white">{blog.title}</h3>
        <p className="text-sm leading-6 text-slate-300">{blog.excerpt}</p>
      </div>
    </Link>
  );
}

export function TestimonialCard({ testimonial }) {
  return (
    <article className="card p-5">
      <div className="flex gap-3">
        <img src={testimonial.avatar?.url || `https://ui-avatars.com/api/?name=${encodeURIComponent(testimonial.name)}&background=11131a&color=5eead4`} alt="" className="h-12 w-12 rounded-full object-cover" />
        <div>
          <h3 className="font-semibold text-white">{testimonial.name}</h3>
          <p className="text-sm text-slate-400">{testimonial.role}{testimonial.company ? `, ${testimonial.company}` : ''}</p>
        </div>
      </div>
      <p className="mt-4 leading-7 text-slate-300">"{testimonial.quote}"</p>
      <div className="mt-4 flex text-cyan">{Array.from({ length: testimonial.rating || 5 }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div>
    </article>
  );
}
