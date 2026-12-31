import 'dotenv/config'
import mongoose from 'mongoose'
import Profile from './models/Profile.js'
import { SEED_PROFILE } from './data/seedProfile.js'

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/baakaa_portfolio'

async function seed() {
  await mongoose.connect(MONGODB_URI)
  await Profile.findOneAndUpdate({ slug: 'primary' }, SEED_PROFILE, {
    upsert: true,
    new: true,
  })
  console.log('Seeded primary profile into MongoDB.')
  await mongoose.disconnect()
}

seed().catch((err) => {
  console.error('Seed failed:', err.message)
  process.exit(1)
})
