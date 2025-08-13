import './globals.css'

export const metadata = {
  title: 'Home Decor Next.js',
  description: 'Next.js starter for Home Decor',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}


