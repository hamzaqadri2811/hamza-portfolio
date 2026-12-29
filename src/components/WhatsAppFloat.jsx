import { MessageCircle } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

export default function WhatsAppFloat() {
  return (
    <a
      href={PROFILE.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Muhammad Hamza Qadri on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--accent)] text-[#111111] shadow-xl shadow-black/25 transition-all duration-200 hover:scale-105 hover:bg-[var(--accent-hover)] active:scale-95 sm:bottom-7 sm:right-7 sm:h-14 sm:w-14"
    >
      <MessageCircle className="h-6 w-6 stroke-[2.2]" />
    </a>
  )
}
