import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  title: string;
  description: string;
  ownerId: mongoose.Types.ObjectId;
  requiredSkills: string[];
  roleQuotas: { role: string; filled: boolean }[];
  isAbandoned: boolean; 
}

const ProjectSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  ownerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  requiredSkills: { type: [String], required: true },
  roleQuotas: [{ role: String, filled: { type: Boolean, default: false } }],
  isAbandoned: { type: Boolean, default: false }
});

export default mongoose.model<IProject>('Project', ProjectSchema);


