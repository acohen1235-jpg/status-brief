# Status Brief

Status Brief is a small automation tool that takes weekly team updates, uses AI to turn them into a clean summary, and posts it directly to a Slack channel — all with one command.

---

## What it does

1. Reads a list of team member updates (what they worked on, what's in progress, any blockers)
2. Sends those updates to Claude (Anthropic's AI) with instructions to format them into a polished, easy-to-read brief
3. Posts the finished brief to a Slack channel of your choice

---

## What you need before getting started

- **Node.js** — the tool that runs the code (already installed if you followed the setup steps)
- **An Anthropic API key** — gives you access to Claude. Sign up at [anthropic.com](https://www.anthropic.com)
- **A Slack bot token** — lets the tool post to your Slack workspace. Your Slack admin can create one, or see [Slack's documentation](https://api.slack.com/authentication/basics)
- **A Slack channel** — the channel where the brief will be posted (the bot must be invited to it)

---

## Setup

### 1. Download the project files

Make sure you have the `status-brief` folder on your computer with all the files inside it.

### 2. Install dependencies

Open your Terminal, navigate to the project folder, and run:

```
cd /Applications/Claude/status-brief
npm install
```

This downloads the small libraries the tool needs to run. You only need to do this once.

### 3. Add your credentials

Open the `.env` file inside the `status-brief` folder. It looks like this:

```
ANTHROPIC_API_KEY=
SLACK_BOT_TOKEN=
SLACK_CHANNEL=
```

Fill in each value after the `=` sign:

- **ANTHROPIC_API_KEY** — your Anthropic API key
- **SLACK_BOT_TOKEN** — your Slack bot token (starts with `xoxb-`)
- **SLACK_CHANNEL** — the name of your Slack channel, without the `#` (e.g. `status-brief`)

---

## How to run it

Once your credentials are in place, run this command in your Terminal:

```
node index.js
```

The tool will process the updates and post the brief to Slack. You should see a confirmation message in the Terminal when it's done.

---

## Customizing the team updates

The team updates are written directly in `index.js`. To change them, open that file and look for the section near the top that lists names and bullet points. Edit the names and bullets to reflect your actual team's updates each week.

---

## Troubleshooting

**"Request failed" or a Slack error message**
- Double-check that your `SLACK_BOT_TOKEN` is correct and hasn't expired
- Make sure the bot has been invited to the Slack channel you specified
- Confirm the channel name in `.env` does not include a `#`

**"Cannot find module" error**
- Run `npm install` again from inside the `status-brief` folder

**No message appears in Slack but Terminal says "Done"**
- Check that you're looking in the right Slack channel
- Make sure the channel name in `.env` matches exactly
