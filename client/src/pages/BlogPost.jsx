import { motion } from 'framer-motion';
import { useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';

export default function BlogPost() {
  const { slug } = useParams();
  const { data: blog, loading } = useFetch(`/blogs/${slug}`, null);

  if (loading) return <main className="mx-auto max-w-3xl px-4 py-14"><div className="h-96 animate-pulse rounded-lg bg-panel" /></main>;
  if (!blog) return null;

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mx-auto max-w-3xl px-4 py-14">
      <p className="eyebrow">{new Date(blog.createdAt).toLocaleDateString()} · {blog.readTime} min read</p>
      <h1 className="mt-3 text-4xl font-bold text-white">{blog.title}</h1>
      <img src={blog.coverImage?.url || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80'} alt="" className="my-8 max-h-[440px] w-full rounded-lg object-cover" />
      <article className="prose prose-invert max-w-none prose-a:text-cyan" dangerouslySetInnerHTML={{ __html: blog.content }} />
    </motion.main>
  );
}
