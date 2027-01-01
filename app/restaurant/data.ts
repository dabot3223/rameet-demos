/** Tirphal is an invented restaurant. Dishes and prices are examples. */
export type Group = "Today's fish" | "Thalis" | "Curries and mains" | "Breads, rice and drinks" | "Sweet";
export type Dish = { id: string; name: string; text: string; price: number; veg: boolean; group: Group; photo?: PhotoName };

const src = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=max`;

/** Free-licence sample photos from Unsplash. To be replaced by the restaurant's own. */
export const PHOTOS = {
  table: { id: "1786222084052-fb6f27bfb135", alt: "Sample photo: fried fish on a banana leaf beside a clay pot of curry and bowls of vegetables" },
  thali: { id: "1756741987051-a6a38f28838b", alt: "Sample photo: a plate with fried fish, curry, red rice, lime and a bowl of pink kadhi" },
  vegThali: { id: "1591022132290-26a8144bd9c4", alt: "Sample photo: a steel plate with rice, dal, flatbread, chutneys and onion" },
  prawn: { id: "1781332143666-5d02f0fe7865", alt: "Sample photo: a small metal bowl of prawn curry" },
  fishCurry: { id: "1620894580123-466ad3a0ca06", alt: "Sample photo: a steel bowl of fish curry with curry leaves" },
  pomfret: { id: "1765265432611-17d3f2da2d5d", alt: "Sample photo: two whole fish in red masala with slices of lime" },
  slices: { id: "1609858390907-e9ab842b147f", alt: "Sample photo: slices of fish frying in a pan" },
  chicken: { id: "1694579740719-0e601c5d2437", alt: "Sample photo: chicken in a dark, thick masala with coriander" },
  dal: { id: "1789992252185-3faaeea5c045", alt: "Sample photo: a bowl of yellow dal with coriander" },
  pudding: { id: "1702728109878-c61a98d80491", alt: "Sample photo: a caramel pudding on a white plate" },
  boat: { id: "1552806397-18a4028cee20", alt: "Sample photo: a blue and orange wooden boat moored near palm trees" },
  room: { id: "1710005897739-1f174b24de63", alt: "Sample photo: a bright dining room with cane chairs and tall windows" },
} as const;
export type PhotoName = keyof typeof PHOTOS;

export function photo(name: PhotoName) {
  const { id, alt } = PHOTOS[name];
  return { src: src(id, 900), srcSet: [480, 900, 1500].map((w) => `${src(id, w)} ${w}w`).join(", "), alt };
}

export const GROUPS: Group[] = ["Today's fish", "Thalis", "Curries and mains", "Breads, rice and drinks", "Sweet"];

export const DISHES: Dish[] = [
  { id: "pomfret", name: "Pomfret recheado", text: "Whole fish stuffed with red recheado masala, pan-fried.", price: 480, veg: false, group: "Today's fish", photo: "pomfret" },
  { id: "kingfish", name: "Kingfish fry", text: "Two thick slices in a chilli and turmeric rub.", price: 380, veg: false, group: "Today's fish", photo: "slices" },
  { id: "bangda", name: "Bangda curry", text: "Mackerel in coconut gravy with tirphal.", price: 220, veg: false, group: "Today's fish", photo: "fishCurry" },
  { id: "fish-thali", name: "Fish thali", text: "Fried fish, fish curry, rice, vegetable, salad and sol kadhi.", price: 260, veg: false, group: "Thalis", photo: "thali" },
  { id: "veg-thali", name: "Veg thali", text: "Dal, rice, chapati, two vegetables, pickle and sol kadhi.", price: 180, veg: true, group: "Thalis", photo: "vegThali" },
  { id: "prawn", name: "Prawn curry", text: "Prawns in coconut, red chilli and kokum.", price: 290, veg: false, group: "Curries and mains", photo: "prawn" },
  { id: "xacuti", name: "Chicken xacuti", text: "Roasted coconut and whole spices, cooked thick.", price: 270, veg: false, group: "Curries and mains", photo: "chicken" },
  { id: "dal", name: "Dal with coriander", text: "Yellow dal with garlic and green chilli.", price: 140, veg: true, group: "Curries and mains", photo: "dal" },
  { id: "bhaji", name: "Patal bhaji", text: "Dried peas in coconut gravy. Good with poi.", price: 110, veg: true, group: "Curries and mains" },
  { id: "poi", name: "Poi", text: "Goan wheat bread, one piece.", price: 15, veg: true, group: "Breads, rice and drinks" },
  { id: "rice", name: "Steamed rice", text: "Red or white.", price: 60, veg: true, group: "Breads, rice and drinks" },
  { id: "solkadhi", name: "Sol kadhi", text: "Kokum and coconut milk, served cold.", price: 50, veg: true, group: "Breads, rice and drinks" },
  { id: "pudding", name: "Caramel pudding", text: "Made with egg. Set overnight.", price: 90, veg: false, group: "Sweet", photo: "pudding" },
];

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
