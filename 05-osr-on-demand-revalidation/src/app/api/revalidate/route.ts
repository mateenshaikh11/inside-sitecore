import { createSitecoreRevalidateRouteHandler } from "@sitecore-content-sdk/nextjs/route-handler";
import { NextRequest } from "next/server";
import sites from ".sitecore/sites.json";

const { POST: sitecoreRevalidate } =
  createSitecoreRevalidateRouteHandler({
    sites,
    defaultLocale: "en",
    secret: process.env.SITECORE_REVALIDATE_SECRET,
  });

export async function POST(request: NextRequest) {
  return sitecoreRevalidate(request);
}
