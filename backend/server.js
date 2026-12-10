require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Student API is working");
});

app.post("/students", async (req, res) => {
    const {
        name,
        age,
        mark1,
        mark2,
        mark3,
        days_present,
        address
    } = req.body;

    const studentName = typeof name === "string" ? name.trim() : "";
    const studentAddress = typeof address === "string" ? address.trim() : "";
    const numericValues = { age, mark1, mark2, mark3, days_present };
    const hasInvalidNumber = Object.values(numericValues).some(
        (value) => typeof value !== "number" || !Number.isFinite(value)
    );

    if (
        !studentName ||
        studentName.length > 100 ||
        studentAddress.length > 255 ||
        hasInvalidNumber ||
        age < 1 ||
        !Number.isInteger(age) ||
        [mark1, mark2, mark3].some((mark) => mark < 0 || mark > 100) ||
        !Number.isInteger(mark1) ||
        !Number.isInteger(mark2) ||
        !Number.isInteger(mark3) ||
        days_present < 0
    ) {
        return res.status(400).json({
            message: "Enter a name, valid age, marks from 0 to 100, and non-negative days present."
        });
    }

    const total = mark1 + mark2 + mark3;
    const average = total / 3;
    const cgpa = average / 10;

    try {
        await db.execute(
            `INSERT INTO students
                (name, age, mark1, mark2, mark3, days_present, address, total, average, cgpa, attendance)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                studentName,
                age,
                mark1,
                mark2,
                mark3,
                days_present,
                studentAddress,
                total,
                average,
                cgpa,
                days_present
            ]
        );

        return res.status(201).json({
            message: "Student saved successfully",
            total,
            average: Number(average.toFixed(2)),
            cgpa: Number(cgpa.toFixed(2))
        });
    } catch (error) {
        console.error("Failed to save student:", error);
        return res.status(500).json({ message: "Could not save student. Check the database connection." });
    }
});

const port = Number(process.env.PORT) || 5000;

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
