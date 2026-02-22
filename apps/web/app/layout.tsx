import "./globals.css";
import { ThemeToggle } from "../components/theme-toggle";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="flex items-center justify-between border-b border-zinc-800 px-4 py-3">
          <h1 className="font-bold">MyCord</h1>
          <ThemeToggle />
        </header>
        {children}
      </body>
    </html>
  );
}
