// import express from "express";
// import pool from "./config/db.js"
// import authRoutes from "./routes/authRoutes.js";

// const app=express();
// app.use (express.json());
// app.use("/api/auth", authRoutes);

// app.get("/",(req,res)=>
// {
//     res.send("student management system");
// });

// app.get("/api/students", async (req, res) => {
//    try{
//        const result=await pool.query
//        ("SELECT * FROM sql_practice_students");
//        res.status(200).json(result.rows);
//    } catch (error) {
//        console.error("Error fetching students", error);
//        res.status(500).json({ error: "Failed to fetch students" });
//    }
// })

// const PORT=process.env.PORT || 3000;
// app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`);
// });



             


import express from "express";
import cors from "cors";
import pool from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

// CORS Configuration
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

// Middleware
app.use(express.json());

// Auth Routes
app.use("/api/auth", authRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("Student Management System");
});

// Students API
app.get("/api/students", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM sql_practice_students"
        );

        res.status(200).json(result.rows);

    } catch (error) {
        console.error("Error fetching students:", error);

        res.status(500).json({
            error: "Failed to fetch students"
        });
    }
});

// Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


                   