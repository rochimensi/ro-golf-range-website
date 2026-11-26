// Sends a GA4 "contact_click" event whenever a visitor taps a way to get in touch
// (WhatsApp, email, phone, Instagram). Mark these as key events in Google Analytics
// (Admin → Events → contact_click → "Mark as key event") to count them as conversions.
// The gtag() function itself is loaded by the Google Analytics snippet in index.html.

function methodFor(href) {
  if (/^https:\/\/wa\.me\/5491159841197/.test(href)) return 'whatsapp';
  if (href.startsWith('mailto:')) return 'email';
  if (href.startsWith('tel:')) return 'phone';
  if (/instagram\.com\/ro\.golfrange/.test(href)) return 'instagram';
  return null;
}

export function trackContactClicks() {
  document.addEventListener('click', (e) => {
    const link = e.target.closest && e.target.closest('a[href]');
    if (!link || typeof window.gtag !== 'function') return;
    const method = methodFor(link.getAttribute('href'));
    if (!method) return;
    window.gtag('event', 'contact_click', {
      method,
      link_text: (link.textContent || '').trim().slice(0, 100),
      page_path: location.pathname,
    });
  }, { capture: true });
}
