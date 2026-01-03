import Header from '@/components/Header'
import Footer from '@/components/Footer'
import './globals.css'
export const metadata = {
  title: "Lamaaz footwear",
  description: "Lamaaz footwear",
  icons: {
    icon: "/images/logo.png",       // normal favicon
    shortcut: "/images/logo.png",   // browser shortcut
    apple: "/images/logo.png",      // Apple devices
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
     <Footer />
      </body>
    </html>
  )
}
