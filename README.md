# 📸 AiPassportPictures.com

AI-powered passport photo app with beautiful glass morphism UI. Get government-compliant passport photos in 60 seconds from your phone.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## 🎨 Features

- ✨ Beautiful glass morphism UI design
- 📱 Mobile-first responsive layout
- 🤖 AI-powered photo enhancement
- 🎯 Government compliance checking
- 💳 Apple Pay / Google Pay integration
- 📄 Print-ready PDF generation
- 🌍 200+ country support

## 🛠️ Tech Stack

- **Framework**: Next.js 15.4 with App Router
- **Styling**: Tailwind CSS + Glass Morphism
- **Animation**: Framer Motion
- **AI**: Google Gemini (Nano + Pro)
- **Auth**: Clerk (Phone-only)
- **Database**: Supabase
- **Payments**: Stripe
- **Deployment**: Vercel

## 📁 Project Structure

```
├── app/                    # Next.js app router pages
│   ├── page.tsx           # Landing page
│   ├── camera/            # Camera capture
│   └── checkout/          # Payment flow
├── components/            # React components
│   ├── glass/            # Glass UI components
│   ├── camera/           # Camera components
│   └── pdf/              # PDF generation
├── lib/                   # Utilities and helpers
│   ├── ai/               # AI integrations
│   ├── compliance/       # Photo validation
│   └── payment/          # Stripe integration
└── public/               # Static assets
```

## 🎯 Development Roadmap

- [x] Glass UI components
- [x] Landing page
- [ ] Camera integration
- [ ] Face detection
- [ ] AI enhancement
- [ ] Payment flow
- [ ] PDF generation

## 💰 Business Model

- **Price**: $4.99 per photo set
- **Market**: 75M self-represented litigants
- **Goal**: 100K photos in Year 1

## 📝 Documentation

- [PLAN.md](./PLAN.md) - Complete implementation plan
- [CLAUDE.md](./CLAUDE.md) - AI assistant instructions
- [AGENTS.md](./AGENTS.md) - Multi-agent configuration

## 🚀 Deployment

```bash
# Deploy to Vercel
vercel

# Deploy to production
vercel --prod
```

## 📄 License

Proprietary - All rights reserved

---

Built with ❤️ for people who need passport photos RIGHT NOW.