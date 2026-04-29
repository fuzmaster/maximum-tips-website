import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = { title: "Maximum Tips | Simple Tech Tutorials Anyone Can Follow", description: "Maximum Tips offers simple step-by-step tech tutorials for computers, phones, apps, websites, YouTube, Google tools, Microsoft Office, and everyday tech problems." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><Header />{children}<Footer /></body></html>;
}
