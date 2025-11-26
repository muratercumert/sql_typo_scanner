# SQL Typo Scanner

A modern web application that uses Google's Gemini AI to detect and fix typos in SQL code.

> **Note:** This project was generated with the assistance of **Antigravity** as a training example for the **Generative AI Bootcamp**.

![Demo Video](public/assets/demo_video.webp)

## Features

- **AI-Powered Analysis**: Utilizes Google's `gemini-2.0-flash` model to intelligently analyze SQL queries.
- **Instant Corrections**: Identifies typos, syntax errors, and logical issues, providing corrected code and explanations.
- **Modern UI**: Features a premium dark mode design with glassmorphism effects and smooth animations.
- **Secure**: API keys are handled server-side.

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: Vanilla CSS (CSS Modules & Global Styles)
- **AI**: [Google Generative AI SDK](https://www.npmjs.com/package/@google/generative-ai)

## Getting Started

### Prerequisites

- Node.js installed on your machine.
- A Google Gemini API key. You can get one from [Google AI Studio](https://makersuite.google.com/app/apikey).

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/yourusername/sql-typo-scanner.git
    cd sql-typo-scanner
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Configure Environment Variables:
    Create a `.env.local` file in the root directory and add your API key:
    ```env
    GEMINI_API_KEY=your_api_key_here
    ```

4.  Run the development server:
    ```bash
    npm run dev
    ```

5.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1.  Paste your SQL code into the input area.
2.  Click the "Scan for Issues" button.
3.  Review the analysis result, which includes the corrected SQL and an explanation of the errors found.

## License

This project is licensed under the MIT License.
