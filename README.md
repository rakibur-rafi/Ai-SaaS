# Inteva AI

Inteva AI is a modern AI SaaS web app built with React. It brings together a set of practical content and productivity tools in one clean interface, including article writing, blog title generation, image generation, background removal, resume review, and a community feed for published creations.

## Project Preview

<img src="https://github.com/rakibur-rafi/Ai-SaaS/blob/main/previews/ScreenShot%20Tool%20-20260903163042.png"/>

## Tech Stack

- React 
- React Router DOM
- Tailwind CSS
- Clerk
- Lucide React
- React Markdown

## Main Features

- Landing page with a polished hero section and CTA
- Protected AI dashboard for signed-in users
- AI Article Writer
- Blog Title Generator
- AI Image Generation
- Background Removal tool
- Resume Review tool
- Community gallery for published creations
- Responsive sidebar navigation
- User authentication and profile management with Clerk

## Dependencies

### Runtime Dependencies

- `@clerk/clerk-react`
- `@tailwindcss/vite`
- `lucide-react`
- `react`
- `react-dom`
- `react-icons`
- `react-markdown`
- `react-router-dom`
- `tailwindcss`

## Run Locally

### Prerequisites

- A Clerk publishable key

### Setup

1. Clone the repository.
2. Open the project folder:

```bash
cd Ai-SaaS
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the project root and add your Clerk key:

```bash
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
```

5. Start the development server:

```bash
npm run dev
```

6. Open the local app in your browser:

```bash
http://localhost:5173
```

### Production Build

```bash
npm run build
```

### Preview the Build

```bash
npm run preview
```

## Relevant Links

- Live Demo: [https://inteva-saas.vercel.app/](https://inteva-saas.vercel.app/)
- GitHub Repository: [https://github.com/rakibur-rafi/Ai-SaaS](https://github.com/rakibur-rafi/Ai-SaaS)
