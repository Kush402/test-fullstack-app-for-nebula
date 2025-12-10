# Simple Fullstack Next.js App

A minimal full-stack Next.js application ready for deployment on Vercel.

## Features

- ✅ Next.js 14+ with App Router
- ✅ TypeScript for type safety
- ✅ API Routes for backend functionality
- ✅ Modern UI with Tailwind CSS
- ✅ Client-side and server-side rendering
- ✅ Ready for Vercel deployment

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
.
├── app/
│   ├── api/
│   │   └── messages/
│   │       └── route.ts      # API endpoint for messages
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Home page
│   └── globals.css            # Global styles
├── next.config.js             # Next.js configuration
├── tailwind.config.ts         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Dependencies and scripts
```

## API Endpoints

### GET `/api/messages`
Returns all messages.

**Response:**
```json
{
  "messages": [
    {
      "id": 1,
      "text": "Hello, World!",
      "timestamp": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### POST `/api/messages`
Creates a new message.

**Request Body:**
```json
{
  "text": "Your message here"
}
```

**Response:**
```json
{
  "message": {
    "id": 1,
    "text": "Your message here",
    "timestamp": "2024-01-01T00:00:00.000Z"
  }
}
```

## Deployment to Vercel

1. Push your code to GitHub, GitLab, or Bitbucket
2. Import your repository in [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure the build settings
4. Click "Deploy"

That's it! Your app will be live in seconds.

### Environment Variables

If you need environment variables, add them in the Vercel dashboard under your project settings.

## Build for Production

```bash
npm run build
npm start
```

## Notes

- The current implementation uses in-memory storage for messages. For production, consider using a database like PostgreSQL, MongoDB, or Vercel's serverless database solutions.
- The app is configured with TypeScript strict mode for better type safety.

