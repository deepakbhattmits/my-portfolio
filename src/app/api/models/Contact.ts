import mongoose from 'mongoose';

const ContactSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    subject: { type: String, default: '' },
    message: { type: String, required: true }
}, {
    timestamps: true // ऑटोमैटिक createdAt और updatedAt फील्ड्स बनाएगा
});

// Next.js में पुराना मॉडल इस्तेमाल करें या नया बनाएं (ताकि रीलोड एरर न आए)
export default mongoose.models.Contact || mongoose.model('Contact', ContactSchema);
