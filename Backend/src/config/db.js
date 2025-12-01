import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDb Connected Successfully");
  } catch (error) {
    console.error("Error Connecting to MongoDb", error);
    process.exit(1); // eXit with failure.
  }
};

