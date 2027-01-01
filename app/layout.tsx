import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Best Super-Specialty Hospital in Eastern India.",
  description:
    "The Best Super-Specialty Hospital in Eastern India. Best Hospital in Durgapur. Best Hospital in West Bengal.",
  keywords:
    "The Best Super-Specialty Hospital in Eastern India. Best Hospital in Durgapur. Best Hospital in West Bengal.",
  icons: {
    icon: "https://themissionhospital.com/images/favicon.ico",
  },
};

const tailwindConfigScript = `tailwind.config = {
  theme: {
    extend: {
      colors: {
        primary: '#1363B8',
        secondary: '#DA2128',
        tertiary: '#0E4681'
      }
    }
  }
};`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <script src="https://cdn.tailwindcss.com" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/dist/tabler-icons.min.css"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.8.1/slick.min.css"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.8.1/slick-theme.min.css"
        />
        <link rel="stylesheet" href="/assets/css/style.css" />
        <script dangerouslySetInnerHTML={{ __html: tailwindConfigScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
