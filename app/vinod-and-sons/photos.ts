/** Free-licence sample photos from Unsplash, served from Unsplash. To be replaced by the salon's own. */
const src = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;

export const PHOTOS = {
  gents: { id: "1635273051368-de31ef6a8cc4", alt: "Sample photo: a barber combs and cuts a man's hair" },
  ladies: { id: "1745975980824-bc88bd400c78", alt: "Sample photo: long, wavy black hair seen from behind" },
  cut: { id: "1791714888992-eabe6f976e53", alt: "Sample photo: scissors trimming long straight hair" },
  wash: { id: "1717160675332-1a8d1080ae3d", alt: "Sample photo: a woman lying back while her hair is washed at a basin" },
  straighten: { id: "1780504542350-5078d4080081", alt: "Sample photo: dark hair being smoothed with a flat iron" },
  fade: { id: "1647140655214-e4a2d914971f", alt: "Sample photo: a barber trims a man's beard and sides with scissors" },
  comb: { id: "1657105052497-f996284ffff8", alt: "Sample photo: comb and scissors shaping a short haircut" },
  studio: { id: "1659355751282-5ca7807af9e9", alt: "Sample photo: a barber styling a bearded man's hair" },
  dry: { id: "1580618672591-eb180b1a973f", alt: "Sample photo: a stylist blow-drying wavy hair with a round brush" },
  trim: { id: "1711274093746-b588a17d2716", alt: "Sample photo: scissors trimming long, straight dark hair" },
  clipper: { id: "1672642150228-3fcd5826ec26", alt: "Sample photo: clippers shaping the side of a man's haircut" },
  curlyClient: { id: "1730148138836-f7c562610be5", alt: "Sample photo: a woman with short curly hair being styled" },
  blueShirt: { id: "1625999984550-ef318c3a4648", alt: "Sample photo: a man in a blue T-shirt with tall, swept hair" },
  yellowWall: { id: "1614204424926-196a80bf0be8", alt: "Sample photo: a woman with a short curly bob against a yellow wall" },
  checked: { id: "1633601851802-ad8eb2bcf1f4", alt: "Sample photo: a man in a checked shirt with short, faded sides" },
  redHero: { id: "1546877625-cb8c71916608", alt: "Sample photo: a smiling woman with long hair against a red wall" },
  textured: { id: "1662145349402-f78c521eccb0", alt: "Sample photo: a man with textured hair and a full beard" },
  shoulder: { id: "1723879371691-631902ea2fe1", alt: "Sample photo: a woman with shoulder-length wet hair being cut" },
  braces: { id: "1635273051937-a0ddef9573b6", alt: "Sample photo: a barber in braces combing a man's hair" },
  curls: { id: "1560869713-7d0a29430803", alt: "Sample photo: long brown hair curled with a hot iron" },
  beard: { id: "1599011176306-4a96f1516d4d", alt: "Sample photo: a man's beard being trimmed with scissors" },
  loose: { id: "1636153279424-cb5d1e00f5a2", alt: "Sample photo: a woman with long, loose black hair" },
  lengths: { id: "1700760934268-8aa0ef52ce0a", alt: "Sample photo: scissors cutting the ends of a woman's dark hair" },
  darkCurls: { id: "1535579710123-3c0f261c474e", alt: "Sample photo: a woman with very long curly hair in low light" },
  darkLong: { id: "1634510979979-4be6881d31bb", alt: "Sample photo: a woman with long dark hair against black" },
  coat: { id: "1608077946497-25e36e3d6191", alt: "Sample photo: a man with wavy swept-back hair and a beard, side view" },
} as const;

export type PhotoName = keyof typeof PHOTOS;

export function photo(name: PhotoName) {
  const { id, alt } = PHOTOS[name];
  return { src: src(id, 900), srcSet: [450, 900, 1400].map((w) => `${src(id, w)} ${w}w`).join(", "), alt };
}
