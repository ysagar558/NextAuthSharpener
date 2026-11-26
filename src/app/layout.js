
import "./globals.css";
import Providers from "./providers";

export const metadata = {
  title: "NextAuth GitHub Login",
  description: "GitHub authentication example",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
