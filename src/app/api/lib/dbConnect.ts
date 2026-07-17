import mongoose from 'mongoose';

const dbConnect = async (): Promise<void> => {
    try {
        // अगर पहले से कनेक्टेड है, तो दोबारा कनेक्ट न करें
        if (mongoose.connection.readyState >= 1) return;

        // MongoDB से कनेक्ट करें
        await mongoose.connect(process.env.MONGO_URI as string, {
            retryWrites: false,
        });
        console.log("🟢 MongoDB Connected Successfully");
    } catch (error) {
        console.error("🔴 DB Connection Failed:", error);
        throw new Error("Database connection error");
    }
};

export default dbConnect;
