const express = require('express');
const mongoose = require('mongoose');

const app = express();


mongoose.connect('mongodb://127.0.0.1:27017/myDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB connected successfully"))
.catch((err) => console.error("❌ MongoDB connection error:", err));


const UserSchema = new mongoose.Schema({
  name: String,
  age: Number
});

const UserModel = mongoose.model("users", UserSchema);


app.get("/getUsers", async (req, res) => {
  try {
    const users = await UserModel.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});


app.listen(3001, () => {
  console.log("🚀 Server is running on http://localhost:3001");
});