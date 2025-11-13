'use client'

import Link from 'next/link'
import { useState } from 'react'

interface InterestButtonProps {
  titulo: string
  slug: string
}

export default function InterestButton({ titulo, slug }: InterestButtonProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link
      href={`/areas-interesse/${slug}`}
      className="badge medical"
      style={{
        textDecoration: 'none',
        transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
        boxShadow: isHovered 
          ? '0 4px 12px rgba(0, 123, 191, 0.3)' 
          : '0 2px 4px rgba(0, 0, 0, 0.1)',
        transition: 'all 0.3s ease'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {titulo}
    </Link>
  )
}