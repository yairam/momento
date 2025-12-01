# Exciting Moments Logger

A beautiful web application to log exciting moments from your day and generate AI-powered weekly summaries.

## Features

- 📝 **Log Moments**: Capture exciting moments throughout your week
- 🤖 **AI Summaries**: Generate personalized weekly summaries using GPT-4
- 💾 **Persistent Storage**: SQLite database stores your moments securely
- 🎨 **Modern UI**: Clean, responsive design built with React and Tailwind CSS

## Setup

### Prerequisites

- Node.js (v16 or higher)
- OpenAI API Key ([Get one here](https://platform.openai.com/api-keys))

### Installation

1. **Clone or navigate to the project directory**

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure your OpenAI API Key**:
   
   Open the `.env` file and add your OpenAI API key:
   ```
   OPENAI_API_KEY=sk-your-actual-api-key-here
   ```

   > **Note**: Keep your API key private and never commit it to version control.

### Running the Application

You need to run both the backend server and the frontend development server:

1. **Start the backend server** (in one terminal):
   ```bash
   node server/index.js
   ```
   
   You should see: `Server running at http://localhost:3000`

2. **Start the frontend** (in another terminal):
   ```bash
   npm run dev
   ```
   
   Open the URL shown in the terminal (usually `http://localhost:5173`)

## Usage

1. **Log a Moment**: Type an exciting moment from your day in the text area and click the send button
2. **View Your Moments**: See all your logged moments displayed below the input
3. **Generate Summary**: Click the "Summary" tab and then "Generate Summary" to get an AI-powered reflection on your week

## Technical Stack

- **Frontend**: React, Vite, Tailwind CSS
- **Backend**: Express.js, SQLite
- **AI**: OpenAI GPT-4o-mini
- **Icons**: Lucide React

## Cost Considerations

Each AI summary generation makes a call to OpenAI's API. With GPT-4o-mini, this typically costs $0.01-0.03 per summary. Monitor your usage at [OpenAI's usage dashboard](https://platform.openai.com/usage).

## Troubleshooting

- **"Unable to generate AI summary"**: Check that your `OPENAI_API_KEY` is correctly set in the `.env` file
- **Port already in use**: The backend runs on port 3000 and frontend on 5173. Make sure these ports are available
- **No moments found**: The summary only includes moments from the past 7 days

## License

MIT
