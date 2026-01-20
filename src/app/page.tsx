import { SiteHeader } from '@/components/site-header';
import { properties } from '@/lib/data';
import { HomePageClient } from '@/components/home-page-client';

export default function Home() {
  return (
    <div className="min-h-screen w-full">
      <SiteHeader />
      <main className="container mx-auto px-4 py-8">
        <HomePageClient properties={properties} />
      </main>
    </div>
  );
}
