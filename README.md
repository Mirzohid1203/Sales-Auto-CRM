# Sales Auto CRM 🚀

Professional SaaS CRM with AI Automation and Telegram Integration.

## ✨ Features

- **📊 Dashboard**: Real-time stats, revenue tracking, and recent leads.
- **👥 Leads Management**: Full CRUD operations for lead management.
- **🏗️ Pipeline (Kanban)**: Drag & drop leads between sales stages.
- **💬 Messaging System**: Real-time chat with leads, with an **AI Reply** assistant.
- **🤖 Telegram Bot**: 
  - Automatic lead creation from Telegram messages.
  - Real-time message synchronization with the CRM.
  - **Auto-reply** using OpenAI logic.
- **🧠 AI Sales Assistant**: 
  - Generates professional Uzbek sales replies.
  - Automated follow-up for inactive leads (24h+).
- **🔐 Authentication**: Secure Firebase Auth (Login, Register, Logout).
- **🎨 Premium UI/UX**: SaaS-grade design (Stripe-like) with animations and responsive layout.

## 🛠️ Tech Stack

- **Frontend**: Next.js (App Router), TypeScript, Tailwind CSS, Lucide Icons, Framer Motion.
- **Backend**: Next.js API Routes.
- **Database**: Firebase Firestore.
- **Auth**: Firebase Authentication.
- **AI**: OpenAI API (GPT-3.5 Turbo).
- **Bot**: Telegram Bot API.

## 🚀 Setup & Installation

1. **Clone the repository**:
   ```bash
   git clone <repo-url>
   cd "Sales Auto CRM"
   ```

2. **Install dependencies**:
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Configure Environment Variables**:
   Create a `.env.local` file and add your credentials:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   OPENAI_API_KEY=your_openai_key
   TELEGRAM_BOT_TOKEN=your_bot_token
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Telegram Webhook Setup**:
   Go to **Settings** in the CRM, copy the **Webhook URL**, and set it using Telegram's API:
   `https://api.telegram.org/bot<token>/setWebhook?url=<your-crm-webhook-url>`

## 📁 Project Structure

- `src/app/`: App router pages and API routes.
- `src/components/`: Reusable UI components.
- `src/lib/`: Firebase and custom utility functions.
- `src/context/`: Authentication context and global state.
- `src/types/`: TypeScript definitions for Leads, Messages, etc.

## 📊 Firestore Collections

- **users**: User profiles and bot settings.
- **leads**: Lead details, source, and status.
- **deals**: Sales outcomes and revenue.
- **messages**: Real-time chat history.

---

Built with ❤️ for Sales Automation Professionals.
