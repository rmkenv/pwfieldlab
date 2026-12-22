import './globals.css';
import './fm-journey-fix.css';
import BrandBar from '../components/BrandBar';
import { BRAND } from '../lib/brand';

export const metadata = {
  title: BRAND.name,
  description: `${BRAND.tagline}. The training side of ${BRAND.product}.`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <BrandBar />
        {children}
      </body>
    </html>
  );
}
