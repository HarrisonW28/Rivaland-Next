import Image from 'next/image'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-contact">
          <p>Telephone: 01564 123456</p>
          <p>Email: info@rivaland.co.uk</p>
          <p>Connect on Linkedin</p>
        </div>
        <div className="footer-address">
          <p>Beech House, Poolhead Lane,</p>
          <p>Tanworth In Arden, B94 5ED</p>
        </div>
        <div className="footer-links">
          <Link href="#">Privacy</Link>
          <Link href="#">Terms</Link>
        </div>
      </div>
      <div className="footer-divider"></div>
      <div className="footer-bottom">
        <div className="footer-copyright">
          <p>© Riva Land 2025. All rights reserved. Registered in England and Wales No: 09080608.</p>
        </div>
        <div></div>
        <div className="footer-credit">
          <p>Site by Brown + Cooper</p>
        </div>
      </div>
      <div className="footer-logo">
        <Image src="/assets/logo.svg" alt="RIVALAND" width={1200} height={300} style={{ width: '100%', height: 'auto' }} />
      </div>
    </footer>
  )
}

