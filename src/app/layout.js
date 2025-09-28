import { footer } from "../../data/footer";
import { navbar } from "../../data/navbar";
import Footer from "./components/Footer";
import "./globals.css";
import Navbar from "./Navigation/Navbar";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#2D3047]" >
        <Navbar data={navbar} />
        {children}
        <Footer data={footer} />
      </body>
    </html>
  );
}
