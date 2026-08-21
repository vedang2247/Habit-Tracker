import mongoose from 'mongoose';

const { Schema } = mongoose;

const checkInSchema = new Schema({
  habit: { type: Schema.Types.ObjectId, ref: 'Habit', required: true, index: true },
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  timestamp_utc: { type: Date, required: true },
  local_date_string: { type: String, required: true } // format: 'YYYY-MM-DD'
});


checkInSchema.index({ habit: 1, local_date_string: 1 }, { unique: true });

export default mongoose.model('CheckIn', checkInSchema);