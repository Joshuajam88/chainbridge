// const express = require("express");
// const app = express();
// const routes = require("./routes");

// app.use(express.json());
// app.use("/api", routes);

// app.listen(3000, () => console.log("Server running on port 3000"));

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const routes = require("./routes");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb+srv://joshuadrum089_db_user:bdglfmg1jipX9h1f@cluster0.geleemo.mongodb.net/?appName=Cluster0")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error(err));

// .then(() => console.log("MongoDB Connected"))
// .catch(err => console.log(err));

app.use("/api", routes);

app.listen(3000, () => console.log("Server running on http://localhost:3000"));

// const cors = require("cors");
// app.use(cors({ origin: "*" }));  // allow requests from frontend


const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
require("dotenv").config();

app.post("/api/contact", async (req, res) => {
  const { name, email, subject, message } = req.body;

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
      subject: `ChainBridge Contact: ${subject}`,
      html: `
        <h3>New Contact Message</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong><br/>${message}</p>
      `,
    });

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
