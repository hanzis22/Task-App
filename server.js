const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

/**
 * Nodemailer transporter using Gmail SMTP
 * Note: Uses Gmail App Password (not regular password)
 * See: https://support.google.com/accounts/answer/185833
 */
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASSWORD
  }
});

/**
 * Verify Gmail credentials on startup
 */
transporter.verify((error, success) => {
  if (error) {
    console.error('❌ Email service verification failed:', error.message);
  } else {
    console.log('✅ Email service ready to send notifications');
  }
});

/**
 * POST /api/send-email
 * Send notification email for task deadline
 *
 * Request body:
 * {
 *   recipient: "user@example.com",
 *   taskTitle: "Task Name",
 *   daysUntilDue: -1,
 *   type: "overdue|deadline-approaching"
 * }
 */
app.post('/api/send-email', async (req, res) => {
  try {
    const { recipient, taskTitle, daysUntilDue, type } = req.body;

    // Validate input
    if (!recipient || !taskTitle || daysUntilDue === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: recipient, taskTitle, daysUntilDue'
      });
    }

    // Build email subject and body based on type
    let subject, htmlBody;

    if (type === 'overdue') {
      subject = `⚠️ Task Overdue: "${taskTitle}"`;
      htmlBody = `
        <div style="font-family: Arial, sans-serif; color: #333;">
          <h2 style="color: #d32f2f;">Task Overdue!</h2>
          <p>The following task is now overdue:</p>
          <div style="background-color: #ffebee; padding: 15px; border-radius: 5px; margin: 15px 0;">
            <strong>Task:</strong> ${taskTitle}<br/>
            <strong>Status:</strong> <span style="color: #d32f2f;">OVERDUE</span>
          </div>
          <p>Please complete this task as soon as possible.</p>
          <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
          <p style="font-size: 12px; color: #999;">
            This is an automated notification from TaskHub.
          </p>
        </div>
      `;
    } else {
      // deadline-approaching
      subject = `📅 Deadline Reminder: "${taskTitle}" (${Math.abs(daysUntilDue)} day${Math.abs(daysUntilDue) !== 1 ? 's' : ''})`;
      htmlBody = `
        <div style="font-family: Arial, sans-serif; color: #333;">
          <h2 style="color: #1976d2;">Deadline Reminder</h2>
          <p>You have an upcoming deadline:</p>
          <div style="background-color: #e3f2fd; padding: 15px; border-radius: 5px; margin: 15px 0;">
            <strong>Task:</strong> ${taskTitle}<br/>
            <strong>Days until due:</strong> <span style="color: #1976d2; font-weight: bold;">${daysUntilDue} day${daysUntilDue !== 1 ? 's' : ''}</span>
          </div>
          <p>Make sure to complete this task on time!</p>
          <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
          <p style="font-size: 12px; color: #999;">
            This is an automated notification from TaskHub.
          </p>
        </div>
      `;
    }

    // Send email
    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: recipient,
      subject: subject,
      html: htmlBody
    };

    const info = await transporter.sendMail(mailOptions);

    console.log(`✅ Email sent to ${recipient}:`, info.messageId);

    res.json({
      success: true,
      message: 'Email sent successfully',
      messageId: info.messageId,
      recipient: recipient
    });
  } catch (error) {
    console.error('❌ Error sending email:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send email',
      error: error.message
    });
  }
});

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({ status: 'Backend server is running' });
});

/**
 * Start server
 */
app.listen(PORT, () => {
  console.log(`\n🚀 TaskHub Email Backend running at http://localhost:${PORT}`);
  console.log(`📧 Email endpoint: POST http://localhost:${PORT}/api/send-email\n`);
});
