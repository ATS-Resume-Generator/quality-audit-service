# Resume Audit Service

## Overview
The Resume Audit Service is a Node.js microservice designed to perform AI-powered auditing of resumes. It provides various endpoints to audit, verify, score, and detect issues in resumes, ensuring they meet quality standards and ATS compliance.

## Features
- Audit resumes for accuracy and hallucinations.
- Verify resume content against a master resume.
- Calculate overall quality scores based on multiple metrics.
- Detect fabricated information using advanced algorithms.
- Compare original and generated resumes.
- Health check endpoint for service status.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- Joi for input validation
- Hugging Face API for text similarity and verification
- Docker for containerization

## Project Structure
```
resume-audit-service
├── server.js                # Main entry point of the application
├── package.json             # NPM configuration and dependencies
├── Dockerfile               # Docker image build instructions
├── .env                     # Environment variables
├── README.md                # Project documentation
├── config                   # Configuration files
│   └── database.js          # MongoDB connection setup
├── models                   # Mongoose models
│   └── AuditReport.js       # Schema for audit reports
├── routes                   # Express route handlers
│   └── audit.js             # Routes for audit service
├── services                 # Business logic services
│   ├── atsChecker.js        # ATS compliance checking
│   ├── hallucinationDetector.js # Hallucination detection
│   ├── qualityScorer.js     # Quality scoring metrics
│   └── verificationService.js # Resume content verification
├── middleware               # Middleware functions
│   └── validation.js        # Input validation middleware
├── utils                    # Utility functions
│   ├── scoreCalculator.js    # Score calculation utilities
│   └── textSimilarity.js      # Text similarity utilities
```

## API Endpoints
- **POST /audit**: Audit generated resume for accuracy and hallucinations.
- **POST /verify**: Verify resume content against the original master resume.
- **POST /score**: Calculate overall quality score.
- **POST /detect-hallucinations**: Detect fabricated information.
- **POST /compare**: Compare original vs generated resume.
- **GET /audit/:id**: Get audit report by ID.
- **GET /health**: Health check endpoint.

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   cd resume-audit-service
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Configure environment variables in the `.env` file.

4. Start the server:
   ```
   node server.js
   ```

5. For Docker users, build and run the Docker container:
   ```
   docker build -t resume-audit-service .
   docker run -p 3000:3000 resume-audit-service
   ```

## Usage
You can use tools like Postman or curl to interact with the API endpoints. Ensure to provide the necessary data in the request body for POST requests.

## License
This project is licensed under the MIT License.