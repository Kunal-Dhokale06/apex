import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const bebasNeue = localFont({
  src: "./fonts/BebasNeue-Regular.woff2",
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const manrope = localFont({
  src: "./fonts/Manrope-Variable.woff2",
  weight: "400 700",
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "APEX FITNESS CLUB | Strength, Weight Loss & Personal Training",
  description:
    "Your fitness journey starts here. Modern gym equipment, experienced trainers, beginner guidance, and flexible monthly, quarterly & half-yearly plans.",
  keywords: [
    "gym near me",
    "fitness club India",
    "weight loss training",
    "muscle building gym",
    "personal trainer",
    "strength training",
  ],
  openGraph: {
    title: "APEX FITNESS CLUB | Your Fitness Journey Starts Here",
    description:
      "Want to build muscle, lose weight, or simply stay fit? Train with modern equipment and experienced trainers in a clean, motivating atmosphere.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "APEX FITNESS CLUB | Your Fitness Journey Starts Here",
    description:
      "Modern gym equipment, experienced trainers, and flexible membership plans for students, working professionals, and beginners.",
  },
};

export const viewport: Viewport = {
  themeColor: "#080A0C",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${manrope.variable} dark scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#080A0C] text-[#F5F7F2] font-sans selection:bg-[#B8FF2E] selection:text-[#080A0C] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
