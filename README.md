# thecueRoom AI

thecueRoom AI is a powerful, AI-driven studio and community platform designed for underground techno and house artists. It provides a suite of tools to create, manage, and promote music, all within a secure, invite-only ecosystem.

## Core Features

-   **AI Cover Art Generation**: Create unique cover art from genre, mood, and text prompts.
-   **AI Meme Generator**: Produce on-brand memes with text prompts and optional reference images.
-   **Secure User Authentication**: Robust login system with email/password and Google SSO, featuring tiered access for verified artists.
-   **AI Artist Verification**: A Genkit-powered flow assesses an artist's legitimacy based on their social media presence.
-   **Private Dashboard**: A central hub for artists to access all the creative tools and community features.
-   **Admin Panel**: Comprehensive dashboard for administrators to manage users and their verification status.
-   **Curated News Feed**: An aggregated feed of the latest news in the electronic music world, filterable by category.

## Tech Stack

-   **Framework**: [Next.js](https://nextjs.org/) (with App Router)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
-   **Generative AI**: [Genkit (Google's Generative AI Toolkit)](https://firebase.google.com/docs/genkit)
-   **Backend & Auth**: [Firebase](https://firebase.google.com/) (Authentication, Firestore)

## Getting Started

To get this project up and running on your local machine, follow these steps.

### Prerequisites

Make sure you have Node.js and npm (or yarn) installed on your system.

### Installation

1.  Clone the repository:
    ```bash
    git clone <your-repository-url>
    ```
2.  Navigate to the project directory:
    ```bash
    cd nextn
    ```
3.  Install the dependencies:
    ```bash
    npm install
    ```

### Running the Development Server

1.  Start the Next.js development server:
    ```bash
    npm run dev
    ```
2.  In a separate terminal, start the Genkit development server:
    ```bash
    npm run genkit:dev
    ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result. You can start editing the main page by modifying `src/app/(marketing)/page.tsx`. The page auto-updates as you edit the file.
