import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://msuhas-portfolio.example.com"),
  title: "M Suhas | Mechanical Engineer Portfolio",
  description:
    "Premium mechanical engineering portfolio for M Suhas featuring CAD design, manufacturing optimization, Python automation, and engineering projects.",
  keywords: [
    "M Suhas",
    "Mechanical Engineer",
    "CAD Designer",
    "Python Developer",
    "Fusion 360",
    "Solid Edge",
    "ANSYS",
    "Manufacturing Engineer"
  ],
  openGraph: {
    title: "M Suhas | Mechanical Engineer Portfolio",
    description:
      "Mechanical engineering portfolio showcasing fixture design, process improvement, CAD modeling, and engineering automation.",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "M Suhas | Mechanical Engineer Portfolio",
    description:
      "Mechanical engineering portfolio showcasing premium design, project work, and manufacturing innovation."
  }
};

const themeScript = `
(() => {
  const key = "m-suhas-theme";
  const saved = localStorage.getItem(key);
  const theme = saved === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
})();
`;

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
