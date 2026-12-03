
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const connectDB = require("./db");

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/tasks", require("./routes/taskRoutes"));

app.get("/", (req, res) => {
    res.send("Get api working");
});

app.get("/api", (req, res) => {
    res.send("Hello from the backend");
});

// Start server
async function startServer() {
    await connectDB();

    app.listen(3000, () => {
        console.log("Server is running on port 3000");
    });
}

startServer().catch((error) => {
    console.error("Server failed to start:", error.message);
    process.exitCode = 1;
});
