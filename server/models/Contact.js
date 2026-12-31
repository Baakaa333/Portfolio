import mongoose from 'mongoose'

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, maxlength: 200 },
    // Plaintext message is intentionally never persisted
    encryptedMessage: { type: String, required: true },
  },
  { timestamps: true }
)

export default mongoose.model('Contact', contactSchema)
