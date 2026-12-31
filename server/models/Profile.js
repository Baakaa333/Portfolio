import mongoose from 'mongoose'

const profileSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, default: 'primary' },
    meta: { type: Object, required: true },
    roles: { type: [Object], default: [] },
    about: { type: String, default: '' },
    aboutSystem: { type: String, default: '' },
    education: { type: [Object], default: [] },
    skillCategories: { type: [Object], default: [] },
    skills: { type: [Object], default: [] },
    projects: { type: [Object], default: [] },
    labs: { type: [Object], default: [] },
    experience: { type: [Object], default: [] },
    classifiedLogs: { type: [String], default: [] },
    codeSnippets: { type: [Object], default: [] },
    pgpPublicKey: { type: String, default: '' },
  },
  { timestamps: true }
)

export default mongoose.model('Profile', profileSchema)
