import './globals.css';
import './fm-journey-fix.css';

export const metadata = {
  title: 'Public Works AI Field Lab',
  description: 'A safe place for public works and wastewater teams to practice using AI.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
