# 🚀 ResumeInsight AI

An intelligent web application that analyzes resumes against job descriptions using OpenAI's GPT-4. Get instant feedback on your resume, identify skill gaps, and receive actionable recommendations to improve your chances of landing your dream job.

![Stack](https://img.shields.io/badge/Stack-MERN-green)
![License](https://img.shields.io/badge/License-MIT-blue)

## Features

-  **Multiple Input Methods**: Upload PDF resumes or paste text directly
-  **AI-Powered Analysis**: Uses OpenAI GPT-4 for intelligent resume evaluation
-  **Skill Gap Detection**: Identifies missing skills compared to job requirements
-  **Strengths & Weaknesses**: Detailed analysis of your resume's strong and weak points
-  **Actionable Recommendations**: Get specific steps to improve your resume
-  **ATS-Optimized Summary**: AI-generated resume summary optimized for Applicant Tracking Systems
-  **One-Click Copy**: Copy all suggestions with a single click
-  **Modern UI**: Beautiful, responsive design with Tailwind CSS

##  Tech Stack

### Backend
- **Node.js** + **Express**: RESTful API server
- **OpenAI API**: GPT-4 for resume analysis
- **pdf-parse**: PDF text extraction
- **Multer**: File upload handling

### Frontend
- **React 18**: Component-based UI
- **Tailwind CSS**: Modern, responsive styling
- **Fetch API**: Backend communication

##  Project Structure

```
ai-resume-analyzer/
├── backend/
│   ├── src/
│   │   ├── index.js              # Express server entry point
│   │   ├── routes/
│   │   │   └── analyze.js        # Analysis endpoint
│   │   ├── services/
│   │   │   └── llmService.js     # OpenAI integration
│   │   └── utils/
│   │       └── extractText.js    # PDF text extraction
│   ├── uploads/                  # Temporary file storage
│   ├── package.json
│   └── .env                      # Environment variables
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ResumeInput.js    # Resume upload/paste component
│   │   │   ├── JobInput.js       # Job description input
│   │   │   ├── ResultsPanel.js   # Analysis results display
│   │   │   └── Loader.js         # Loading animation
│   │   ├── api/
│   │   │   └── analyze.js        # API service layer
│   │   ├── App.js                # Main application component
│   │   ├── index.js              # React entry point
│   │   └── index.css             # Tailwind styles
│   ├── public/
│   ├── package.json
│   └── tailwind.config.js
│
└── README.md
```

##  Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **OpenAI API Key** ([Get one here](https://platform.openai.com/api-keys))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ai-resume-analyzer.git
   cd ai-resume-analyzer
   ```

2. **Set up the Backend**
   ```bash
   cd backend
   npm install
   ```

3. **Configure Environment Variables**
   
   Create a `.env` file in the `backend` directory:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your OpenAI API key:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   PORT=5000
   ```

4. **Set up the Frontend**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   Server runs on `http://localhost:5000`

2. **Start the Frontend** (in a new terminal)
   ```bash
   cd frontend
   npm start
   ```
   App opens at `http://localhost:3000`

##  How to Use

1. **Input Your Resume**
   - Choose between uploading a PDF or pasting text
   - Ensure your resume includes summary, experience, education, and skills

2. **Add Job Description**
   - Paste the complete job description
   - Include responsibilities, requirements, and qualifications

3. **Analyze**
   - Click "Analyze Resume"
   - Wait for AI processing (usually 10-30 seconds)

4. **Review Results**
   - **Resume Skills**: All skills extracted from your resume
   - **Job Requirements**: Skills required by the job
   - **Missing Skills**: What you need to add
   - **Strengths**: Where your resume excels
   - **Weaknesses**: Areas needing improvement
   - **Recommendations**: Specific action items
   - **ATS Summary**: Optimized summary for your resume

5. **Copy Suggestions**
   - Use individual copy buttons for specific sections
   - Or click "Copy All Suggestions" for everything

##  API Endpoints

### `GET /api/health`
Health check endpoint
```json
{
  "status": "ok",
  "message": "AI Resume Analyzer API is running",
  "timestamp": "2025-11-21T10:30:00.000Z"
}
```

### `POST /api/analyze`
Analyze resume against job description

**Request (multipart/form-data or JSON):**
```javascript
// With PDF file
FormData {
  resumeFile: File,
  jobText: "string"
}

// With text
{
  resumeText: "string",
  jobText: "string"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "resumeSkills": ["JavaScript", "React", "Node.js", ...],
    "jobSkills": ["JavaScript", "React", "TypeScript", ...],
    "missingSkills": ["TypeScript", "Docker", ...],
    "strengths": ["Strong frontend experience", ...],
    "weaknesses": ["Lacks cloud platform experience", ...],
    "recommendations": "1. Add TypeScript to your skill set...",
    "atsSummaryRewrite": "Results-driven Software Engineer with..."
  }
}
```

##  Configuration

### Backend Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `OPENAI_API_KEY` | Your OpenAI API key | Yes | - |
| `PORT` | Backend server port | No | 5000 |

### Frontend Proxy

The frontend is configured to proxy API requests to `http://localhost:5000`. This is set in `frontend/package.json`:

```json
{
  "proxy": "http://localhost:5000"
}
```

##  Customization

### Styling
- All styles use Tailwind CSS
- Customize colors in `frontend/tailwind.config.js`
- Main color scheme uses blue (`primary`) palette

### LLM Model
- Default: GPT-4 Turbo Preview
- Change in `backend/src/services/llmService.js`:
  ```javascript
  model: 'gpt-4-turbo-preview' // or 'gpt-3.5-turbo' for faster/cheaper
  ```

### File Upload Limits
- Default: 5MB max PDF size
- Change in `backend/src/routes/analyze.js`:
  ```javascript
  limits: { fileSize: 5 * 1024 * 1024 }
  ```

##  Troubleshooting

### Common Issues

**Backend won't start**
- Ensure `.env` file exists with `OPENAI_API_KEY`
- Check if port 5000 is available

**PDF upload fails**
- Verify file is actually a PDF
- Check file size (must be < 5MB)
- Ensure `pdf-parse` is installed

**API errors**
- Verify OpenAI API key is valid
- Check API key has sufficient credits
- Review backend console for detailed errors

**Frontend can't reach backend**
- Ensure backend is running on port 5000
- Check `proxy` setting in `frontend/package.json`

##  Performance

- **Analysis Time**: 10-30 seconds (depends on OpenAI API)
- **File Size Limit**: 5MB for PDFs
- **Text Length**: Minimum 50 characters for resume and job description

##  Security & Privacy

- Resume data is sent to OpenAI for processing
- No data is stored in a database
- Files are temporarily stored in memory only
- HTTPS recommended for production deployments

##  Production Deployment

### Backend
1. Set environment variables on your hosting platform
2. Use production-grade Node.js server
3. Enable CORS only for your frontend domain
4. Add rate limiting and request validation

### Frontend
1. Build the production bundle:
   ```bash
   npm run build
   ```
2. Deploy the `build/` folder to your hosting service
3. Update API endpoint from proxy to actual backend URL

### Recommended Platforms
- **Backend**: Heroku, Railway, Render, AWS EC2
- **Frontend**: Vercel, Netlify, AWS S3 + CloudFront

##  License

MIT License - feel free to use this project for personal or commercial purposes.

##  Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

##  Support

For issues or questions, please open an issue on GitHub.

## 👤 Author

Created by [tg769](https://github.com/tg769)

---

**Built with ❤️ using React, Node.js, and OpenAI**
