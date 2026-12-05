/** A Google review, as cached in Supabase and served to the site. */
export type Review = {
  id: number;
  authorName: string;
  authorPhotoUrl: string | null;
  authorUrl: string | null;
  /** 1–5 */
  rating: number;
  text: string | null;
  /** Human-friendly age, e.g. "2 weeks ago" (as Google phrases it). */
  relativeTime: string | null;
  publishedAt: string | null;
};
