import mongoose from 'mongoose';

const SessionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    minlength: [3, 'Title must be at least 3 characters']
  },
  topic: {
    type: String,
    required: [true, 'Topic is required'],
    enum: ['React', 'Node', 'Database', 'Other']
  },
  hours: {
    type: Number,
    required: [true, 'Hours are required'],
    min: [1, 'Hours must be at least 1'],
    max: [24, 'Hours cannot exceed 24']
  },
  notes: {
    type: String,
    default: ''
  },
  completed: {
    type: Boolean,
    default: false
  },
  date: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

export default mongoose.model('Session', SessionSchema);