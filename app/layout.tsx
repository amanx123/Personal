import Navbar from '@/components/Navbar'
import AnimatedWrapper from '@/components/AnimatedWrapper'
import { Poppins } from 'next/font/google'
import './globals.css'

const poppins = Poppins({ weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'], subsets: ['latin'], display: 'swap', variable: '--font-poppins', })

export const metadata = {
  title: 'Aman Agarwal',
  description: "Aman Agarwal's personal website",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className={`bg-background text-foreground ${poppins.className}`}>
        <AnimatedWrapper>
          <Navbar />
          {children}
        </AnimatedWrapper>
      </body>
    </html>
  )
}
