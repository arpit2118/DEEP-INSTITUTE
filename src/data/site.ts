/**
 * Core institute details, taken from the existing website (deepinstitutenoida.com).
 * All contact details must be re-confirmed with the client before production launch.
 */
export const site = {
  name: 'Deep Institute',
  tagline: 'Where Dedication Meets Success',
  established: 2009,
  legacySiteUrl: 'https://deepinstitutenoida.com',
  address: {
    line1: '2nd Floor, Dharam Plaza',
    line2: 'Sector 1, Bisrakh Jalalpur',
    city: 'Greater Noida',
    state: 'Uttar Pradesh',
    pin: '201318',
  },
  phone: { display: '0120 4267665', href: 'tel:+911204267665' },
  mobile: { display: '99993 23310', href: 'tel:+919999323310' },
  email: { display: 'deepinstitutenoida@gmail.com', href: 'mailto:deepinstitutenoida@gmail.com' },
  hours: [
    { days: 'Monday – Saturday', short: 'Mon–Sat', time: '8:00 AM – 8:00 PM' },
    { days: 'Sunday', short: 'Sun', time: '8:00 AM – 2:00 PM' },
  ],
  /** WhatsApp is intentionally disabled until a WhatsApp-enabled number is confirmed. */
  whatsapp: null as null | { number: string },
  /**
   * Social profiles linked from the existing website. Hidden until the client confirms
   * they are the institute's official, active accounts.
   */
  social: {
    verified: false,
    links: [
      { label: 'Facebook', href: 'https://www.facebook.com/deepinstitutenoida/' },
      { label: 'YouTube', href: 'https://www.youtube.com/channel/UCXNaWiP97NvSvhmACS-jSOg' },
    ],
  },
}

const mapsQuery = encodeURIComponent(
  'Deep Institute, Dharam Plaza, Sector 1, Bisrakh Jalalpur, Greater Noida, Uttar Pradesh 201318',
)
export const maps = {
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`,
  view: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
}

export const fullAddress = `${site.address.line1}, ${site.address.line2}, ${site.address.city}, ${site.address.state} ${site.address.pin}`
