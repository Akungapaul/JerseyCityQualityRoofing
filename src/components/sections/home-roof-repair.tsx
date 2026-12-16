import { SectionWrapper } from "@/components/sections/section-wrapper";
import {
  abs,
  COST,
  FAQS,
  LOCAL,
  NEIGHBORHOODS,
  REPAIR_TYPES,
  SITE_LINKS,
} from "@/data/home-roof-repair";

const H2 = "font-heading font-bold text-[1.75rem] text-text-primary mb-6";
const H3 = "font-heading font-bold text-[1.35rem] text-text-primary mt-8 mb-3";
const H4 = "font-heading text-[1.15rem] text-text-primary normal-case mt-6 mb-2";
const P = "text-text-primary mb-4 max-w-[70ch]";
const LINK = "underline underline-offset-4";

const ANCHORS = [
  "roof-repair-jersey-city-nj",
  "roof-repairs",
  "roof-leak-repair",
  "roof-repair-cost",
  "roof-repair-roofers",
  "roof-inspections",
  "roof-maintenance",
  "roof-repair-questions",
  "jersey-city-roof-repair",
  "roof-repair-services",
];

export function HomeRoofRepair() {
  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `${ANCHORS.map((id) => `#${id}`).join(",")}{scroll-margin-top:6rem}`,
        }}
      />
      <SectionWrapper id="roof-repair-jersey-city-nj">
        <h2 className={H2}>Roof repair Jersey City NJ: what our roofers fix</h2>
        <p className={P}>
          Roof repair Jersey City NJ homeowners and building owners ask for starts
          with a roof inspection. Our roofers find the cause, explain the roof
          repair, and write the estimate.
        </p>
        <blockquote className="border-l-2 pl-6 my-6 max-w-[70ch]">
          Roof repair in Jersey City, NJ should fix the source of the roof leak.
          Our roofers trace the water, repair the roof, and put the roof repair
          warranty in writing. Roof repairs, roof inspections, and roof
          maintenance keep Jersey City roofs dry. Roof replacement is for the
          roof that roof repair can no longer fix.
        </blockquote>
        <div id="roof-repairs">
          {REPAIR_TYPES.map(([heading, text, href]) => (
            <div key={heading}>
              <h3 className={H3}>{heading} in Jersey City, NJ</h3>
              {text.split(". ").map((sentence) => (
                <p key={sentence} className={P}>
                  <span>{sentence.endsWith(".") ? sentence : `${sentence}.`}</span>
                </p>
              ))}
              <p className={P}>
                <a href={abs(href)} title={`${heading} Jersey City NJ`} className={LINK}>
                  <span>{heading} Jersey City NJ</span>
                </a>
              </p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper id="jersey-city-roof-repair" tone="secondary">
        <h2 className={H2}>Jersey City roof repair by neighborhood</h2>
        <p className={P}>
          Jersey City, New Jersey is a city of neighborhoods. The roofs change
          from one to the next, and so do the roof repairs.
        </p>
        <h3 className={H3}>Where our roofers repair roofs in Jersey City, NJ</h3>
        <ul>
          {NEIGHBORHOODS.map(([name, text]) => (
            <li key={name}>
              <h4 className={H4}>Roof repair in {name}, Jersey City</h4>
              <p className={P}>{text}</p>
            </li>
          ))}
        </ul>
        <h3 className={H3}>Jersey City roofs and Hudson County weather</h3>
        {LOCAL.map((text) => (
          <p key={text} className={P}>
            {text}
          </p>
        ))}
      </SectionWrapper>

      <SectionWrapper id="roof-repair-cost">
        <h2 className={H2}>Roof repair cost and roofing contractors in Jersey City, NJ</h2>
        {COST.map((text) => (
          <p key={text} className={P}>
            {text}
          </p>
        ))}
        <h3 id="roof-repair-questions" className={H3}>
          Roof repair questions Jersey City roofers hear most
        </h3>
        {FAQS.map(([question, answer]) => (
          <div key={question}>
            <h4 className={H4}>{question}</h4>
            <p className={P}>{answer}</p>
          </div>
        ))}
      </SectionWrapper>

      <SectionWrapper id="roof-repair-services" tone="secondary">
        <h2 className={H2}>Roof repair Jersey City NJ: every roofing page</h2>
        <p className={P}>
          These are the roof repair, roof replacement, roof inspection, and roof
          maintenance pages our roofers wrote for Jersey City, NJ.
        </p>
        <nav aria-label="Roof repair Jersey City NJ pages">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8">
            {SITE_LINKS.map(([label, href]) => (
              <li key={href}>
                <a href={abs(href)} title={label} className={`${LINK} inline-flex items-center min-h-[44px]`}>
                  <span>{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className={P}>
          Roof repair Jersey City NJ is the reason most people call. Roofers answer
          roof repair Jersey City NJ questions with a roof inspection first.
        </p>
      </SectionWrapper>
    </>
  );
}
