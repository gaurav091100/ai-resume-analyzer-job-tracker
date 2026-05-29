import mongoose from "mongoose";
import app from "./app.js";

const PORT = process.env.PORT || 5000;

try {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected successfully");
  app.listen(PORT, ()=>{
    console.log(`Server running on PORT ${PORT}`)
  })
} catch (error) {
  console.log(error);
}