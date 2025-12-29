import "../globals.css";

export const metadata = {
  title: "Dashboard Police",
  description: "Gérer les signalements",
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
