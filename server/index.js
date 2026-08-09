import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { Profile, Project, Skill } from './models.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'portfolio-admin-secret-key-2026';

app.use(cors());
app.use(express.json());

// Ensure uploads folder exists
const uploadsDir = path.join(__dirname, '../uploads');
try {
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
} catch (err) {
  console.warn('Could not create uploads directory in serverless environment:', err.message);
}
app.use('/uploads', express.static(uploadsDir));

// Multer storage setup for CV and image uploads
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = `${file.fieldname}-${Date.now()}${ext}`;
    cb(null, uniqueName);
  },
});
const upload = multer({ storage });

// JWT auth middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Access token required' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid or expired token' });
    req.user = user;
    next();
  });
};

const defaultBio =
  'I am a high-impact Full-Stack Software Engineer dedicated to crafting end-to-end web applications with sleek user experiences and rock-solid backend architectures. Specialized in React, TypeScript, Node.js, Express, and MongoDB, I bridge the gap between intuitive UI design and scalable server-side systems. From architecting RESTful APIs and database schemas to optimizing web performance, I focus on delivering clean, maintainable, and production-ready software solutions.';

// Seed default profile
async function seedDefaultProfile() {
  try {
    let profile = await Profile.findOne({ profileId: 1 });
    if (!profile) {
      await Profile.create({
        profileId: 1,
        name: 'Endeshaw Melkamu',
        title: 'Full-Stack Engineer',
        bio: defaultBio,
        email: process.env.ADMIN_EMAIL || 'endeshawmelkamu3@gmail.com',
        location: 'Remote',
        github_url: 'https://github.com',
        linkedin_url: 'https://linkedin.com',
        website_url: '',
      });
      console.log('Seeded default profile in MongoDB.');
    } else if (!profile.bio || profile.bio.includes('Passionate') || !profile.bio.includes('high-impact')) {
      profile.bio = defaultBio;
      await profile.save();
      console.log('Updated profile bio in MongoDB.');
    }
  } catch (err) {
    console.error('Error seeding profile:', err);
  }
}

// Routes

// Admin Login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) {
    return res.status(500).json({ error: 'Admin credentials not configured in server environment' });
  }

  if (email?.trim().toLowerCase() === adminEmail.trim().toLowerCase() && password === adminPassword) {
    const token = jwt.sign({ email: adminEmail, role: 'admin' }, JWT_SECRET, { expiresIn: '7d' });
    return res.json({ token, user: { email: adminEmail } });
  }

  return res.status(401).json({ error: 'Invalid admin email or password' });
});

// Profile endpoints
app.get('/api/profile', async (_req, res) => {
  try {
    let profile = await Profile.findOne({ profileId: 1 });
    if (!profile) {
      profile = await Profile.create({ profileId: 1 });
    }
    const json = profile.toJSON();
    json.id = 1;
    res.json(json);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/profile', authenticateToken, async (req, res) => {
  try {
    const updateData = { ...req.body, updated_at: new Date() };
    delete updateData._id;
    delete updateData.id;
    const profile = await Profile.findOneAndUpdate({ profileId: 1 }, updateData, { new: true, upsert: true });
    const json = profile.toJSON();
    json.id = 1;
    res.json(json);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Projects endpoints
app.get('/api/projects', async (_req, res) => {
  try {
    const projects = await Project.find().sort({ sort_order: 1 });
    res.json(projects.map((p) => p.toJSON()));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/projects', authenticateToken, async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json(project.toJSON());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/projects/:id', authenticateToken, async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!project) return res.status(404).json({ error: 'Project not found' });
    res.json(project.toJSON());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/projects/:id', authenticateToken, async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ error: 'Project not found' });
    res.json({ message: 'Project deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Skills endpoints
app.get('/api/skills', async (_req, res) => {
  try {
    const skills = await Skill.find().sort({ sort_order: 1 });
    res.json(skills.map((s) => s.toJSON()));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/skills', authenticateToken, async (req, res) => {
  try {
    const skill = await Skill.create(req.body);
    res.status(201).json(skill.toJSON());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/skills/:id', authenticateToken, async (req, res) => {
  try {
    const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!skill) return res.status(404).json({ error: 'Skill not found' });
    res.json(skill.toJSON());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/skills/:id', authenticateToken, async (req, res) => {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id);
    if (!skill) return res.status(404).json({ error: 'Skill not found' });
    res.json({ message: 'Skill deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Upload endpoint for CV / Files
app.post('/api/upload/cv', authenticateToken, upload.single('cv'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  const fileUrl = `/uploads/${req.file.filename}`;
  res.json({ url: fileUrl });
});

// Upload endpoint for Images (Project cover images, avatars, etc.)
app.post('/api/upload/image', authenticateToken, upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image uploaded' });
  }
  const fileUrl = `/uploads/${req.file.filename}`;
  res.json({ url: fileUrl });
});

// Connect to MongoDB and start server
let isConnected = false;
async function connectDB() {
  if (isConnected || mongoose.connection.readyState >= 1) return;
  if (!process.env.MONGODB_URI) {
    console.error('Missing MONGODB_URI in environment variables.');
    return;
  }
  await mongoose.connect(process.env.MONGODB_URI);
  isConnected = true;
  await seedDefaultProfile();
}

// Middleware to ensure DB connection on serverless requests
app.use(async (_req, _res, next) => {
  await connectDB();
  next();
});

// Start standalone server locally
if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
  connectDB().then(() => {
    app.listen(PORT, () => {
      console.log(`Express server running on http://localhost:${PORT}`);
    });
  });
}

export default app;
