import { navbar } from "../../data/navbar";
import "./globals.css";
import Navbar from "./Navigation/Navbar";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="" >
        <Navbar data={navbar} />
        {children}
      </body>
    </html>
  );
}
