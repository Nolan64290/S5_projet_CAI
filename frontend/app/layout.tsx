import "./globals.css";

export const metadata = {
  title: "Application de signalement",
  description: "Signaler vos infractions facilement",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        {children}
      </body>
    </html>
  );
}
