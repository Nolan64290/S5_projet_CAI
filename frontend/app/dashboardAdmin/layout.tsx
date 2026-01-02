import "../globals.css";

export const metadata = {
  title: "Dashboard Admin",
  description: "Gérer les utilisateurs",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
        {children}
    </>
  );
}
