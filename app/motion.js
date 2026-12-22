'use client'
import { useEffect } from 'react'

export default function Motion() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver((list) => list.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.remove('wait'); io.unobserve(e.target) }
    }), { threshold: 0.12 })
    document.querySelectorAll('.rv').forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('wait'); io.observe(el) }
    })
    return () => io.disconnect()
  }, [])
  return null
}
