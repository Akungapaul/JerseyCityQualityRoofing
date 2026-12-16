import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/hero-section";
import { CompactQuoteForm } from "@/components/forms/compact-quote-form";
import { BadgeStrip } from "@/components/sections/badge-strip";
import { HomeServicesStructure } from "@/components/sections/home-services-structure";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { TestimonialCarousel } from "@/components/sections/testimonial-carousel";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { QuoteForm } from "@/components/forms/quote-form";
import { CTABanner } from "@/components/sections/cta-banner";
import { SectionWrapper } from "@/components/sections/section-wrapper";
import { ScrollReveal } from "@/components/sections/scroll-reveal";
import { JsonLd, buildFaqPageJsonLd } from "@/lib/seo/json-ld";
import { HOMEPAGE_FAQS } from "@/data/homepage-faq";
import { BASE_URL } from "@/lib/constants";
import { HomeRoofRepair } from "@/components/sections/home-roof-repair";
import { SITE_LINKS, abs } from "@/data/home-roof-repair";

const homeDescription =
  "Roofer in Jersey City, NJ for roof repair, roof replacement, roof inspections, roof maintenance, emergency roof leaks, and commercial roofing from local roofing contractors across Hudson County.";

export const metadata: Metadata = {
  title: "Roofer in Jersey City, NJ: Roof Repair Roofers and Roofing Contractors",
  description: homeDescription,
  keywords: [
    "roof repair jersey city nj",
    "roofer in jersey city nj",
    "roofers jersey city",
    "roofing contractors jersey city nj",
    "roof repairs jersey city",
    "roof leak repair jersey city",
    "flat roof repair jersey city",
    "emergency roof repair jersey city nj",
    "roof inspection jersey city nj",
    "roof maintenance jersey city nj",
    "roof replacement jersey city nj",
    "commercial roof repair jersey city nj",
    "roof repair cost",
    "roof repair near me",
  ],
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: "Roofer in Jersey City, NJ | Jersey City Quality Roofing",
    description: homeDescription,
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      {/* CRO Phase 4 (2026-11-06, audit 4.2): the AggregateRating JSON-LD
          was removed deliberately -- it was computed from the site's own
          testimonial file with no verified external review source. It
          stays out until Paul supplies that source. */}
      <JsonLd
        data={
          buildFaqPageJsonLd([...HOMEPAGE_FAQS]) as unknown as Record<
            string,
            unknown
          >
        }
      />

      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Compact Quote Form (wraps itself in SectionWrapper) */}
      <CompactQuoteForm />

      {/* 3. Badge Strip */}
      <BadgeStrip />

      {/* 4-5. Services structure (Toms River treatment, 2026-11-10):
          replaces both the generic ServicesGrid and the former
          "Priority GSC opportunity links" section. The family
          structure covers every link those sections carried: repair,
          replacement, inspection, maintenance, emergency, flat roof
          systems, the replacement cost guide, both commercial
          services, and the two hubs. */}
      <HomeServicesStructure />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Place",
              "@id": `${BASE_URL}/#jersey-city`,
              name: "Jersey City, NJ",
              sameAs: "https://en.wikipedia.org/wiki/Jersey_City,_New_Jersey",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Jersey City",
                addressRegion: "NJ",
                postalCode: "07304",
                addressCountry: "US",
              },
            },
            {
              "@type": "CollectionPage",
              "@id": `${BASE_URL}/#roof-repair-pages`,
              name: "Roof repair Jersey City NJ pages",
              url: BASE_URL,
              mainEntity: {
                "@type": "ItemList",
                itemListElement: SITE_LINKS.map(([name, path], index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  name,
                  url: abs(path),
                })),
              },
            },
          ],
        }}
      />
      <HomeRoofRepair />

      {/* 6. Why Choose Us */}
      <WhyChooseUs />

      {/* 6. Testimonials (wraps itself in SectionWrapper) */}
      <TestimonialCarousel />

      {/* 7. Service Areas Overview — removed 2026-11-06 (single-city
          restructure): the section linked to the 12 retired city hub
          pages; the homepage itself is the Jersey City hub now. */}

      {/* 8. FAQ Section */}
      <SectionWrapper tone="secondary">
        <ScrollReveal>
          <h2 className="font-heading font-bold text-[1.75rem] text-text-primary mb-6">
            Frequently Asked Questions
          </h2>
          <FaqAccordion faqs={HOMEPAGE_FAQS} defaultOpenIndex={0} />
        </ScrollReveal>
      </SectionWrapper>

      {/* 9. Full Quote Form (wraps itself in SectionWrapper) */}
      <QuoteForm />

      {/* 10. CTA Banner */}
      <CTABanner />
    </>
  );
}
