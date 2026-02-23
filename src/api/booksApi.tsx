export type BookSearchItem = {
  id: string;
  title: string;
  author: string;
  coverUrl?: string;
  publishedYear?: string | number;
  overview?: string;
  aboutAuthor?: string;
  averageRating?: number;
  ratingsCount?: number;
};

const GOOGLE_BOOKS_SEARCH_URL = "https://www.googleapis.com/books/v1/volumes";
const GOOGLE_BOOKS_API_KEY = process.env.EXPO_PUBLIC_GOOGLE_BOOKS_API_KEY;

async function fetchWithTimeout(url: string, timeoutMs = 10000): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(url, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeout);
  }
}

function mapBookItem(item: any, index: number): BookSearchItem {
  const volumeInfo = item?.volumeInfo ?? item;

  const coverUrl =
    volumeInfo?.imageLinks?.thumbnail ??
    volumeInfo?.imageLinks?.smallThumbnail ??
    item.coverUrl ??
    item.cover;

  const description =
    typeof volumeInfo?.description === "string"
      ? volumeInfo.description
      : typeof item.description === "string"
        ? item.description
        : item.description?.value;

  const publishedYearText = volumeInfo?.publishedDate ?? item.publishedYear;
  const publishedYear =
    typeof publishedYearText === "string" ? publishedYearText.slice(0, 4) : publishedYearText;

  const authorName =
    volumeInfo?.authors?.[0] ??
    item.author ??
    item.author_name?.[0] ??
    item.authors?.[0]?.name ??
    "Unknown";

  return {
    id: String(item.id ?? item.key ?? `${volumeInfo?.title ?? item.title ?? "book"}-${index}`),
    title: volumeInfo?.title ?? item.title ?? "Untitled",
    author: authorName,
    coverUrl,
    publishedYear,
    overview:
      volumeInfo?.description ?? item.overview ?? description ?? item.first_sentence?.[0] ??
      "No overview available for this book yet.",
    aboutAuthor:
      item.aboutAuthor ??
      `${authorName} is a writer featured in Google Books. Author bio is not available.`,
    averageRating: volumeInfo?.averageRating,
    ratingsCount: volumeInfo?.ratingsCount,
  };
}

async function searchViaGoogleBooks(query: string): Promise<BookSearchItem[]> {
  const keyParam = GOOGLE_BOOKS_API_KEY ? `&key=${encodeURIComponent(GOOGLE_BOOKS_API_KEY)}` : "";
  const url = `${GOOGLE_BOOKS_SEARCH_URL}?q=${encodeURIComponent(query)}&maxResults=20${keyParam}`;

  const res = await fetchWithTimeout(url);

  if (!res.ok) {
    throw new Error(`Google Books ${res.status}: ${res.statusText}`);
  }

  const data = await res.json();
  const list = Array.isArray(data?.items) ? data.items : [];

  return list.map((item: any, index: number) => mapBookItem(item, index));
}

export async function searchBooks(query: string): Promise<BookSearchItem[]> {
  const q = query.trim();
  if (!q) return [];

  try {
    return await searchViaGoogleBooks(q);
  } catch {
    throw new Error("Failed to fetch books from Google Books. Check network and try again.");
  }
}