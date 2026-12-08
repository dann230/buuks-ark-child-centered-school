// Verified school facts live here. Items marked "toConfirm" must be checked with the school before publishing.
export const SCHOOL = {
  name: "Buuk's Ark School",
  altName: "Buuk's Ark Schools",
  philosophy: "What is best for the child?",
  address: "Royal View Estate, Susan Orji Street, Ajah, Lagos, Nigeria",
  street: "Royal View Estate, Susan Orji Street",
  locality: "Ajah",
  region: "Lagos",
  phoneDisplay: "+234 813 502 3440",
  phoneTel: "+2348135023440",
  whatsapp: "2348135023440",
  mapsUrl: "https://www.google.com/maps/place/Buuk's+Ark+School/@6.4513844,3.543491,16.46z/",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=6.4513844,3.543491",
  mapEmbed: "https://maps.google.com/maps?q=6.4513844,3.543491&z=16&output=embed",
  lat: 6.4513844,
  lng: 3.543491,
};

export const CLASS_LEVELS = [
  "Creche / Early Years",
  "Pre-Nursery",
  "Nursery 1",
  "Nursery 2",
  "Reception / KG",
  "Primary 1",
  "Primary 2",
  "Primary 3",
  "Primary 4",
  "Primary 5",
  "Primary 6",
  "After-School Programme",
] as const;

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/academics", label: "Academics" },
  { to: "/facilities", label: "Facilities" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;
