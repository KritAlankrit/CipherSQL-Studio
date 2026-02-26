# CipherSQLStudio

CipherSQLStudio is a browser-based SQL learning platform designed to help students practice and master SQL queries. The application provides a secure PostgreSQL sandbox for real-time query execution and an AI-driven hint system to assist users without revealing direct solutions.

## Technical Stack

### Frontend
* **Framework**: React.js.
* **Styling**: Vanilla SCSS using a mobile-first responsive design approach.
* **Methodology**: BEM (Block Element Modifier) naming convention for maintainable styles.
* **Code Editor**: Monaco Editor integration for a professional SQL writing experience.

### Backend
* **Runtime**: Node.js with Express.js.
* **Sandbox Database**: PostgreSQL for real-time SQL execution and validation.
* **Persistence Database**: MongoDB Atlas for storing assignment metadata and table schemas.
* **LLM Integration**: Groq API (Llama 3) for generating conceptual hints through specific prompt engineering.

## Core Features
* **Assignment Hub**: View and select SQL assignments categorized by difficulty and description.
* **Interactive Workspace**: A split-pane interface containing the question requirements, sample data viewer, and SQL editor.
* **Query Execution Engine**: Validates and executes user-submitted SELECT queries against a live PostgreSQL instance.
* **Intelligent Hints**: A hint system that provides conceptual guidance to resolve syntax or logic errors without providing the solution.

## Setup and Installation

### Prerequisites
* Node.js and npm installed.
* Local PostgreSQL instance running.
* MongoDB Atlas account.

### Backend Setup
1. Navigate to the `/server` directory.
2. Install dependencies: `npm install`.
3. Create a `.env` file and provide the following variables:
   * `PORT=5000`
   * `MONGO_URI=your_mongodb_connection_string`
   * `PG_USER=your_postgres_user`
   * `PG_PASSWORD=your_postgres_password`
   * `PG_DATABASE=ciphersql_sandbox`
   * `GROQ_API_KEY=your_groq_api_key`
4. Seed the database with initial assignments: `node seed.js`.
5. Start the server: `npm run dev`.

### Frontend Setup
1. Navigate to the `/client` directory.
2. Install dependencies: `npm install`.
3. Start the application: `npm start`.

## Data-Flow Overview
The application follows a structured flow where the React frontend communicates with the Express backend via Axios. Queries are sanitized on the server before being sent to the PostgreSQL sandbox. Results or errors are then returned to the UI for display.