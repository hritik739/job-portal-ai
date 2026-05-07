# Job Portal AI

An AI-powered job portal with features like job matching, interview practice, and salary prediction.

## Features

- **Job Search & Management** - Browse, post, and manage job listings
- **AI Job Matching** - Get AI-powered job fit scores based on your profile
- **Interview Practice** - AI-powered interview preparation
- **Salary Prediction** - Predict salary ranges based on job details
- **Application Tracking** - Track your job applications
- **User Authentication** - Secure login/registration system

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Shadcn UI
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **AI**: Google Gemini AI

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (local or Atlas)
- Google Gemini API key

### Installation

1. Clone the repository
2. Install backend dependencies:

   ```bash
   cd job-portal-ai-backend
   npm install
   ```

3. Install frontend dependencies:

   ```bash
   cd job-portal-ai-frontend
   npm install
   ```

4. Set up environment variables:
   - Copy `.env.example` to `.env` in the backend folder
   - Add your MongoDB URI and Gemini API key

### Running the Application

**Backend** (from job-portal-ai-backend folder):

```bash
npm start
```

**Frontend** (from job-portal-ai-frontend folder):

```bash
npm run dev
```

## Environment Variables

Create a `.env` file in the backend folder with:

```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

## License

MIT License
