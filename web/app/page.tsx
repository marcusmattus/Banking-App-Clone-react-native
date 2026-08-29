import { SiteNav } from '@/components/sections/SiteNav';
import { Hero } from '@/components/sections/Hero';
import { Problem } from '@/components/sections/Problem';
import { Settlement } from '@/components/sections/Settlement';
import { Offerings } from '@/components/sections/Offerings';
import { Access } from '@/components/sections/Access';
import { SiteFooter } from '@/components/sections/SiteFooter';

export default function Page() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Problem />
        <Settlement />
        <Offerings />
        <Access />
      </main>
      <SiteFooter />
    </>
  );
}
