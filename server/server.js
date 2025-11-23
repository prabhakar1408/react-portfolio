const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Create reusable transporter object using Gmail SMTP
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASSWORD, // Use App Password, not regular password
  },
});

// Verify transporter configuration
transporter.verify(function (error, success) {
  if (error) {
    console.log('Error with email configuration:', error);
  } else {
    console.log('Server is ready to send emails');
  }
});

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Validate input
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all fields',
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address',
      });
    }

    console.log('Processing contact form submission:');
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Message length:', message.length);

    // Email to yourself (notification)
    const notificationMailOptions = {
      from: `"Portfolio Contact Form" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER, // Send to yourself
      replyTo: email, // Allow replying directly to the sender
      subject: `Contact Form Submission from ${name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
      text: `
        New Contact Form Submission
        
        Name: ${name}
        Email: ${email}
        Message: ${message}
      `,
    };

    // Thank you email to the sender
    const thankYouMailOptions = {
      from: `"Prabhakar Jha" <${process.env.GMAIL_USER}>`,
      to: email, // Send to the person who submitted the form
      subject: `Thank you for contacting me, ${name}!`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Thank You for Reaching Out!</h2>
          <p>Dear ${name},</p>
          <p>Thank you for taking the time to contact me through my portfolio website. I have received your message and will get back to you as soon as possible.</p>
          <p>Your message:</p>
          <div style="background-color: #f5f5f5; padding: 15px; border-left: 4px solid #007bff; margin: 20px 0;">
            <p style="margin: 0; white-space: pre-wrap;">${message.replace(/\n/g, '<br>')}</p>
          </div>
          <p>I appreciate your interest and look forward to connecting with you soon!</p>
          <p>Best regards,<br><strong>Prabhakar Jha</strong></p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
          <p style="color: #666; font-size: 12px;">This is an automated response. Please do not reply to this email.</p>
        </div>
      `,
      text: `
        Thank You for Reaching Out!
        
        Dear ${name},
        
        Thank you for taking the time to contact me through my portfolio website. I have received your message and will get back to you as soon as possible.
        
        Your message:
        ${message}
        
        I appreciate your interest and look forward to connecting with you soon!
        
        Best regards,
        Prabhakar Jha
        
        ---
        This is an automated response. Please do not reply to this email.
      `,
    };

    // Send notification email to yourself
    let notificationSent = false;
    let thankYouSent = false;
    let errors = [];

    try {
      const notificationInfo = await transporter.sendMail(notificationMailOptions);
      console.log('Notification email sent:', notificationInfo.messageId);
      notificationSent = true;
    } catch (error) {
      console.error('Error sending notification email:', error);
      errors.push('Failed to send notification email: ' + error.message);
    }

    // Send thank you email to the sender
    try {
      const thankYouInfo = await transporter.sendMail(thankYouMailOptions);
      console.log('Thank you email sent:', thankYouInfo.messageId);
      console.log('Thank you email sent to:', email);
      thankYouSent = true;
    } catch (error) {
      console.error('Error sending thank you email:', error);
      console.error('Error details:', JSON.stringify(error, null, 2));
      errors.push('Failed to send thank you email: ' + error.message);
    }

    // Return success if at least notification email was sent
    if (notificationSent) {
      if (thankYouSent) {
        res.status(200).json({
          success: true,
          message: 'Thank you for your message! I will get back to you soon.',
        });
      } else {
        // Notification sent but thank you failed
        console.warn('Warning: Thank you email failed to send, but notification was sent');
        res.status(200).json({
          success: true,
          message: 'Thank you for your message! I will get back to you soon.',
          warning: 'Thank you email could not be sent, but your message was received.',
        });
      }
    } else {
      // Both failed
      res.status(500).json({
        success: false,
        message: 'Failed to send message. Please try again later.',
        errors: errors,
      });
    }
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send message. Please try again later.',
      error: error.message,
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

