import mongoose from 'mongoose';

const { Schema } = mongoose;

const userSchema = new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true, unique: true, index: true },
  passwordHash: { type: String, required: true },
  timezone: { type: String, required: true }, 
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('User', userSchema);