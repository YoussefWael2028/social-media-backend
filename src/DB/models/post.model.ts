import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  content: { type: String, required: true },
  createdBy: { type: mongoose.Types.ObjectId, ref: 'User', required: true },
  likes: [{ type: mongoose.Types.ObjectId, ref: 'User' }],
  comments: [
  {
    text: String,
    user: { type: mongoose.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now }
  }
]
}, { timestamps: true });


export const Post = mongoose.model('Post', postSchema);
