import './Footer.css';
import { FiFacebook, FiInstagram, FiArrowRight } from 'react-icons/fi';
import { FaPinterest, FaWhatsapp, FaYoutube } from 'react-icons/fa';
import { SiTiktok } from 'react-icons/si';


function Footer() {
  return (
    <footer className="hd-footer">
      <div className="hd-container">
        <div className="hd-footer__cols">
          <div className="hd-footer__col">
            <h4>Customer Service</h4>
            <ul>
              <li><a href="#">FAQs</a></li>
              <li><a href="#">Book An Appointment</a></li>
              <li><a href="#">Discontinued Products</a></li>
            </ul>
          </div>
          <div className="hd-footer__col">
            <h4>Company</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Sitemap</a></li>
            </ul>
          </div>
          <div className="hd-footer__col">
            <h4>Contact Us</h4>
            <ul className="hd-footer__contact">
              <li>Mon – Sat, 9:30AM – 6:30PM</li>
              <li>Sunday, 11:59AM – 5:00PM</li>
              <li>Email : online@homedecorindonesia.com</li>
              <li>Phone: (021) 7224248 (Hunting), (021) 72794215 , (021) 72789513 , (021)7230970 .</li>
              <li><a href="#">Terms &amp; Conditions</a></li>
            </ul>
          </div>
          <div className="hd-footer__col">
            <h4>Subscribe Our Newsletter</h4>
            <form className="hd-footer__subscribe" onSubmit={(e)=>e.preventDefault()}>
              <input type="email" placeholder="Your email..." aria-label="Email" />
              <button type="submit">
                Subscribe <FiArrowRight />
              </button>
            </form>
          </div>
        </div>

        <hr className="hd-footer__divider" />

        <div className="hd-footer__bottom">
          <div className="hd-footer__socials" aria-label="Social links">
            <a href="#" aria-label="Facebook"><FiFacebook /></a>
            <a href="#" aria-label="Instagram"><FiInstagram /></a>
            <a href="#" aria-label="YouTube"><FaYoutube /></a>
            <a href="#" aria-label="Pinterest"><FaPinterest /></a>
            <a href="#" aria-label="TikTok"><SiTiktok /></a>
          </div>
          <div className="hd-footer__legal">
            <span>© 2025 Home Decor. All Rights Reserved</span>
            <a href="#">Privacy & Cookies Policy</a>
          </div>
        </div>

        {/* Floating WhatsApp for non-JS fallback link (hidden, kept for semantics) */}
        <a href="https://wa.me/6281806040506" target="_blank" rel="noreferrer" className="hd-footer__wa-fallback" aria-hidden>
          <FaWhatsapp />
        </a>
      </div>
    </footer>
  )
}

export default Footer


