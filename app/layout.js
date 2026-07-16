import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Student Information Portal",
  description: "A simple Next.js portal demonstrating file-based routing",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="container">{children}</main>
        <footer>
          Built with Next.js App Router &mdash; File-Based Routing Demo
        </footer>
      </body>
    </html>
  );
}
