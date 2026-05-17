import { motion } from 'framer-motion';
import { TestimonialCard } from '../components/Cards.jsx';
import SkeletonGrid from '../components/Skeleton.jsx';
import useFetch from '../hooks/useFetch.js';

export default function Testimonials() {
  const { data, loading } = useFetch('/testimonials');
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mx-auto max-w-6xl px-4 py-14">
      <p className="eyebrow">Client notes</p>
      <h1 className="mt-3 text-4xl font-bold text-white">Testimonials</h1>
      <div className="mt-8">{loading ? <SkeletonGrid count={6} /> : <div className="columns-1 gap-5 md:columns-2 lg:columns-3">{data.map((item) => <div key={item._id} className="mb-5 break-inside-avoid"><TestimonialCard testimonial={item} /></div>)}</div>}</div>
    </motion.main>
  );
}
