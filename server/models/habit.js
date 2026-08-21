import mongoose from 'mongoose';

const { Schema } = mongoose;

const habitSchema = new Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, trim: true },
  owner: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  createdAt: { type: Date, default: Date.now }
});


habitSchema.index({ owner: 1, name: 1 }, { unique: true });

export default mongoose.model('Habit', habitSchema);