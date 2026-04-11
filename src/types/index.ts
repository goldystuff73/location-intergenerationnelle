export type Locale = "fr" | "ar" | "en";

export interface LocaleString {
  fr: string;
  ar: string;
  en: string;
}

/* ── Artwork types ─────────────────────────────────────────────────── */
export interface Tableau {
  id:          string;
  type:        "tableau";
  title:       LocaleString;
  artist:      string;
  artistSlug:  string;
  city:        string;
  year:        number;
  price:       number;
  medium:      LocaleString;   // huile, acrylique, aquarelle…
  style:       LocaleString;   // contemporain, traditionnel, calligraphie…
  widthCm:     number;
  heightCm:    number;
  framed:      boolean;
  description: LocaleString;
  accentColor: string;
  bgFrom:      string;
  bgTo:        string;
  featured:    boolean;
  sold:        boolean;
  new:         boolean;
}

export interface Sculpture {
  id:          string;
  type:        "sculpture";
  title:       LocaleString;
  artist:      string;
  artistSlug:  string;
  city:        string;
  year:        number;
  price:       number;
  material:    LocaleString;   // bois, bronze, céramique, pierre, métal…
  heightCm:    number;
  widthCm:     number;
  depthCm:     number;
  weightKg:    number;
  edition:     LocaleString;   // "Pièce unique" / "Série de 5"…
  description: LocaleString;
  accentColor: string;
  bgFrom:      string;
  bgTo:        string;
  featured:    boolean;
  sold:        boolean;
  new:         boolean;
}

export type Artwork = Tableau | Sculpture;

/* ── Artist ────────────────────────────────────────────────────────── */
export interface Artist {
  slug:        string;
  name:        string;
  city:        LocaleString;
  specialty:   LocaleString;
  bio:         LocaleString;
  worksCount:  number;
  verified:    boolean;
  accentColor: string;
  bg:          string;
  joined:      string;          // "2022"
}

/* ── Cart ──────────────────────────────────────────────────────────── */
export interface CartItem {
  artwork:  Artwork;
  quantity: 1;                  // art = toujours 1
}
