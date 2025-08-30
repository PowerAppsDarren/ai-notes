# AI Notes Desktop

A web application that mimics the look and feel of a desktop Electron app. It's a simple notes application enhanced with AI-powered text summarization, elaboration, and translation using the Google Gemini API.

![AI Notes Desktop Screenshot](placeholder.png)
*Note: Add a screenshot of the application here.*

## ✨ Features

- **Desktop-like UI:** A draggable window interface that feels like a native desktop application.
- **AI-Powered Summarization:** Instantly condense your notes into a concise summary.
- **AI-Powered Elaboration:** Expand on your ideas with AI-generated details.
- **AI-Powered Translation:** Translate your notes into Spanish, French, German, Japanese, and Mandarin Chinese.
- **Modern Tech Stack:** Built with React, TypeScript, and Tailwind CSS for a clean and maintainable codebase.

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/) (which includes npm) installed on your system.
- A modern web browser.

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/your-username/ai-notes-desktop.git
    cd ai-notes-desktop
    ```

2.  **Set up your environment variables:**
    -   Create a new file named `.env` in the root of the project.
    -   Copy the contents of `.env.example` into your new `.env` file.
    -   Replace `"YOUR_API_KEY_HERE"` with your actual Google Gemini API key.
        ```
        API_KEY="your-google-gemini-api-key"
        ```

3.  **Run the application:**
    Since this project is set up with modern tooling, you'll need a local development server. If you don't have one, `vite` is a great, fast option.
    
    First, install `vite`:
    ```sh
    npm install -D vite
    ```
    Then, run the app:
    ```sh
    npx vite
    ```
    Open your browser to the local URL provided by Vite (usually `http://localhost:5173`).

## 🛠️ Tech Stack

- **Frontend:** [React](https://reactjs.org/), [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **AI:** [Google Gemini API](https://ai.google.dev/) (`@google/genai`)
