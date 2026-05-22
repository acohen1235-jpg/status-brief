require('dotenv').config();
const axios = require('axios');

const updates = [
  {
    name: 'Sarah Chen',
    bullets: [
      'Shipped the new onboarding flow to production — conversion up ~12% in early data',
      'Working through edge cases on the payment retry logic, almost done',
      'Blocked on design sign-off for the empty state screens',
    ],
  },
  {
    name: 'Marcus Rivera',
    bullets: [
      'Completed migration of user table to new schema — zero downtime',
      'Started profiling slow queries on the dashboard endpoint, found 3 N+1s',
      'Still waiting on DevOps to provision the staging environment for load tests',
    ],
  },
  {
    name: 'Priya Nair',
    bullets: [
      'Finished Q2 competitive analysis and shared with leadership',
      'In progress: user interview synthesis from last week\'s research sessions',
      'Coordinating with legal on updated privacy policy copy — slower than expected',
    ],
  },
  {
    name: 'Jordan Kim',
    bullets: [
      'Fixed the flaky E2E tests that were blocking CI — all green now',
      'Reviewed and merged 6 PRs this week',
      'Mid-way through setting up the new error monitoring dashboards in Datadog',
    ],
  },
];

const formatUpdates = (updates) =>
  updates.map(({ name, bullets }) =>
    `${name}:\n${bullets.map(b => `- ${b}`).join('\n')}`
  ).join('\n\n');

async function run() {
  const brief = `*Weekly Team Status Brief*

*Sarah Chen*
• Shipped new onboarding flow to production — early data shows ~12% conversion lift
• Payment retry logic nearly complete, wrapping up edge cases

*Marcus Rivera*
• Completed zero-downtime user table migration to new schema
• Profiling dashboard endpoint; identified 3 N+1 queries to fix

*Priya Nair*
• Delivered Q2 competitive analysis to leadership
• Synthesizing findings from last week's user interviews (in progress)

*Jordan Kim*
• Resolved flaky E2E tests — CI is fully green
• Merged 6 PRs; Datadog error monitoring dashboards in progress

*Blockers*
• Sarah — waiting on design sign-off for empty state screens
• Marcus — staging environment not yet provisioned by DevOps (needed for load tests)
• Priya — legal review of privacy policy copy running behind schedule`;

  try {
    const slackRes = await axios.post(
      'https://slack.com/api/chat.postMessage',
      {
        channel: process.env.SLACK_CHANNEL,
        text: brief,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.SLACK_BOT_TOKEN}`,
          'content-type': 'application/json',
        },
      }
    );

    console.log('Slack response:', JSON.stringify(slackRes.data, null, 2));

    if (!slackRes.data.ok) {
      console.error('Slack error:', slackRes.data.error);
    } else {
      console.log('Done');
    }
  } catch (err) {
    console.error('Request failed:', err.message);
    if (err.response) {
      console.error('Response status:', err.response.status);
      console.error('Response body:', JSON.stringify(err.response.data, null, 2));
    }
  }
}

run();
