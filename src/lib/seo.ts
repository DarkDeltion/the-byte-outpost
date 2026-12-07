import type { Metadata } from "next";

export const siteName = "The Byte Outpost";
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://byteoutpost.nl",
).origin;
export const siteDescription =
  "Ontdek telefoons, tablets, laptops en computers bij The Byte Outpost. Betrouwbare elektronica voor een eerlijke prijs.";

export function getPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const pageTitle = `${title} | ${siteName}`;

  return {
    title: {
      absolute: pageTitle,
    },
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "nl_NL",
      siteName,
      title: pageTitle,
      description,
      url: path,
      images: [
        {
          url: "/images/home/electronics.webp",
          width: 1200,
          height: 680,
          alt: "Laptop op een bureau",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: ["/images/home/electronics.webp"],
    },
  };
}
