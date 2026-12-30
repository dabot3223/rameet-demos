/** Free-licence sample photos from Unsplash, served from Unsplash. To be replaced by the salon's own. */
const src = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;

export const PHOTOS = {
  gents: { id: "1635273051368-de31ef6a8cc4", alt: "Sample photo: a barber combs and cuts a man's hair" },
  ladies: { id: "1745975980824-bc88bd400c78", alt: "Sample photo: long, wavy black hair seen from behind" },
  cut: { id: "1791714888992-eabe6f976e53", alt: "Sample photo: scissors trimming long straight hair" },
  wash: { id: "1717160675332-1a8d1080ae3d", alt: "Sample photo: a woman lying back while her hair is washed at a basin" },
  straighten: { id: "1780504542350-5078d4080081", alt: "Sample photo: dark hair being smoothed with a flat iron" },
} as const;

export function photo(name: keyof typeof PHOTOS) {
  const { id, alt } = PHOTOS[name];
  return { src: src(id, 900), srcSet: [450, 900, 1400].map((w) => `${src(id, w)} ${w}w`).join(", "), alt };
}
