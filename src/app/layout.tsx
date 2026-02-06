import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";
import { WishlistProvider } from "../context/WishlistContext";

export const metadata = {
  title: "Lamaaz footwear",
  description: "Lamaaz footwear",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* 🔴 THIS IS THE MOST IMPORTANT LINE */}
        <WishlistProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </WishlistProvider>
      </body>
    </html>
  );
}
