import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getStrapiMedia } from "@/lib/strapi";
import { HeroSectionData } from "@/types/strapi";

export function HeroSection({ heading, subHeading, banner, cta }: HeroSectionData) {
  const imageUrl = getStrapiMedia(banner.url);

  return (
    <section className="relative h-[600px] w-full overflow-hidden">
      <Image
        src={imageUrl}
        alt={banner.alternativeText || "Hero Image"}
        fill
        className="object-cover"
        priority
        unoptimized
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="container relative z-10 flex h-full flex-col justify-center px-4 md:px-6 mx-auto text-white">
        <div className="max-w-2xl">
          <h1 className="mb-4 text-5xl font-bold tracking-tight md:text-6xl animate-in fade-in slide-in-from-bottom-4 duration-1000">
            {heading}
          </h1>
          <p className="mb-8 text-xl md:text-2xl text-gray-200 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
            {subHeading}
          </p>
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-400">
            <Button asChild size="lg" className="rounded-full px-8 text-lg font-medium transition-transform hover:scale-105 active:scale-95">
              <Link href={cta.href} target={cta.isExternal ? "_blank" : undefined}>
                {cta.label}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
