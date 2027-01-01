import Hero from '@/components/hero';
import ProductGrid from '@/components/product-grid';
import CustomButton from '@/components/button';
import PageSection from '@/components/page-section';
import SectionHeading from '@/components/section-heading';
import CtaBand from '@/components/cta-band';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import type { Product } from '@/lib/supabase/types';

export const metadata = { title: 'Products · Metis Analytica' };

export default async function Products() {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from('products')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });
  const products = (data ?? []) as Product[];

  return (
    <>
      <Hero
        title="Our Products"
        subtitle="Metis Solutions"
        description="Platforms that give institutions one trusted home for their data, and ready-to-use apps built on the same foundation."
      >
        <CustomButton href="/consultation?type=demo" variant="contained">
          Request a Demo
        </CustomButton>
        <CustomButton href="/contact" variant="outlined">
          Contact Sales
        </CustomButton>
      </Hero>

      <PageSection>
        <SectionHeading
          title="Built on one foundation"
          description="Our data platforms work together as a complete stack, or one layer at a time. Apps like Aby Socials put the same engineering in the hands of everyday teams."
        />
        <ProductGrid products={products} />
      </PageSection>

      <CtaBand
        title="Ready to See Metis in Action?"
        description="Explore each product in detail or schedule a demo with our team."
        actions={
          <>
            <CustomButton href="/consultation?type=demo" variant="contained">
              Schedule a Demo
            </CustomButton>
            <CustomButton href="/contact" variant="outlined">
              Contact Sales
            </CustomButton>
          </>
        }
      />
    </>
  );
}
