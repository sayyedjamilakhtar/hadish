<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/logo-light.png">
    <img src="public/logo.png" alt="HayatSpace Logo" width="220">
  </picture>
</p>

<p align="center">
  <strong>Knowledge. Understanding. A Better Life.</strong>
</p>

<p align="center">
  <samp>بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</samp>
</p>

<p align="center">
  A modern, serene, and accessible Islamic learning platform built with <strong>Next.js 16</strong>, <strong>React 19</strong>, and <strong>Tailwind CSS v4</strong>.<br />
  Featuring the canonical collections of <strong>Sahih al-Bukhari</strong> (94 Books) &amp; <strong>Sahih Muslim</strong> (57 Books) with parallel Hinglish/Roman Urdu, English, and vocalized Arabic, alongside a comprehensive <strong>Quranic Vocabulary</strong> learning suite with audio pronunciation.
</p>

<p align="center">
  <a href="https://github.com/sayyedjamilakhtar/hadish/stargazers"><img src="https://img.shields.io/github/stars/sayyedjamilakhtar/hadish?style=for-the-badge&color=B99A5B&logo=github" alt="Stars" /></a>
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" /></a>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript_5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-53542F?style=for-the-badge" alt="License" /></a>
</p>

---

## 🌟 Overview

**HayatSpace** was created to bridge the gap between classical Islamic literature and modern digital learners. Traditional texts can often feel intimidating due to complex classical language, archaic translations, or cluttered interfaces. 

HayatSpace provides a warm, distraction-free sanctuary where anyone — from youth and beginners to lifelong students — can explore authentic **Hadiths** and master high-frequency **Quranic Arabic Vocabulary** in straightforward everyday language.

---

## ✨ Key Features

### 📖 1. Authentic Hadith Library (Al-Sahihayn)
* **Sahih al-Bukhari (94 Books)**: All 7,563 traditions of Imam al-Bukhari's authentic compilation.
* **Sahih Muslim (57 Books)**: Complete canonical compilation of 7,459 traditions from Imam Muslim ibn al-Hajjaj.
* **Multi-Language Parallel View**:
  * **Hinglish (Roman Urdu)**: Accessible phrasing specifically tailored for readers who understand Urdu/Hindi phonetically.
  * **English**: Clean, idiomatic English translation for global readers.
  * **Arabic**: Full vocalized Tashkeel Arabic text formatted for clarity.
* **Distraction-Free Reader**: Adjustable typography, book index, seamless chapter navigation, and fast search.

### 🧠 2. Quranic Vocabulary Learning Suite
* **High-Frequency Words**: Learn the words that make up over 80% of the Quran's vocabulary, organized by occurrence frequency and semantic categories.
* **🔊 Native Arabic Audio Pronunciation**: Instant high-fidelity audio playback for every single word to perfect your pronunciation and Tajweed.
* **🗂️ Interactive Flashcards (`/flashcards`)**: Test recall, flip between Arabic and meanings, and mark mastery.
* **🔄 Spaced Repetition System (`/revision`)**: Automated revision cycles ensuring long-term retention of previously memorized words.
* **📅 Daily Word Challenge (`/daily`)**: Curated daily micro-lessons to cultivate consistent daily learning habits.
* **📖 Book / Lexicon Reader (`/book`)**: Browse all words sequentially with rich linguistic roots and contextual examples.
* **🔖 Local Bookmarks & Progress (`/bookmarks`, `/progress`)**: Track completion percentages, streaks, and saved favorites without needing an account.
* **🖨️ Printable Study Sheets (`/print`)**: Clean, print-friendly cheat sheets and PDF export formats for offline study.

### 🎨 3. Thoughtful Editorial Design
* **Classical Manuscript Aesthetics**: Hand-picked earthy color palette (`#F9F2EA`, `#53542F`, `#B99A5B`) engineered for long, relaxed reading sessions without eye strain.
* **Typographic Hierarchy**:
  * **Amiri**: High-legibility classical Arabic font.
  * **Instrument Serif**: Warm, editorial display headlines.
  * **Inter**: Crisp, modern interface typography.
* **Mobile-First Responsive Layout**: Collapsible sidebars, tactile bottom sheets, and swipeable elements built for any screen size.

### 💬 4. Community Feedback & Suggestions
* Direct feedback system powered by Brevo / Nodemailer allowing readers to suggest corrections, typographical fixes, and improvement ideas.

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router, Turbopack) |
| **UI Library** | [React 19](https://react.dev/) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) |
| **Fonts** | Google Fonts (`Amiri`, `Instrument Serif`, `Inter`) |
| **Email API** | [Brevo REST API](https://www.brevo.com/) & [Nodemailer](https://nodemailer.com/) |
| **Language Utilities** | `urdu-tools` |
| **Hosting** | [Vercel](https://vercel.com/) |

---

## 📁 Repository Structure

```text
hadish/
├── app/
│   ├── layout.tsx                     # Root layout, fonts, and global metadata
│   ├── page.tsx                       # Landing page / Home
│   ├── about/                         # About HayatSpace & mission statement
│   ├── bukhari/                       # Sahih al-Bukhari books and reader
│   │   └── [bookNum]/                 # Dynamic book view (Books 1 - 94)
│   ├── muslim/                        # Sahih Muslim books and reader
│   │   └── [bookNum]/                 # Dynamic book view (Books 0 - 56)
│   ├── hadith/                        # Hadith collections overview
│   ├── quranic-vocabs/                # Vocabulary learning suite
│   │   ├── [categorySlug]/            # Category-specific vocabulary view
│   │   ├── book/                      # Lexicon book reader
│   │   ├── bookmarks/                 # Saved words
│   │   ├── daily/                     # Daily word practice
│   │   ├── flashcards/                # Interactive flashcards trainer
│   │   ├── print/                     # Printable study sheet
│   │   ├── progress/                  # Personal learning analytics
│   │   ├── revision/                  # Spaced repetition engine
│   │   └── word/[rank]/               # Single word detail page
│   └── api/
│       ├── feedback/                  # Feedback submission route (Brevo / SMTP)
│       └── speak/                     # Arabic pronunciation audio endpoint
├── components/                        # Reusable UI & client components
│   ├── ArabicSpeakButton.tsx          # Audio pronunciation button
│   ├── AppShell.tsx                   # Layout wrapper with sidebar integration
│   ├── BookView.tsx                   # Hadith book reader view
│   ├── FeedbackModal.tsx              # Feedback dialog
│   ├── LeftSidebar.tsx                # Hadith & collection navigation drawer
│   ├── Navbar.tsx                     # Top navigation with language switch
│   ├── SiteFooter.tsx                 # Comprehensive footer directory
│   ├── VocabFlashcardsClient.tsx      # Flashcard review system
│   └── ...
├── data/
│   ├── bukhari/                       # Structured JSON data for Bukhari books
│   ├── muslim/                        # Structured JSON data for Muslim books
│   └── quranic-vocabs/                # Words and category definitions
├── lib/                               # Data loaders, state hooks, and helpers
└── public/
    ├── audio/                         # Curated MP3 pronunciations for words
    ├── logo.png                       # Brand assets & logos
    └── ...
```

---

## 🚀 Getting Started

Follow these steps to run HayatSpace locally on your machine.

### Prerequisites
* **Node.js**: `v20.x` or higher
* **Package Manager**: `npm`, `pnpm`, or `yarn`

### 1. Clone the Repository
```bash
git clone https://github.com/sayyedjamilakhtar/hadish.git
cd hadish
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Create a `.env` file in the project root based on `.env.example`:
```bash
cp .env.example .env
```

Configure your email credentials for the feedback modal (optional for local development):
```env
# Brevo REST API (Recommended for serverless)
BREVO_API_KEY=your_brevo_api_key
SMTP_FROM_EMAIL=your_sender@example.com
FEEDBACK_TO_EMAIL=your_inbox@example.com
```

### 4. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to explore the platform.

### 5. Build for Production
```bash
npm run build
npm run start
```

---

## 🤝 Contributing

Contributions, feedback, and corrections are warmly welcomed!

1. **Fork the Project**
2. **Create your Feature Branch** (`git checkout -b feature/AmazingFeature`)
3. **Commit your Changes** (`git commit -m 'Add some AmazingFeature'`)
4. **Push to the Branch** (`git push origin feature/AmazingFeature`)
5. **Open a Pull Request**

If you notice any typos in translations or wish to help add additional Hadith books or audio recordings, please feel free to submit an issue or PR.

---

## 🤲 Dedication & Intention

> *“Whoever guides someone to goodness will have a reward like one who did it.”*  
> — **Prophet Muhammad (ﷺ)**, Sahih Muslim (1893)

This project is created and maintained solely for the sake of Allah (SWT) to benefit Muslims, students, and curious learners worldwide. May Allah accept it as a continuous charity (*Sadaqah Jariyah*).

---

## 📄 License

This project is open-source under the [MIT License](LICENSE).

---

<p align="center">
  Crafted with care by <strong><a href="https://github.com/sayyedjamilakhtar">Sayyed Jamil Akhtar</a></strong>
</p>
