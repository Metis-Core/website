import ProductCard from '@/components/product-card';
import { DynamicIcon } from '@/components/dynamic-icon';
import { cn } from '@/lib/utils';
import type { Product } from '@/lib/supabase/types';

// Widen the lead card only when it closes the last row (no orphaned gap).
function leadSpan(count: number) {
  return cn(count % 2 === 1 && 'sm:col-span-2', count % 3 === 2 ? 'lg:col-span-2' : 'lg:col-span-1');
}

export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
      {products.map((product, i) => (
        <div key={product.id} className={cn('min-w-0', i === 0 && leadSpan(products.length))}>
          <ProductCard
            id={product.id}
            icon={<DynamicIcon name={product.icon} sx={{ fontSize: 40 }} />}
            title={product.title}
            subtitle={product.subtitle ?? ''}
            description={product.description}
            features={product.features}
            color={product.color}
            link={product.link ?? `/products/${product.slug}`}
            websiteUrl={product.website_url}
          />
        </div>
      ))}
    </div>
  );
}
