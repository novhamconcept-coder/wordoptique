import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const expectedSecret = process.env["SANITY_REVALIDATE_SECRET"]?.trim();
  if (expectedSecret) {
    const providedSecret =
      request.headers.get("x-sanity-revalidate-secret") ||
      request.nextUrl.searchParams.get("secret");

    if (providedSecret !== expectedSecret) {
      return NextResponse.json({ error: "Invalid revalidation secret" }, { status: 401 });
    }
  }

  revalidateTag("catalog");
  revalidatePath("/catalogue-pro");

  return NextResponse.json({
    revalidated: true,
    now: Date.now(),
  });
}
