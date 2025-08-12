import './WhatsAppFloating.css'
import { FaWhatsapp } from 'react-icons/fa'

function WhatsAppFloating({ phone = '6281806040506', message = 'Halo Home Decor' }) {
  const link = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
  return (
    <a
      className="hd-wa"
      href={link}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat via WhatsApp"
    >
      <FaWhatsapp />
    </a>
  )
}

export default WhatsAppFloating


