"use client";

import Container from "@/components/ui/container";
import Reveal from "@/components/ui/reveal";
import Section from "@/components/ui/section";
import { ArrowRight } from "@/components/ui/button";
import ProfileLinks from "@/components/ui/profile-links";
import { useSectionInView } from "@/lib/hooks";
import { useActiveSectionContext } from "@/context/active-section-context";
import { useLocale } from "@/context/locale-context";
import { getLocalizedHeroStats } from "@/lib/i18n";

export default function Hero() {
  const { ref } = useSectionInView("home");
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();
  const { locale, dictionary } = useLocale();
  const { hero } = dictionary;
  const stats = getLocalizedHeroStats(locale);

  return (
    <Section id="home" ref={ref} className="!pb-4 !pt-16 sm:!pb-6 sm:!pt-24">
      <Container className="flex flex-col items-center text-center">
        <Reveal>
          <p className="eyebrow">
            {hero.availabilityLabel} · {hero.availabilityPeriod}
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <h1 className="mt-5 max-w-[760px] font-heading text-[40px] font-bold leading-[1.02] tracking-[-0.05em] sm:text-[52px] lg:text-[60px]">
            {hero.headingLine1}
            <br />
            {hero.headingLine2}
          </h1>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mx-auto mt-6 max-w-[600px] text-[16px] leading-[1.45] tracking-[-0.01em] text-ink-muted sm:text-[17px]">
            {hero.subtitle}
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#contact"
              onClick={() => {
                setActiveSection("contact");
                setTimeOfLastClick(Date.now());
              }}
              className="btn btn-accent group"
            >
              {hero.primaryCta}
              <ArrowRight />
            </a>
            <a
              href="#projects"
              onClick={() => {
                setActiveSection("projects");
                setTimeOfLastClick(Date.now());
              }}
              className="btn btn-secondary"
            >
              {hero.secondaryCta}
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.22}>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-3">
            <span className="text-[14px] font-medium text-ink/55">
              {hero.findUsOn}
            </span>
            <ProfileLinks className="justify-center" />
          </div>
        </Reveal>

        <Reveal delay={0.28} className="mt-12 w-full max-w-[1100px]">
          <dl className="card grid grid-cols-2 gap-y-8 p-6 text-left sm:grid-cols-4 sm:p-8">
            {stats.map((stat) => (
              <div key={stat.id} className="flex flex-col-reverse justify-end sm:px-2">
                <dt className="mt-2 text-[14px] text-ink/60">{stat.label}</dt>
                <dd className="font-heading text-[32px] font-bold leading-none tracking-[-0.05em] sm:text-[36px]">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </Section>
  );
}
