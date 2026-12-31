import {
  CATALOG_PRODUCTS,
  type CatalogAvailability,
  type CatalogProduct,
  type CatalogSpec,
} from "@/lib/catalog-data";
import { buildWhatsAppMessageUrl } from "@/lib/contact-links";

const DEFAULT_SANITY_PROJECT_ID = "2724o0ji";
const DEFAULT_SANITY_DATASET = "production";
const SANITY_API_VERSION = "2025-01-01";

export type SanityConfig = {
  projectId: string;
  dataset: string;
};

export type SanityRawProduct = {
  _id: string;
  slug?: string | null;
  name?: string | null;
  brand?: string | null;
  brandSlug?: string | null;
  category?: CatalogProduct["category"] | null;
  isExclusive?: boolean | null;
  type?: string | null;
  availability?: CatalogAvailability | null;
  imageUrl?: string | null;
  imageAlt?: string | null;
  description?: string | null;
  specs?: ReadonlyArray<{ label?: string | null; value?: string | null }> | null;
  sortOrder?: number | null;
};

const VALID_CATEGORIES = new Set<CatalogProduct["category"]>([
  "souples",
  "toriques-colorees",
  "specialisees",
  "entretien",
  "diagnostic-lunettes",
]);

export function getSanityConfig(): SanityConfig | null {
  const projectId =
    process.env["NEXT_PUBLIC_SANITY_PROJECT_ID"]?.trim() || DEFAULT_SANITY_PROJECT_ID;
  if (!projectId) return null;

  const dataset = process.env["NEXT_PUBLIC_SANITY_DATASET"]?.trim() || DEFAULT_SANITY_DATASET;
  return { projectId, dataset };
}

export function buildSanityImageUrl(
  rawUrl: string,
  options: { width?: number; quality?: number } = {},
): string {
  const { width = 960, quality = 85 } = options;

  try {
    const url = new URL(rawUrl);
    if (!url.hostname.endsWith("sanity.io")) return rawUrl;
    url.searchParams.set("w", String(width));
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "max");
    url.searchParams.set("q", String(quality));
    return url.toString();
  } catch {
    return rawUrl;
  }
}

export function mapSanityProduct(raw: SanityRawProduct): CatalogProduct | null {
  const name = raw.name?.trim();
  if (!name) return null;

  const id = (raw.slug?.trim() || raw._id).replace(/^catalog-/, "");
  const fallbackMatch = CATALOG_PRODUCTS.find((item) => item.id === id);

  const category =
    raw.category && VALID_CATEGORIES.has(raw.category)
      ? raw.category
      : (fallbackMatch?.category ?? "souples");

  const availability: CatalogAvailability =
    raw.availability === "sur-commande" ? "sur-commande" : "stock";

  const specs: CatalogSpec[] = (raw.specs ?? [])
    .filter((spec): spec is { label: string; value: string } =>
      Boolean(spec.label?.trim() && spec.value?.trim()),
    )
    .map((spec) => ({
      label: spec.label.trim(),
      value: spec.value.trim(),
    }));

  const image = raw.imageUrl?.trim()
    ? buildSanityImageUrl(raw.imageUrl.trim())
    : (fallbackMatch?.image ?? `/catalog/${id}.jpg`);

  const mapped: CatalogProduct = {
    id,
    name,
    brand: raw.brand?.trim() || fallbackMatch?.brand || name,
    brandSlug: raw.brandSlug?.trim() || fallbackMatch?.brandSlug || id,
    category,
    type: raw.type?.trim() || fallbackMatch?.type || "",
    availability,
    image,
    specs: specs.length > 0 ? specs : (fallbackMatch?.specs ?? []),
    whatsappHref: buildWhatsAppMessageUrl(
      `Bonjour, je suis opticien et je souhaite recevoir le tarif professionnel et la disponibilité pour ${name}.`,
    ),
  };

  if (raw.isExclusive ?? fallbackMatch?.isExclusive) {
    mapped.isExclusive = true;
  }

  const description = raw.description?.trim() || fallbackMatch?.description;
  if (description) {
    mapped.description = description;
  }

  return mapped;
}

export const SANITY_CATALOG_QUERY = `*[_type == "catalogProduct" && coalesce(published, true) == true] | order(coalesce(sortOrder, 999) asc, name asc) {
  _id,
  "slug": slug.current,
  name,
  brand,
  brandSlug,
  category,
  isExclusive,
  type,
  availability,
  "imageUrl": image.asset->url,
  "imageAlt": image.alt,
  description,
  specs[]{ label, value },
  sortOrder
}`;

type NextFetchInit = RequestInit & {
  next?: {
    revalidate?: number | false;
    tags?: string[];
  };
};

export async function fetchCatalogProducts(
  config: SanityConfig | null = getSanityConfig(),
  fetcher: typeof fetch = fetch,
): Promise<{ products: readonly CatalogProduct[]; source: "sanity" | "fallback" }> {
  if (!config) {
    return { products: CATALOG_PRODUCTS, source: "fallback" };
  }

  const endpoint = `https://${encodeURIComponent(config.projectId)}.apicdn.sanity.io/v${SANITY_API_VERSION}/data/query/${encodeURIComponent(config.dataset)}?query=${encodeURIComponent(SANITY_CATALOG_QUERY)}`;

  try {
    const requestInit: NextFetchInit = {
      headers: { Accept: "application/json" },
      next: { revalidate: 60, tags: ["catalog"] },
    };
    const response = await fetcher(endpoint, requestInit);

    if (!response.ok) {
      return { products: CATALOG_PRODUCTS, source: "fallback" };
    }

    const payload = (await response.json()) as { result?: SanityRawProduct[] };
    const mapped = (payload.result ?? [])
      .map(mapSanityProduct)
      .filter((item): item is CatalogProduct => item !== null);

    if (mapped.length === 0) {
      return { products: CATALOG_PRODUCTS, source: "fallback" };
    }

    return { products: mapped, source: "sanity" };
  } catch {
    return { products: CATALOG_PRODUCTS, source: "fallback" };
  }
}
