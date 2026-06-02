import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__content">
          <div>
            <div className="footer__title">SMESCloud</div>
            <div className="footer__text">Enterprise Power, Affordable Pricing</div>
          </div>

          <div>
            <div className="footer__subtitle">Services</div>
            <ul className="footer__links">
              <li><Link className="footer__link" href="/services">Services</Link></li>
              <li><Link className="footer__link" href="/solutions">Solutions</Link></li>
              {/** Removed CRM and ERP links per request */}
            </ul>
          </div>

          <div>
            <div className="footer__subtitle">Company</div>
            <ul className="footer__links">
              <li><Link className="footer__link" href="/about">About</Link></li>
              <li><Link className="footer__link" href="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <div className="footer__subtitle">Follow Us</div>
            <div className="social-media">
              <a className="social-media__link" href="#" aria-label="LinkedIn">
                <svg className="social-media__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V23h-4V8zm7 0h3.83v2.05h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V23h-4v-6.7c0-1.6-.03-3.67-2.24-3.67-2.25 0-2.6 1.75-2.6 3.56V23h-4V8z"/></svg>
              </a>
              <a className="social-media__link" href="#" aria-label="Twitter">
                <svg className="social-media__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 22.43.36a9 9 0 0 1-2.84 1.08A4.51 4.51 0 0 0 16.11 0c-2.5 0-4.52 2.02-4.52 4.51 0 .35.04.7.11 1.03A12.84 12.84 0 0 1 1.64.88a4.49 4.49 0 0 0-.61 2.27 4.51 4.51 0 0 0 2 3.76A4.48 4.48 0 0 1 .88 6v.06C.88 8.6 2.7 10.7 5.16 11.2a4.53 4.53 0 0 1-2.04.08 4.51 4.51 0 0 0 4.21 3.12A9.06 9.06 0 0 1 0 19.54 12.8 12.8 0 0 0 6.95 21.6c8.36 0 12.94-6.92 12.94-12.93 0-.2 0-.41-.02-.61A9.24 9.24 0 0 0 23 3z"/></svg>
              </a>
              <a className="social-media__link" href="#" aria-label="Facebook">
                <svg className="social-media__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.675 0h-21.35C.597 0 0 .597 0 1.326v21.348C0 23.403.597 24 1.326 24H12.82v-9.294H9.692V11.08h3.128V8.41c0-3.1 1.893-4.788 4.66-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.796.715-1.796 1.765v2.313h3.59l-.467 3.626h-3.123V24h6.127C23.403 24 24 23.403 24 22.674V1.326C24 .597 23.403 0 22.675 0z"/></svg>
              </a>
              <a className="social-media__link" href="#" aria-label="Instagram">
                <svg className="social-media__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.056 1.97.24 2.427.403a4.92 4.92 0 0 1 1.77 1.153 4.92 4.92 0 0 1 1.153 1.77c.163.457.347 1.257.403 2.427.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.056 1.17-.24 1.97-.403 2.427a4.92 4.92 0 0 1-1.153 1.77 4.92 4.92 0 0 1-1.77 1.153c-.457.163-1.257.347-2.427.403-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.056-1.97-.24-2.427-.403a4.92 4.92 0 0 1-1.77-1.153 4.92 4.92 0 0 1-1.153-1.77c-.163-.457-.347-1.257-.403-2.427C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.056-1.17.24-1.97.403-2.427a4.92 4.92 0 0 1 1.153-1.77 4.92 4.92 0 0 1 1.77-1.153c.457-.163 1.257-.347 2.427-.403C8.416 2.175 8.796 2.163 12 2.163zm0 1.837c-3.16 0-3.532.012-4.78.069-1.02.047-1.574.216-1.942.36-.49.19-.84.416-1.206.782-.366.366-.592.716-.782 1.206-.144.368-.313.922-.36 1.942-.057 1.248-.069 1.62-.069 4.78s.012 3.532.069 4.78c.047 1.02.216 1.574.36 1.942.19.49.416.84.782 1.206.366.366.716.592 1.206.782.368.144.922.313 1.942.36 1.248.057 1.62.069 4.78.069s3.532-.012 4.78-.069c1.02-.047 1.574-.216 1.942-.36.49-.19.84-.416 1.206-.782.366-.366.592-.716.782-1.206.144-.368.313-.922.36-1.942.057-1.248.069-1.62.069-4.78s-.012-3.532-.069-4.78c-.047-1.02-.216-1.574-.36-1.942a3.083 3.083 0 0 0-.782-1.206 3.083 3.083 0 0 0-1.206-.782c-.368-.144-.922-.313-1.942-.36-1.248-.057-1.62-.069-4.78-.069zm0 3.567a6.433 6.433 0 1 1 0 12.866 6.433 6.433 0 0 1 0-12.866zm0 1.837a4.596 4.596 0 1 0 0 9.192 4.596 4.596 0 0 0 0-9.192zm6.406-3.2a1.49 1.49 0 1 1 0 2.98 1.49 1.49 0 0 1 0-2.98z"/></svg>
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <div className="footer__copyright">© 2025 SMESCloud. All rights reserved.</div>
          <div className="footer__contact">Email: info@smescloud.com | Phone: +1 (555) 123-4567</div>
        </div>
      </div>
    </footer>
  );
}
