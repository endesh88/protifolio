import mongoose from 'mongoose';

const ProfileSchema = new mongoose.Schema(
  {
    profileId: { type: Number, default: 1, unique: true },
    name: { type: String, default: 'Endeshaw Melkamu' },
    title: { type: String, default: 'Full-Stack Engineer' },
    bio: { type: String, default: '' },
    email: { type: String, default: '' },
    phone: { type: String, default: '' },
    location: { type: String, default: '' },
    avatar_url: { type: String, default: null },
    github_url: { type: String, default: '' },
    linkedin_url: { type: String, default: '' },
    website_url: { type: String, default: '' },
    cv_url: { type: String, default: null },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

const ProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    tech_stack: { type: [String], default: [] },
    image_url: { type: String, default: null },
    live_url: { type: String, default: null },
    repo_url: { type: String, default: null },
    featured: { type: Boolean, default: false },
    sort_order: { type: Number, default: 0 },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

// Virtual id field formatted as string
ProjectSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
  },
});

const SkillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    proficiency: { type: Number, default: 3, min: 1, max: 5 },
    sort_order: { type: Number, default: 0 },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

SkillSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
  },
});

export const Profile = mongoose.model('Profile', ProfileSchema);
export const Project = mongoose.model('Project', ProjectSchema);
export const Skill = mongoose.model('Skill', SkillSchema);
