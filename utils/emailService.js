const nodemailer = require('nodemailer');

const sendReminderEmail = async (userEmail, job) => {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: userEmail,
      subject: `TrackHire Reminder: Follow-up for ${job.company}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
          <div style="background-color: #4f46e5; padding: 20px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 24px;">TrackHire Reminder</h1>
          </div>
          <div style="padding: 30px; background-color: #ffffff;">
            <h2 style="color: #1e293b; margin-top: 0;">Follow-up Required!</h2>
            <p style="color: #475569; font-size: 16px; line-height: 1.6;">
              Hi there,
            </p>
            <p style="color: #475569; font-size: 16px; line-height: 1.6;">
              This is a smart reminder to send a follow-up email or message regarding your recent interview with <strong>${job.company}</strong> for the <strong>${job.role}</strong> position.
            </p>
            <div style="background-color: #f8fafc; border-left: 4px solid #4f46e5; padding: 15px; margin: 20px 0;">
              <p style="margin: 0; color: #334155;"><strong>AI Tip:</strong> Statistically, individuals who send a polite follow-up email 24-48 hours after their interview see a 15% increase in offer rates. Keep it concise, reiterate your interest, and thank them for their time!</p>
            </div>
            <p style="color: #475569; font-size: 16px; line-height: 1.6;">
              Good luck with your application!
            </p>
            <p style="color: #94a3b8; font-size: 14px; margin-top: 30px; border-top: 1px solid #e2e8f0; pt-4;">
              TrackHire Automated Alerts
            </p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`Reminder email successfully sent to ${userEmail} for ${job.company}`);
  } catch (error) {
    console.error('Error sending reminder email: ', error);
  }
};

module.exports = sendReminderEmail;
