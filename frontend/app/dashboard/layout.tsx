import "../globals.css";

export const metadata = {
  title: "Dashboard",
  description: "Signaler vos infractions facilement",
};

export default function DashboardLayout({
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
