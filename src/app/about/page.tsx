import { AboutPage } from "@/components/AboutPage";
import { JsonLd } from "@/components/JsonLd";
import { canonicalUrl, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/about/",
  title: "About FaceValueFC: who we are and how we check prices",
  description: "FaceValueFC is an independent football ticket guide. How we check club prices, how we make money, and what we never link to.",
});

export default function Page() {
  const url = canonicalUrl("/about/");
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About FaceValueFC",
          url,
          about: { "@type": "Organization", name: site.name, url: canonicalUrl("/"), email: "hello@facevaluefc.com" },
        }}
      />
      <AboutPage />
    </>
  );
}
