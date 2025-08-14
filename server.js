const express = require("express");
const nodemailer = require("nodemailer");
const { google } = require("googleapis");
const bodyParser = require("body-parser");
const path = require("path");
require("dotenv").config();
const cors = require("cors");

const exp = express();
exp.use(express.json());
exp.use(cors());

// Set up OAuth2 client
const oAuth2Client = new google.auth.OAuth2(
  process.env.CLIENT_ID,
  process.env.CLIENT_SECRET,
  process.env.REDIRECT_URI
);

oAuth2Client.setCredentials({
  refresh_token: process.env.REFRESH_TOKEN
});

exp.post("/send-mail", async (req, res) => {
  const { name, email, age, gender, year, branch, Specialization, courseOffering } = req.body;

  try {
    // Get a new access token
    const accessToken = await oAuth2Client.getAccessToken();

    // Create transporter with OAuth2
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        type: "OAuth2",
        user: "surajsinghotheruses@gmail.com",
        clientId: process.env.CLIENT_ID,
        clientSecret: process.env.CLIENT_SECRET,
        refreshToken: process.env.REFRESH_TOKEN,
        accessToken: accessToken.token
      }
    });

    // Email options
    const mailOptions = {
      from: "surajsinghotheruses@gmail.com",
      to: "vaibhavmishra.learning@gmail.com",
      subject: "Registration for Course",
      text: `There is Registration Request coming from ${name} (${email}).\n\nDetails:\n- Age: ${age}\n- Gender: ${gender}\n- Year: ${year}\n- Branch: ${branch}\n- Specialization: ${Specialization}\n- Course Offering: ${courseOffering}`
    };

    // Send email
    await transporter.sendMail(mailOptions);
    res.status(200).send("Registration successful and email sent.");
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).send("Error sending email.");
  }
});

const PORT = process.env.PORT || 3000;
exp.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});