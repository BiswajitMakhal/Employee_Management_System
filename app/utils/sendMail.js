const transporter = require("../config/mailConfig");
const userModel = require('../models/userModel')

const sendEmail = async (req, user,generatedPassword) => {
  const emailBody = `
            <h3>Welcome to the Team, ${user.name}!</h3>
            <p>Your account has been created.</p>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Password:</strong> ${generatedPassword}</p>
            <p>Please login and change your password immediately.</p>
        `;
  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: user.email,
    subject: "Your Credential",
    text: "",
    html: emailBody,
  });
};

module.exports = sendEmail;
