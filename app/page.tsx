import { Headshots } from "@/components/headshots";
import { Hero } from "@/components/hero";
import { Media } from "@/components/media";
import { Resume } from "@/components/resume";
import { Section } from "@/components/section";
import { SiteFooter } from "@/components/site-footer";
import { actor } from "@/lib/actor";

export default function Home() {
  return (
    <>
      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-page px-5 focus:outline-none sm:px-8">
        <Hero actor={actor} />
        <Headshots actor={actor} />
        <Media reelUrl={actor.reelUrl} voDemoUrl={actor.voDemoUrl} />
        <Resume resume={actor.resume} />
        <Section id="about" title="About">
          <p className="max-w-measure text-lede">{actor.bio}</p>
        </Section>
      </main>
      <SiteFooter actor={actor} />
    </>
  );
}
