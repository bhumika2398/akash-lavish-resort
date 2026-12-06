import { site } from "@/data/site";
import { rooms } from "@/data/rooms";

/** Only fields that have real values are emitted. */
export function JsonLd() {
  const a = site.address;
  const data = {
    "@context": "https://schema.org",
    "@type": ["Resort", "LodgingBusiness"],
    name: site.name,
    description: site.description,
    url: site.url,
    image: `${site.url}/brand/og.jpg`,
    telephone: site.contact.phone || undefined,
    email: site.contact.email || undefined,
    address: a.locality ? { "@type": "PostalAddress", streetAddress: a.street, addressLocality: a.locality, addressRegion: a.region, postalCode: a.postalCode, addressCountry: a.country } : undefined,
    geo: site.geo ? { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng } : undefined,
    aggregateRating: site.rating ? { "@type": "AggregateRating", ratingValue: site.rating.value, reviewCount: site.rating.count } : undefined,
    containsPlace: rooms.map((r) => ({ "@type": "Accommodation", name: r.name, url: `${site.url}/stay/${r.slug}` })),
    sameAs: Object.values(site.social).filter(Boolean),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
