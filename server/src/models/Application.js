import mongoose from 'mongoose';

export const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

const schema = new mongoose.Schema(
  {
    company: { type: String, required: [true, 'Company is required'], trim: true, maxlength: 80 },
    role: { type: String, required: [true, 'Role is required'], trim: true, maxlength: 80 },
    status: { type: String, enum: { values: STATUSES, message: 'Invalid status' }, default: 'Applied' },
    appliedOn: { type: Date, default: Date.now },
    notes: { type: String, trim: true, maxlength: 500, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('Application', schema);
