import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { BarChart3, FileText, FolderKanban, Inbox, LogOut, MessageSquare } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Link, NavLink, Route, Routes, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';
import useFetch from '../hooks/useFetch.js';
import api from '../utils/axiosInstance.js';

const nav = [
  ['Dashboard', '/admin/dashboard', BarChart3],
  ['Projects', '/admin/projects', FolderKanban],
  ['Blogs', '/admin/blogs', FileText],
  ['Testimonials', '/admin/testimonials', MessageSquare],
  ['Messages', '/admin/messages', Inbox]
];

export default function Admin() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-ink">
      <aside className="fixed inset-x-0 top-0 z-30 border-b border-line bg-panel lg:inset-y-0 lg:right-auto lg:w-64 lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between px-4 py-4 lg:block">
          <Link to="/" className="text-xl font-bold text-white">Smartfolio CMS</Link>
          <button className="icon-btn lg:hidden" onClick={() => { logout(); navigate('/login'); }}><LogOut size={18} /></button>
        </div>
        <nav className="flex gap-1 overflow-auto px-3 pb-3 lg:block">
          {nav.map(([label, href, Icon]) => (
            <NavLink key={href} to={href} className={({ isActive }) => `flex min-w-max items-center gap-3 rounded-md px-3 py-2 text-sm ${isActive ? 'bg-cyan text-ink' : 'text-slate-300 hover:bg-white/5'}`}>
              <Icon size={18} /> {label}
            </NavLink>
          ))}
          <button onClick={() => { logout(); navigate('/login'); }} className="mt-2 hidden w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-slate-300 hover:bg-white/5 lg:flex"><LogOut size={18} /> Logout</button>
        </nav>
      </aside>
      <main className="px-4 pb-12 pt-28 lg:ml-64 lg:px-8 lg:pt-8">
        <Routes>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="projects" element={<ProjectsManager />} />
          <Route path="blogs" element={<BlogsManager />} />
          <Route path="testimonials" element={<TestimonialsManager />} />
          <Route path="messages" element={<MessagesInbox />} />
        </Routes>
      </main>
    </div>
  );
}

function Dashboard() {
  const { data, loading } = useFetch('/dashboard', { stats: {}, activity: [] });
  if (loading) return <PanelTitle title="Dashboard" subtitle="Loading CMS overview..." />;
  return (
    <section>
      <PanelTitle title="Dashboard" subtitle="Live content totals and recent activity." />
      <div className="grid gap-4 md:grid-cols-4">
        {Object.entries(data.stats).map(([label, value]) => <div key={label} className="card p-5"><p className="text-sm capitalize text-slate-400">{label}</p><p className="mt-2 text-3xl font-bold text-white">{value}</p></div>)}
      </div>
      <div className="card mt-6 p-5">
        <h2 className="font-semibold text-white">Recent activity</h2>
        <div className="mt-4 space-y-3">{data.activity.map((item, index) => <p key={index} className="rounded-md bg-white/5 p-3 text-sm text-slate-300">{item.type}: {item.label}</p>)}</div>
      </div>
    </section>
  );
}

function ProjectsManager() {
  return <CrudManager title="Projects" endpoint="/projects" emptyForm={{ title: '', description: '', techStack: '', githubUrl: '', liveUrl: '', featured: false }} fileField="thumbnail" fields={[
    ['title', 'Title'], ['description', 'Description', 'textarea'], ['techStack', 'Tech tags, comma separated'], ['githubUrl', 'GitHub URL'], ['liveUrl', 'Live URL'], ['featured', 'Featured', 'checkbox']
  ]} />;
}

function BlogsManager() {
  return <CrudManager title="Blogs" endpoint="/blogs/admin/all" mutateEndpoint="/blogs" emptyForm={{ title: '', slug: '', excerpt: '', content: '', published: true }} fileField="coverImage" richField="content" fields={[
    ['title', 'Title'], ['slug', 'Slug'], ['excerpt', 'Excerpt', 'textarea'], ['published', 'Published', 'checkbox']
  ]} />;
}

function TestimonialsManager() {
  return <CrudManager title="Testimonials" endpoint="/testimonials" emptyForm={{ name: '', role: '', company: '', quote: '', rating: 5 }} fileField="avatar" fields={[
    ['name', 'Name'], ['role', 'Role'], ['company', 'Company'], ['quote', 'Quote', 'textarea'], ['rating', 'Rating', 'number']
  ]} />;
}

function CrudManager({ title, endpoint, mutateEndpoint, emptyForm, fields, fileField, richField }) {
  const base = mutateEndpoint || endpoint;
  const { data, setData, loading } = useFetch(endpoint);
  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState(null);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    if (form.title && !editing && Object.prototype.hasOwnProperty.call(form, 'slug')) {
      setForm((current) => ({ ...current, slug: current.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') }));
    }
  }, [form.title, editing]);

  const submit = async (event) => {
    event.preventDefault();
    const payload = new FormData();
    Object.entries(form).forEach(([key, value]) => payload.append(key, value));
    if (file) payload.append(fileField, file);
    try {
      const { data: saved } = editing ? await api.put(`${base}/${editing._id}`, payload) : await api.post(base, payload);
      setData(editing ? data.map((item) => item._id === saved._id ? saved : item) : [saved, ...data]);
      setForm(emptyForm);
      setFile(null);
      setEditing(null);
      toast.success(`${title.slice(0, -1)} saved`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Save failed');
    }
  };

  const edit = (item) => {
    const normalized = { ...emptyForm, ...item, techStack: Array.isArray(item.techStack) ? item.techStack.join(', ') : item.techStack };
    setEditing(item);
    setForm(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const remove = async (item) => {
    if (!confirm(`Delete ${item.title || item.name}?`)) return;
    await api.delete(`${base}/${item._id}`);
    setData(data.filter((entry) => entry._id !== item._id));
    toast.success('Deleted');
  };

  return (
    <section>
      <PanelTitle title={title} subtitle={`Create and manage ${title.toLowerCase()}.`} />
      <form onSubmit={submit} className="card mb-6 grid gap-4 p-5">
        <div className="grid gap-4 md:grid-cols-2">
          {fields.map(([name, label, type]) => <Field key={name} name={name} label={label} type={type} form={form} setForm={setForm} />)}
        </div>
        {richField && <RichEditor value={form[richField]} onChange={(value) => setForm({ ...form, [richField]: value })} />}
        {fileField && <input className="input" type="file" accept="image/*" onChange={(event) => setFile(event.target.files[0])} />}
        <div className="flex gap-3">
          <button className="btn-primary">{editing ? 'Update' : 'Add'} {title.slice(0, -1)}</button>
          {editing && <button type="button" className="btn-secondary" onClick={() => { setEditing(null); setForm(emptyForm); }}>Cancel</button>}
        </div>
      </form>
      <div className="card overflow-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-white/5 text-slate-300"><tr><th className="p-3">Name</th><th className="p-3">Status</th><th className="p-3">Updated</th><th className="p-3">Actions</th></tr></thead>
          <tbody>
            {loading ? <tr><td className="p-3" colSpan="4">Loading...</td></tr> : data.map((item) => (
              <tr key={item._id} className="border-t border-line">
                <td className="p-3 text-white">{item.title || item.name}</td>
                <td className="p-3 text-slate-300">{item.published !== undefined ? (item.published ? 'Published' : 'Draft') : item.featured ? 'Featured' : 'Active'}</td>
                <td className="p-3 text-slate-400">{new Date(item.updatedAt || item.createdAt).toLocaleDateString()}</td>
                <td className="space-x-2 p-3"><button className="link" onClick={() => edit(item)}>Edit</button><button className="text-coral" onClick={() => remove(item)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Field({ name, label, type = 'text', form, setForm }) {
  if (type === 'checkbox') {
    return <label className="flex items-center gap-3 rounded-md border border-line bg-ink px-3 py-2 text-sm text-slate-200"><input type="checkbox" checked={Boolean(form[name])} onChange={(e) => setForm({ ...form, [name]: e.target.checked })} /> {label}</label>;
  }
  const Input = type === 'textarea' ? 'textarea' : 'input';
  return <Input className="input" type={type} placeholder={label} value={form[name] || ''} onChange={(e) => setForm({ ...form, [name]: e.target.value })} required={['title', 'name', 'description', 'quote'].includes(name)} />;
}

function RichEditor({ value, onChange }) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: value,
    editorProps: { attributes: { class: 'min-h-44 outline-none prose prose-invert max-w-none p-3' } },
    onUpdate: ({ editor }) => onChange(editor.getHTML())
  });

  useEffect(() => {
    if (editor && value !== editor.getHTML()) editor.commands.setContent(value || '');
  }, [editor, value]);

  return (
    <div className="overflow-hidden rounded-md border border-line">
      <div className="flex flex-wrap gap-2 border-b border-line bg-ink p-2">
        {[
          ['B', () => editor?.chain().focus().toggleBold().run(), editor?.isActive('bold')],
          ['I', () => editor?.chain().focus().toggleItalic().run(), editor?.isActive('italic')],
          ['H2', () => editor?.chain().focus().toggleHeading({ level: 2 }).run(), editor?.isActive('heading', { level: 2 })],
          ['List', () => editor?.chain().focus().toggleBulletList().run(), editor?.isActive('bulletList')]
        ].map(([label, action, active]) => <button type="button" key={label} onClick={action} className={active ? 'tag-active' : 'tag'}>{label}</button>)}
      </div>
      <EditorContent editor={editor} className="bg-ink text-slate-100" />
    </div>
  );
}

function MessagesInbox() {
  const { data, setData, loading } = useFetch('/contact');
  const markRead = async (id) => {
    const { data: updated } = await api.patch(`/contact/${id}/read`);
    setData(data.map((item) => item._id === id ? updated : item));
  };
  const remove = async (id) => {
    await api.delete(`/contact/${id}`);
    setData(data.filter((item) => item._id !== id));
  };
  return (
    <section>
      <PanelTitle title="Messages" subtitle="Contact form submissions from the portfolio." />
      <div className="grid gap-4">
        {loading ? 'Loading...' : data.map((item) => (
          <article key={item._id} className="card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div><h3 className="font-semibold text-white">{item.subject}</h3><p className="text-sm text-slate-400">{item.name} · {item.email}</p></div>
              <span className={item.read ? 'tag' : 'tag-active'}>{item.read ? 'Read' : 'Unread'}</span>
            </div>
            <p className="mt-4 text-slate-300">{item.message}</p>
            <div className="mt-4 flex gap-3"><button className="link" onClick={() => markRead(item._id)}>Mark read</button><button className="text-coral" onClick={() => remove(item._id)}>Delete</button></div>
          </article>
        ))}
      </div>
    </section>
  );
}

function PanelTitle({ title, subtitle }) {
  return <div className="mb-6"><p className="eyebrow">{subtitle}</p><h1 className="mt-2 text-3xl font-bold text-white">{title}</h1></div>;
}
