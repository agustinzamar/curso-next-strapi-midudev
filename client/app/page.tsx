import { getHomePageData } from "@/lib/strapi";
import { HeroSection } from "@/components/sections/home/hero-section";

export async function generateMetadata() {
  const homePage = await getHomePageData()
  const { title, description } = homePage;

  return {
    title,
    description,
  }
}

export default async function Home() {

  const homePage = await getHomePageData()
  const { sections } = homePage;
  const [heroSection] = sections;

  return (
    <main>      
      {heroSection && <HeroSection {...heroSection} />}
    </main>
  );
}
