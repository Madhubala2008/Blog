
const express = require("express");
const cors = require("cors");

require("./database");

const authRoutes = require("./routes/auth");
const blogRoutes = require("./routes/blogs");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api", authRoutes);
app.use("/api", blogRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to INKORA Backend!");
});

// Test API
app.get("/api/test", (req, res) => {
    res.json({
        message: "INKORA API is working successfully!"
    });
});

// Server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`INKORA server running on http://localhost:${PORT}`);
});



