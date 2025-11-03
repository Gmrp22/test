import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mi App Next",
  description: "App con Header y Footer en Tailwind",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 text-gray-900 flex flex-col min-h-screen`}
      >
        {/* HEADER */}
        <header className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
          <h1 className="text-xl font-semibold">Mi App</h1>
          <nav className="space-x-4">
            <a href="/" className="hover:text-blue-600">Inicio</a>
            <a href="/about" className="hover:text-blue-600">Acerca</a>
            <a href="/contact" className="hover:text-blue-600">Contacto</a>
          </nav>
        </header>

        {/* CONTENIDO */}
        <main className="flex-1 container mx-auto px-6 py-8">
          {children}
        </main>

        {/* FOOTER */}
        <footer className="text-center py-4 mt-auto">
          <p className="text-sm">© {new Date().getFullYear()} Mi App. Todos los derechos reservados.</p>
        </footer>
      </body>
    </html>
  );
}
