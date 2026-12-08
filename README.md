# NexusAI — AI-Powered Chat Application

<p align="center">
  <img src="./Screenshots/chat.png" alt="NexusAI Chat Application Preview" width="100%" />
</p>

<p align="center">
  <strong>Modern UI · AI Conversations · Secure Authentication</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-Black?style=flat-square&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/AI-Gemini-4285F4?style=flat-square&logo=google&logoColor=white" alt="Google Gemini" />
</p>

## Overview

NexusAI is a modern AI-powered chat application designed to provide an intuitive and responsive conversational experience. It combines AI conversations, user authentication, and personalized account management in a clean and user-friendly interface.

## Features

- **AI Chat:** Interact with an AI model through a conversational interface.
- **Streaming Responses:** View AI responses as they are generated.
- **User Authentication:** Sign up, sign in, and sign out.
- **Google Sign-In:** Authenticate using a Google account.
- **Conversation Management:** Create, rename, search, and delete conversations.
- **User Dashboard:** View account information and profile details.
- **Responsive Design:** Optimized for desktop and mobile devices.
- **Markdown Rendering:** Display formatted AI responses.
- **Session Management:** Protect private pages using authentication.
- **Modern UI:** Clean interface with reusable components.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | Full-stack application framework |
| React | User interface |
| TypeScript | Type-safe development |
| Tailwind CSS | Styling and responsive layouts |
| shadcn/ui | Reusable UI components |
| Lucide React | Icons |
| AI SDK | AI integration and streaming |
| Google Gemini | AI model |
| Better Auth | Authentication |
| Next.js App Router | Application routing |

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

You will also need the API credentials and service configuration required by your application.

### 1. Clone the Repository

Replace the URL below with your actual GitHub repository URL.

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd YOUR_PROJECT_FOLDER
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root and add the environment variables required by your application.

Example:

```env
GOOGLE_GENERATIVE_AI_API_KEY=your_google_ai_api_key
```

Add any additional variables required by your authentication provider and database.

**Security note:** Use the exact environment variable names expected by your source code. Never commit API keys, passwords, or session secrets to GitHub.

### 5. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```text
NexusAI/
├── app/
│   ├── api/
│   │   └── chat/
│   ├── chat/
│   ├── dashboard/
│   ├── login/
│   ├── signup/
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/
│   └── chat-sidebar.tsx
├── lib/
│   ├── auth.ts
│   └── auth-client.ts
├── Screenshoots/
│   └── chat.png
├── .env.example
├── package.json
└── README.md
```

*This structure is illustrative. Your actual project folders and filenames may differ.*

## Application Pages

- **Home:** Introduction to NexusAI and its main features.
- **Sign Up:** Create a new account.
- **Login:** Sign in to an existing account.
- **AI Chat:** Start and manage AI conversations.
- **Dashboard:** View account information and profile details.

## Security

- Store API keys and secrets in environment variables.
- Never commit a `.env` file containing real credentials.
- Protect private pages and API routes with server-side authentication.
- Configure production environment variables through your hosting provider.

## Future Improvements

- Support for additional AI models.
- Conversation export and sharing.
- Enhanced user preferences.
- Improved conversation organization.
- Production deployment and performance optimization.

## Author

**Rahma Nor**

AI Full-Stack Engineer

- GitHub: [@DevRahmaNor](https://github.com/DevRahmaNor)

## License

No license has been specified yet. Add a license file if you intend to distribute or reuse this project under specific terms.