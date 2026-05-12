# Next.js SaaS Starter Kit

> Production-ready SaaS starter with Next.js 15, Firebase Auth, Firestore, Stripe, and shadcn/ui. Ship your SaaS MVP in days, not weeks.

Built by [AppBrewers](https://appbrewers.com) — we ship SaaS MVPs in 2–4 weeks.

---

## Features

- **Authentication** — Firebase Auth with email/password, Google OAuth, and password reset
- **Database** — Firestore with real-time subscriptions and security rules
- **Payments** — Stripe Checkout with subscription tiers and customer portal
- **UI** — shadcn/ui components with Tailwind CSS and dark mode
- **Admin Dashboard** — User management, analytics, and settings
- **API Routes** — Next.js App Router with server actions
- **TypeScript** — Fully typed throughout
- **Responsive** — Mobile-first design

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI | shadcn/ui |
| Auth | Firebase Auth |
| Database | Firestore |
| Payments | Stripe |
| Hosting | Vercel |

## Quick Start

```bash
# Clone the repo
git clone https://github.com/mrdave001/nextjs-saas-starter.git
cd nextjs-saas-starter

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Add your Firebase and Stripe keys to .env.local

# Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

```
├── app/                  # Next.js App Router
│   ├── (auth)/           # Auth routes (login, signup)
│   ├── (dashboard)/      # Dashboard routes
│   ├── api/              # API routes
│   └── layout.tsx        # Root layout
├── components/           # React components
│   └── ui/               # shadcn/ui components
├── lib/                  # Utilities and hooks
│   ├── firebase.ts       # Firebase config
│   └── stripe.ts         # Stripe config
├── hooks/                # Custom React hooks
├── types/                # TypeScript types
└── public/               # Static assets
```

## Firebase Setup

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable Authentication (Email/Password and Google)
3. Create a Firestore database
4. Copy your Firebase config to `.env.local`

## Stripe Setup

1. Create a Stripe account at [stripe.com](https://stripe.com)
2. Add your products and prices in the Stripe Dashboard
3. Copy your publishable key and secret key to `.env.local`
4. Add webhook endpoint for `checkout.session.completed`

## Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel --prod
```

### Firebase Hosting

```bash
npm run build
firebase deploy --only hosting
```

## Customization

### Adding New Subscription Tiers

Edit `lib/stripe.ts`:

```typescript
export const plans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 2900, // $29.00
    features: ['1 user', 'Basic analytics'],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 7900, // $79.00
    features: ['5 users', 'Advanced analytics', 'Priority support'],
  },
];
```

### Adding Admin Features

The dashboard includes an admin role check:

```typescript
const isAdmin = userClaims?.role === 'admin';
```

Set admin roles in the Firebase console or via a custom claim script.

## Environment Variables

```bash
# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Roadmap

- [ ] Team/organization support
- [ ] API key management
- [ ] Webhook handling
- [ ] Email notifications (Resend)
- [ ] Content management system
- [ ] Multi-tenant architecture

## Contributing

Contributions welcome. Open an issue or PR.

## License

MIT — free for personal and commercial use.

---

**Need help building your SaaS?** [AppBrewers](https://appbrewers.com) ships production SaaS platforms in 2–4 weeks.

**[Get a free quote →](https://appbrewers.com/get-a-quote)**
