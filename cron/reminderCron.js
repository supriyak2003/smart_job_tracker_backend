const cron = require('node-cron');
const Job = require('../models/Job');
const User = require('../models/User');
const sendReminderEmail = require('../utils/emailService');

const startReminderCron = () => {
  // Run every day at 9:00 AM server time
  cron.schedule('0 9 * * *', async () => {
    console.log('Running daily follow-up check...');
    try {
      // Find jobs in 'Interview' status updated roughly 1 day ago (between 24 - 48 hours ago)
      const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
      const twoDaysAgo = new Date(Date.now() - 48 * 60 * 60 * 1000);

      const interviewJobs = await Job.find({
        status: 'Interview',
        updatedAt: { $gte: twoDaysAgo, $lte: oneDayAgo },
      }).populate('user', 'email name');

      if (interviewJobs.length > 0) {
        console.log(`Found ${interviewJobs.length} potential candidates for follow-up reminders.`);
        
        for (const job of interviewJobs) {
          if (job.user && job.user.email) {
            await sendReminderEmail(job.user.email, job);
          }
        }
      } else {
        console.log('No interview follow-ups needed today.');
      }
    } catch (error) {
      console.error('Error executing daily reminder cron job: ', error);
    }
  });

  console.log('Automated reminder CRON interval initialized.');
};

module.exports = startReminderCron;
