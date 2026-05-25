import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'
import { poppins } from './fonts'

const geist = Geist({
    subsets: ['latin'],
    variable: '--font-sans',
})

export const metadata: Metadata = {
    title: 'KF Labs Company',
    description: 'Creating smart solutions',
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html
            lang="pt-BR"
            className={`${poppins.variable} ${geist.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col">{children}</body>
        </html>
    )
}
