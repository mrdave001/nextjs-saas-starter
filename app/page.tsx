export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold mb-4">Next.js SaaS Starter</h1>
      <p className="text-lg text-gray-600 mb-8">
        Production-ready SaaS starter with Next.js 15, Firebase, Stripe, and shadcn/ui.
      </p>
      <a
        href="https://appbrewers.com"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:underline"
      >
        Built by AppBrewers
      </a>
    </main>
  );
}
