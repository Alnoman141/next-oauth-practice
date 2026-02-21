import mongoose from "mongoose"

export const connectToDatabase = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI)
    return conn
  } catch (error) {
    console.error("Error connecting to MongoDB:", error)
    throw new Error("Failed to connect to MongoDB")
  }
}
