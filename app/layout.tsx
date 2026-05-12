export const metadata = {
  title: 'Next.js SaaS Starter',
  description: 'Production-ready SaaS starter built with Next.js, Firebase, and Stripe',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
