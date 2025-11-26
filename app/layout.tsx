import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'SQL Typo Scanner',
    description: 'Detect and fix SQL typos with Gemini',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
