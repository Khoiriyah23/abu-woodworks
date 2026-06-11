import { Link } from "@tanstack/react-router";
import { whatsappUrl, WHATSAPP_NUMBER } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-charcoal text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">
        <div>
          <div className="font-display text-xl font-semibold">Abu Contractor</div>
          <p className="mt-3 text-sm text-cream/70">
            Premium timber. Precision cut. Trusted sawmill & wood contracting for
            builders, makers and dreamers.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.18em] text-amber">Shop</div>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            <li><Link to="/shop" className="hover:text-amber">All Timber</Link></li>
            <li><Link to="/custom-order" className="hover:text-amber">Custom Cuts</Link></li>
            <li><Link to="/cart" className="hover:text-amber">Your Cart</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.18em] text-amber">Company</div>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            <li><Link to="/about" className="hover:text-amber">About</Link></li>
            <li><Link to="/contact" className="hover:text-amber">Contact</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.18em] text-amber">Reach Us</div>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            <li>
              <a href={whatsappUrl("Hello Abu Contractor, I'd like to enquire about timber.")} target="_blank" rel="noreferrer" className="hover:text-amber">
                WhatsApp: +{WHATSAPP_NUMBER}
              </a>
            </li>
            <li><a href={`tel:+${WHATSAPP_NUMBER}`} className="hover:text-amber">Call us</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-5 text-xs text-cream/60 md:flex-row">
          <span>© {new Date().getFullYear()} Abu Contractor. All rights reserved.</span>
          <span>Premium Timber · Precision Cut</span>
        </div>
      </div>
    </footer>
  );
}
