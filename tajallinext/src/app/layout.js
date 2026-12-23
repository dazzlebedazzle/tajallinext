import { Geist, Geist_Mono , Poppins } from "next/font/google";
import  "bootstrap/dist/css/bootstrap.min.css"
import AddBootstrap from "./Addbootstrap";
import "./globals.css";
import { AuthProvider } from "@/Context/AuthContext";
import { CartProvider } from "@/Context/CartContext";
import Navbar from "@/Components/Navabar/Navbar";
import Footer from "@/Components/Footer/Footer";
import { OrderProvider } from "@/Context/OrderContext";
import Link from "next/link";
import Script from "next/script";
import WhatsAppChatModal from "@/Components/Whatsappchatmodal/Whatsappchatmodal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const poppins = Poppins({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900']
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Buy Premium Dry Fruits, Nuts, Seeds and Berries Online",
  description: "Shop TAJALLI's finest selection of dry fruits, nuts, seeds, and berries. 100% natural, rich in nutrients, and perfect for a healthy lifestyle. Order now!",
  icons: {
    icon: "/logo.png",  // Ensure you have a favicon.ico file in public folder
    apple: "/logo.png", // Optional for Apple devices
  },
  alternates: {
    canonical: "https://www.tajalli.co.in",
},
  openGraph: {
    title: "Buy Premium Dry Fruits, Nuts, Seeds and Berries Online",
    description: `Shop TAJALLI's finest selection of dry fruits, nuts, seeds, and berries. 100% natural, rich in nutrients, and perfect for a healthy lifestyle. Order now!`,
    images: "https://res.cloudinary.com/dqa6jk5fx/image/upload/c_scale,w_2200/f_auto/q_60/v1722759470/nltkiyr5lnr3uoldrpef.webp",
}
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=2263691537917386&ev=PageView&noscript=1"
          />
        </noscript>
      </head>
      <body className={`${poppins.variable}`} suppressHydrationWarning>
      <Script
        id="meta-pixel"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '2263691537917386');
            fbq('track', 'PageView');
          `,
        }}
      />
      <AddBootstrap/>    
      <AuthProvider>
          <CartProvider>
            <OrderProvider>
          <Navbar/>
            {children}
            <Footer/>
            </OrderProvider>
            <Link href="https://wa.me/918826069897" target="_blank" rel="noopener noreferrer">
        <WhatsAppChatModal/></Link>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
