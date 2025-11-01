import express from "express";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();

// EJS Setup
app.set("view engine", "ejs");

// Path setup for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

// Routes
app.get("/", (req, res) => res.render("index", { title: "Home" }));
app.get("/projects", (req, res) => res.render("projects", { title: "Projects" }));
app.get("/skills", (req, res) => res.render("skills", { title: "Skills" }));
app.get("/contact", (req, res) => res.render("contact", { title: "Contact" }));

// Contact form POST route
app.post("/send", async (req, res) => {
  const { name, email, message } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: email,
      to: process.env.EMAIL_USER,
      subject: `Portfolio Contact from ${name}`,
      text: message,
    });

    res.render("contact", { title: "Contact", success: "Message sent successfully!" });
  } catch (error) {
    console.error(error);
    res.render("contact", { title: "Contact", error: "Failed to send message. Try again later." });
  }
});

// Server start
const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
