import { motion } from 'framer-motion';
import { BlogCard } from '../components/Cards.jsx';
import SkeletonGrid from '../components/Skeleton.jsx';
import useFetch from '../hooks/useFetch.js';

export default function Blog() {
  const { data, loading } = useFetch('/blogs');
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mx-auto max-w-6xl px-4 py-14">
      <p className="eyebrow">Published posts</p>
      <h1 className="mt-3 text-4xl font-bold text-white">Blog</h1>
      <div className="mt-8">{loading ? <SkeletonGrid count={6} /> : <div className="grid gap-5 md:grid-cols-3">{data.map((blog) => <BlogCard key={blog._id} blog={blog} />)}</div>}</div>
    </motion.main>
  );
}
