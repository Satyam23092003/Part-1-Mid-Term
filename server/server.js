const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");


const authRoutes = require("./routes/auth.routes");

const userRoutes = require("./routes/user.routes");
const tipRoutes=require("./routes/tips.routes");
const activityRoutes=require('./routes/activity.routes');
const offsetRoutes=require("./routes/offset.routes");



const app = express();

// Connect to DB
connectDB();

// Middlewares
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());


// Routes

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/activities", activityRoutes);
app.use("/api/tips", tipRoutes);
app.use("/api/offset", offsetRoutes);


// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
