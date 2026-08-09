import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ExternalLink,
  FileText,
  FolderKanban,
  LogOut,
  Pencil,
  Plus,
  Save,
  Star,
  Trash2,
  Upload,
  User,
  X,
} from 'lucide-react';
import { api, type Profile, type Project, type Skill } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { AuroraBackground } from '@/components/AuroraBackground';

type Tab = 'profile' | 'projects' | 'skills' | 'cv';

export function AdminDashboard({ onExit }: { onExit: () => void }) {
  const { logout } = useAuth();
  const [tab, setTab] = useState<Tab>('profile');
  const [profile, setProfile] = useState<Profile | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    try {
      const [pRes, projRes, sRes] = await Promise.all([
        api.getProfile().catch(() => null),
        api.getProjects().catch(() => []),
        api.getSkills().catch(() => []),
      ]);
      setProfile(pRes);
      setProjects(projRes);
      setSkills(sRes);
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
    } finally {
      setLoading(false);
    }
  }

  const handleSignOut = () => {
    logout();
    onExit();
  };

  if (loading) {
    return (
      <div className="relative min-h-screen flex items-center justify-center">
        <AuroraBackground />
        <p className="text-base-400 relative">Loading dashboard...</p>
      </div>
    );
  }

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'profile', label: 'Profile', icon: <User size={18} /> },
    { id: 'projects', label: 'Projects', icon: <FolderKanban size={18} /> },
    { id: 'skills', label: 'Skills', icon: <Star size={18} /> },
    { id: 'cv', label: 'CV / Resume', icon: <FileText size={18} /> },
  ];

  return (
    <div className="relative min-h-screen">
      <AuroraBackground />
      <header className="glass border-b border-white/5 sticky top-0 z-40">
        <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onExit}
              className="group inline-flex items-center gap-2 text-sm text-base-300 hover:text-white transition-colors"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              View site
            </button>
            <span className="text-base-700">/</span>
            <span className="font-mono text-sm text-white">Admin Dashboard</span>
          </div>
          <button
            onClick={handleSignOut}
            className="inline-flex items-center gap-2 text-sm text-base-300 hover:text-rose-accent-400 transition-colors"
          >
            <LogOut size={16} />
            Sign out
          </button>
        </div>
      </header>

      <div className="relative mx-auto max-w-6xl px-6 py-8">
        <div className="flex flex-wrap gap-1 mb-8 border-b border-white/5 pb-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-t-lg text-sm font-medium transition-all ${
                tab === t.id
                  ? 'text-white bg-base-800/60 border-b-2 border-teal-accent-500'
                  : 'text-base-400 hover:text-white'
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'profile' && profile && (
          <ProfileEditor profile={profile} onSaved={loadData} />
        )}
        {tab === 'projects' && (
          <ProjectsManager projects={projects} onChanged={loadData} />
        )}
        {tab === 'skills' && <SkillsManager skills={skills} onChanged={loadData} />}
        {tab === 'cv' && profile && <CvManager profile={profile} onSaved={loadData} />}
      </div>
    </div>
  );
}

/* ---------- Profile Editor ---------- */

function ProfileEditor({ profile, onSaved }: { profile: Profile; onSaved: () => void }) {
  const [form, setForm] = useState(profile);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const update = (key: keyof Profile, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.updateProfile({
        name: form.name,
        title: form.title,
        bio: form.bio,
        email: form.email,
        phone: form.phone,
        location: form.location,
        avatar_url: form.avatar_url || null,
        github_url: form.github_url,
        linkedin_url: form.linkedin_url,
        website_url: form.website_url,
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
      onSaved();
    } catch (err) {
      console.error('Failed to save profile:', err);
    } finally {
      setSaving(false);
    }
  };

  const fields: { key: keyof Profile; label: string; placeholder: string }[] = [
    { key: 'name', label: 'Full Name', placeholder: 'Jane Doe' },
    { key: 'title', label: 'Professional Title', placeholder: 'Full-Stack Engineer' },
    { key: 'email', label: 'Email', placeholder: 'jane@example.com' },
    { key: 'phone', label: 'Phone', placeholder: '+1 555 000 0000' },
    { key: 'location', label: 'Location', placeholder: 'San Francisco, CA' },
    { key: 'avatar_url', label: 'Profile Photo URL', placeholder: 'https://...' },
    { key: 'github_url', label: 'GitHub URL', placeholder: 'https://github.com/...' },
    { key: 'linkedin_url', label: 'LinkedIn URL', placeholder: 'https://linkedin.com/in/...' },
    { key: 'website_url', label: 'Website URL', placeholder: 'https://...' },
  ];

  return (
    <div className="max-w-3xl">
      <h2 className="text-xl font-bold text-white mb-6">Edit Profile</h2>
      <div className="gradient-border rounded-2xl glass p-6 space-y-4">
        {fields.map((f) => (
          <Field key={f.key} label={f.label}>
            <input
              type="text"
              value={(form[f.key] as string) ?? ''}
              onChange={(e) => update(f.key, e.target.value)}
              placeholder={f.placeholder}
              className="input"
            />
          </Field>
        ))}
        <Field label="Bio">
          <textarea
            value={form.bio}
            onChange={(e) => update('bio', e.target.value)}
            rows={5}
            placeholder="Write a short bio about yourself..."
            className="input resize-none"
          />
        </Field>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <button
          onClick={handleSave}
          disabled={saving}
          className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-teal-accent-500 to-emerald-accent-500 hover:from-teal-accent-400 hover:to-emerald-accent-400 disabled:opacity-50 text-base-950 text-sm font-semibold transition-all overflow-hidden"
        >
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:translate-x-full transition-transform duration-700" />
          {saving ? 'Saving...' : <><Save size={16} /> Save Changes</>}
        </button>
        {saved && (
          <span className="inline-flex items-center gap-1 text-sm text-emerald-accent-400 animate-fade-in">
            <Check size={16} /> Saved
          </span>
        )}
      </div>
    </div>
  );
}

/* ---------- Projects Manager ---------- */

function ProjectsManager({
  projects,
  onChanged,
}: {
  projects: Project[];
  onChanged: () => void;
}) {
  const [editing, setEditing] = useState<Project | null>(null);
  const [creating, setCreating] = useState(false);

  const blank: Project = {
    id: '',
    title: '',
    description: '',
    tech_stack: [],
    image_url: null,
    live_url: null,
    repo_url: null,
    featured: false,
    sort_order: projects.length,
    created_at: '',
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Projects ({projects.length})</h2>
        <button
          onClick={() => {
            setEditing(blank);
            setCreating(true);
          }}
          className="group inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-teal-accent-500 to-emerald-accent-500 hover:from-teal-accent-400 hover:to-emerald-accent-400 text-base-950 text-sm font-semibold transition-all"
        >
          <Plus size={16} className="group-hover:rotate-90 transition-transform duration-300" /> Add Project
        </button>
      </div>

      {projects.length === 0 ? (
        <p className="text-base-400">No projects yet. Click "Add Project" to create one.</p>
      ) : (
        <div className="space-y-3">
          {projects.map((p) => (
            <div
              key={p.id}
              className="group flex items-center gap-4 rounded-xl gradient-border glass p-4 hover:scale-[1.01] transition-transform"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-white truncate">{p.title}</h3>
                  {p.featured && (
                    <Star size={14} className="fill-amber-accent-400 text-amber-accent-400 shrink-0" />
                  )}
                </div>
                <p className="text-sm text-base-400 truncate">{p.description}</p>
                {p.tech_stack.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {p.tech_stack.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded text-xs font-mono bg-teal-accent-500/10 text-teal-accent-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {p.live_url && (
                  <a
                    href={p.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-base-400 hover:text-white transition-colors"
                  >
                    <ExternalLink size={16} />
                  </a>
                )}
                <button
                  onClick={() => {
                    setEditing(p);
                    setCreating(false);
                  }}
                  className="p-2 text-base-400 hover:text-teal-accent-400 transition-colors"
                >
                  <Pencil size={16} />
                </button>
                <button
                  onClick={async () => {
                    if (!confirm(`Delete "${p.title}"?`)) return;
                    await api.deleteProject(p.id);
                    onChanged();
                  }}
                  className="p-2 text-base-400 hover:text-rose-accent-400 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <ProjectModal
          project={editing}
          isNew={creating}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            onChanged();
          }}
        />
      )}
    </div>
  );
}

function ProjectModal({
  project,
  isNew,
  onClose,
  onSaved,
}: {
  project: Project;
  isNew: boolean;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [form, setForm] = useState(project);
  const [techInput, setTechInput] = useState(project.tech_stack.join(', '));
  const [saving, setSaving] = useState(false);
  const [uploadingImg, setUploadingImg] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const imgInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = async (file: File) => {
    setUploadingImg(true);
    setError(null);
    try {
      const { url } = await api.uploadImage(file);
      setForm((f) => ({ ...f, image_url: url }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Image upload failed');
    } finally {
      setUploadingImg(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    const payload = {
      title: form.title,
      description: form.description,
      tech_stack: techInput.split(',').map((t) => t.trim()).filter(Boolean),
      image_url: form.image_url || null,
      live_url: form.live_url || null,
      repo_url: form.repo_url || null,
      featured: form.featured,
      sort_order: form.sort_order,
    };
    try {
      if (isNew) {
        await api.createProject(payload);
      } else {
        await api.updateProject(form.id, payload);
      }
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-base-950/80 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl gradient-border glass-strong p-6 animate-scale-in">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-bold text-white">
            {isNew ? 'New Project' : 'Edit Project'}
          </h3>
          <button onClick={onClose} className="text-base-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4">
          <Field label="Title">
            <input
              className="input"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Project name"
            />
          </Field>
          <Field label="Description">
            <textarea
              className="input resize-none"
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="What does this project do?"
            />
          </Field>
          <Field label="Tech Stack (comma separated)">
            <input
              className="input"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              placeholder="React, Node, MongoDB"
            />
          </Field>
          <Field label="Project Cover Image">
            <div className="space-y-2">
              <div className="flex gap-2">
                <input
                  className="input flex-1"
                  value={form.image_url ?? ''}
                  onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                  placeholder="Paste URL or upload local image..."
                />
                <input
                  ref={imgInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleImageUpload(file);
                  }}
                />
                <button
                  type="button"
                  onClick={() => imgInputRef.current?.click()}
                  disabled={uploadingImg}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-base-800 hover:bg-base-700 text-white text-xs font-medium border border-white/10 shrink-0 transition-colors"
                >
                  <Upload size={14} />
                  {uploadingImg ? 'Uploading...' : 'Upload Image'}
                </button>
              </div>
              {form.image_url && (
                <div className="relative h-32 rounded-lg overflow-hidden border border-white/10 bg-base-950/50 flex items-center justify-center">
                  <img src={form.image_url} alt="Project Preview" className="h-full w-full object-cover" />
                </div>
              )}
            </div>
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Live URL">
              <input
                className="input"
                value={form.live_url ?? ''}
                onChange={(e) => setForm({ ...form, live_url: e.target.value })}
                placeholder="https://..."
              />
            </Field>
            <Field label="Repo URL">
              <input
                className="input"
                value={form.repo_url ?? ''}
                onChange={(e) => setForm({ ...form, repo_url: e.target.value })}
                placeholder="https://github.com/..."
              />
            </Field>
          </div>
          <Field label="Sort Order">
            <input
              type="number"
              className="input"
              value={form.sort_order}
              onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })}
            />
          </Field>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              className="w-4 h-4 accent-teal-accent-500"
            />
            <span className="text-sm text-base-200">Featured project</span>
          </label>
        </div>

        {error && (
          <p className="mt-4 text-sm text-rose-accent-400 bg-rose-accent-500/10 border border-rose-accent-500/20 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm text-base-300 hover:text-white transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving || !form.title || !form.description}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-gradient-to-r from-teal-accent-500 to-emerald-accent-500 hover:from-teal-accent-400 hover:to-emerald-accent-400 disabled:opacity-50 text-base-950 text-sm font-semibold transition-all"
          >
            {saving ? 'Saving...' : <><Save size={16} /> Save</>}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Skills Manager ---------- */

function SkillsManager({ skills, onChanged }: { skills: Skill[]; onChanged: () => void }) {
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [adding, setAdding] = useState(false);

  const handleAdd = async () => {
    if (!newName.trim() || !newCategory.trim()) return;
    setAdding(true);
    try {
      await api.createSkill({
        name: newName.trim(),
        category: newCategory.trim(),
        sort_order: skills.length,
      });
      setNewName('');
      setNewCategory('');
      onChanged();
    } catch (err) {
      console.error('Failed to add skill:', err);
    } finally {
      setAdding(false);
    }
  };

  const categories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <div>
      <h2 className="text-xl font-bold text-white mb-6">Skills ({skills.length})</h2>

      <div className="gradient-border rounded-xl glass p-4 mb-6">
        <div className="grid sm:grid-cols-[1fr_1fr_auto] gap-3 items-end">
          <Field label="Skill Name">
            <input
              className="input"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. React"
            />
          </Field>
          <Field label="Category">
            <input
              className="input"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              placeholder="e.g. Frontend"
              list="skill-cats"
            />
            <datalist id="skill-cats">
              {categories.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </Field>
          <button
            onClick={handleAdd}
            disabled={adding || !newName.trim() || !newCategory.trim()}
            className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-teal-accent-500 to-emerald-accent-500 hover:from-teal-accent-400 hover:to-emerald-accent-400 disabled:opacity-50 text-base-950 text-sm font-semibold transition-all"
          >
            <Plus size={16} className="group-hover:rotate-90 transition-transform duration-300" /> Add
          </button>
        </div>
      </div>

      {categories.length === 0 ? (
        <p className="text-base-400">No skills yet. Add your first skill above.</p>
      ) : (
        <div className="space-y-6">
          {categories.map((cat) => (
            <div key={cat}>
              <h3 className="text-sm font-semibold text-base-300 mb-2 uppercase tracking-wider">
                {cat}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills
                  .filter((s) => s.category === cat)
                  .map((s) => (
                    <span
                      key={s.id}
                      className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-base-800/60 border border-white/5 text-sm text-base-200 hover:border-teal-accent-500/30 transition-colors"
                    >
                      {s.name}
                      <button
                        onClick={async () => {
                          await api.deleteSkill(s.id);
                          onChanged();
                        }}
                        className="text-base-500 hover:text-rose-accent-400 transition-colors"
                      >
                        <X size={14} />
                      </button>
                    </span>
                  ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- CV Manager ---------- */

function CvManager({ profile, onSaved }: { profile: Profile; onSaved: () => void }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (file: File) => {
    setUploading(true);
    setError(null);
    setSuccess(false);

    try {
      const { url } = await api.uploadCV(file);
      await api.updateProfile({ cv_url: url });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async () => {
    if (!profile.cv_url) return;
    if (!confirm('Remove the current CV?')) return;
    await api.updateProfile({ cv_url: null });
    onSaved();
  };

  return (
    <div className="max-w-2xl">
      <h2 className="text-xl font-bold text-white mb-6">CV / Resume</h2>

      <div
        className={`rounded-2xl border-2 border-dashed p-10 text-center transition-all duration-300 ${
          dragOver
            ? 'border-teal-accent-500 bg-teal-accent-500/10 scale-[1.02]'
            : 'border-white/10 hover:border-teal-accent-500/40 bg-base-900/30'
        }`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          const file = e.dataTransfer.files[0];
          if (file) handleUpload(file);
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.doc,.docx"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleUpload(file);
          }}
        />
        <div className="relative inline-block mb-4">
          <FileText size={48} className="text-teal-accent-400" />
          {uploading && (
            <span className="absolute -inset-2 rounded-full border-2 border-teal-accent-500 border-t-transparent animate-spin-slow" />
          )}
        </div>
        <p className="text-base-200 mb-1">
          {uploading ? 'Uploading...' : 'Drag & drop your CV here'}
        </p>
        <p className="text-sm text-base-500 mb-4">PDF, DOC, or DOCX</p>
        <button
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-teal-accent-500 to-emerald-accent-500 hover:from-teal-accent-400 hover:to-emerald-accent-400 disabled:opacity-50 text-base-950 text-sm font-semibold transition-all"
        >
          <Upload size={16} className="group-hover:-translate-y-0.5 transition-transform" /> Choose File
        </button>
      </div>

      {error && (
        <p className="mt-4 text-sm text-rose-accent-400 bg-rose-accent-500/10 border border-rose-accent-500/20 rounded-lg px-3 py-2">
          {error}
        </p>
      )}
      {success && (
        <p className="mt-4 inline-flex items-center gap-1 text-sm text-emerald-accent-400 animate-fade-in">
          <Check size={16} /> CV uploaded successfully!
        </p>
      )}

      {profile.cv_url && (
        <div className="mt-6 gradient-border rounded-xl glass p-4 flex items-center gap-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-accent-500/15 text-teal-accent-400 shrink-0">
            <FileText size={22} />
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-white font-medium">Current CV</p>
            <a
              href={profile.cv_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-base-400 hover:text-teal-accent-400 truncate block"
            >
              {profile.cv_url}
            </a>
          </div>
          <a
            href={profile.cv_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-base-200 hover:text-white border border-white/10 hover:border-teal-accent-500/40 transition-colors"
          >
            <ExternalLink size={14} /> View
          </a>
          <button
            onClick={handleDelete}
            className="p-2 text-base-400 hover:text-rose-accent-400 transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------- Shared small components ---------- */

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-xs font-medium text-base-300 mb-1.5">{label}</span>
      {children}
    </label>
  );
}
