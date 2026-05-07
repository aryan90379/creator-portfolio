import { notFound } from 'next/navigation';
import { getPortfolioAction } from '@/actions/portfolio';
import { PortfolioProvider } from '@/components/PortfolioProvider';
import { SmoothScroll } from '@/components/SmoothScroll';
import { SceneBackground } from '@/components/SceneBackground';
import { CinematicHero } from '@/components/CinematicHero';
// We'll move the Bento Grid and Gallery into a separate client component next, 
// but for now, they can stay here or be wrapped!
import { DashboardContent } from '@/components/DashboardContent'; 

export default async function PortfolioPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const response = await getPortfolioAction(slug);

  if (!response || !response.success) notFound(); 

  // Wrap everything in the Zustand Provider!
  return (
    <PortfolioProvider data={response.data}>
      <SmoothScroll>
        <main className="bg-[#030303] text-white selection:bg-purple-500/30 overflow-x-hidden min-h-screen">
          <SceneBackground />
          <CinematicHero />
          <DashboardContent />
        </main>
      </SmoothScroll>
    </PortfolioProvider>
  );
}