import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Silverhand | EMG-controlled hand exoskeleton",
  description: "Research and engineering record of Silverhand, an EMG-controlled hand exoskeleton prototype built as a final-year project at Manipal Institute of Technology.",
  keywords: ["EMG", "exoskeleton", "assistive technology", "biomechatronics", "research prototype"],
  authors: [{ name: "Omer Mohammed" }],
  openGraph: {
    title: "Silverhand | EMG-controlled hand exoskeleton",
    description: "An EMG-controlled hand exoskeleton prototype, documented with what worked and what did not.",
    type: "website",
    images: ["/img/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Silverhand | EMG-controlled hand exoskeleton",
    description: "An EMG-controlled hand exoskeleton prototype, documented with what worked and what did not.",
    images: ["/img/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="antialiased"
      >
        <div className="relative min-h-screen">
          <Header />
          <main id="main-content" className="relative z-10">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}


