import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Portofolio Farisah Aqilah Azka",
  description:
    "Portofolio Farisah Aqilah Azka, siswa SMK yang sedang belajar web development dan desain.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="dark:bg-gray-950 dark:text-gray-100">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}