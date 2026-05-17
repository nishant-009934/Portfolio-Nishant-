import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { ProjectCard } from '../components/Cards.jsx';
import SkeletonGrid from '../components/Skeleton.jsx';
import useFetch from '../hooks/useFetch.js';

export default function Projects() {
  const { data, loading } = useFetch('/projects');
  const [tag, setTag] = useState('All');
  const tags = useMemo(() => ['All', ...new Set(data.flatMap((project) => project.techStack || []))], [data]);
  const filtered = tag === 'All' ? data : data.filter((project) => project.techStack?.includes(tag));

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mx-auto max-w-6xl px-4 py-14">
      <p className="eyebrow">Project archive</p>
      <h1 className="mt-3 text-4xl font-bold text-white">Projects</h1>
      <div className="my-8 flex flex-wrap gap-2">{tags.map((item) => <button key={item} onClick={() => setTag(item)} className={tag === item ? 'tag-active' : 'tag'}>{item}</button>)}</div>
      {loading ? <SkeletonGrid count={6} /> : <div className="grid gap-5 md:grid-cols-3">{filtered.map((project) => <ProjectCard key={project._id} project={project} />)}</div>}
    </motion.main>
  );
}
