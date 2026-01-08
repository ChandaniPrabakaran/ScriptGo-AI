# ScriptGo 🚀

ScriptGo is a modern SaaS platform that leverages AI to generate high-quality video and social media scripts. It features a unique split-screen editor that separates visual cues from audio/voiceover content.

## ✨ Features

- **AI Script Generation**: Powered by OpenAI GPT-4o mini.
- **Support for Multiple Platforms**: YouTube, TikTok, Shorts, and LinkedIn.
- **Split-View Editor**: Two-column layout for Visuals (See) vs. Audio (Hear).
- **Interactive Editing**: Real-time editable script components.
- **Secure Authentication**: Built with Supabase Auth.
- **Cloud Storage**: Automatic saving of scripts to a Supabase PostgreSQL database.
- **Dark Mode Aesthetic**: Sleek zinc-based theme with premium typography.

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), Tailwind CSS
- **Backend/DB**: Supabase
- **AI**: OpenAI API
- **Icons**: Lucide React

## 🚀 Getting Started

1. **Clone the repository**
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Set up Environment Variables**:
   Create a `.env.local` file with:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   OPENAI_API_KEY=your_openai_api_key
   ```
4. **Run the development server**:
   ```bash
   npm run dev
   ```

## 📄 License

MIT
