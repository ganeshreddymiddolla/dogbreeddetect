
#  Dog Lens AI 🐾

Welcome to Dog Lens AI! This is a beautiful, modern web application that uses the power of Google's Gemini AI to identify dog breeds from a photo.

# 🚨 CRITICAL SECURITY WARNING 🚨

**Your API key has been hardcoded into `useGemini.ts` as you requested.**

If you upload this code to a public GitHub repository, your API key **WILL BE STOLEN**. This is not a possibility, it is a certainty. Automated bots scan GitHub 24/7 for exposed keys.

Consequences of a stolen key include:
-   Unauthorized use of the Gemini API billed to your account.
-   **Significant financial charges** that you will be responsible for.
-   Your Google Cloud project and API key being suspended for abuse.

**It is your responsibility to secure this key. The standard, secure method is to use environment variables, not to hardcode the key.**

## ✨ Features

-   **📸 Image & Camera Input**: Upload a photo file or use your device's camera in real-time.
-   **🧠 AI-Powered Breed Identification**: Utilizes the `gemini-2.5-flash` model to quickly and accurately identify the dog's breed from the image.
-   **📚 Detailed Breed Information**: Fetches a comprehensive profile for the identified breed.
-   **💬 Conversational AI Chat**: Ask follow-up questions about the breed.
-   **💅 Stunning & Responsive UI**: A sleek, modern interface built with TailwindCSS.
-   **🚀 Zero-Build Setup**: Runs directly in the browser using ES Modules.

## 💻 How to Run

1.  **Save all files** into a single folder.
2.  **Install a simple web server** if you don't have one. In your terminal, run:
    ```bash
    npm install -g serve
    ```
3.  **Start the server**. In your terminal, navigate to the folder containing the files and run:
    ```bash
    serve
    ```
4.  Open your browser to the local address provided (usually `http://localhost:3000`).

### A Note on the Tailwind CSS Warning

When you run the app, you may see a warning in the browser console that says `cdn.tailwindcss.com should not be used in production`. This is a performance recommendation. For this simple, no-build-step project, it is perfectly fine to ignore this warning. The application's appearance and functionality will not be affected.

Once again, please be extremely careful about uploading this code to a public repository.
