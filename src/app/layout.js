import localFont from "next/font/local";
import "./globals.css";

export const metadata = {
    title: "Estimate Builder",
    description: "Create Estimates Lightning Fast!",
};

const satoshi = localFont({ src: "./fonts/Satoshi-Variable.woff2" });
export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={`${satoshi.className} subpixel-antialiased px-80`}>
                {children}
            </body>
        </html>
    );
}
