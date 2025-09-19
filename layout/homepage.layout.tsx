'use client'

import MotionContainer from '@/containers/motion.container'
import { SessionProvider } from 'next-auth/react'

export default function HomepageLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <MotionContainer>
      <SessionProvider>
        <div className="flex flex-col min-h-screen bg-white">
          <main className="">{children}</main>
        </div>
      </SessionProvider>
    </MotionContainer>
  )
}
