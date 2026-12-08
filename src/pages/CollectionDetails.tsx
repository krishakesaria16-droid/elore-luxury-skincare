import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { getCollectionBySlug } from '../data/collections';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { EditorialImage } from '../components/EditorialImage';

export const CollectionDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const collection = slug ? getCollectionBySlug(slug) : undefined;

  if (!collection) {
    return (
      <PageTransition>
        <div className="py-32 text-center px-4">
          <h1 className="font-serif text-4xl mb-4">Collection Not Found</h1>
          <Link to="/collections" className="editorial-label underline underline-offset-4">
            RETURN TO COLLECTIONS
          </Link>
        </div>
      </PageTransition>
    );
  }

  const collectionProducts = PRODUCTS.filter((p) =>
    collection.productSlugs.includes(p.slug)
  );

  return (
    <PageTransition>
      <section className="py-14 sm:py-20 bg-[#F7F4EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
            <div className="lg:col-span-5 space-y-5">
              <p className="editorial-label text-[#A18B69]">{collection.eyebrow}</p>
              <h1 className="font-serif text-5xl sm:text-6xl font-light">{collection.title}</h1>
              <p className="text-base text-[#171614]/80 font-light leading-relaxed">
                {collection.longDescription}
              </p>
            </div>
            <div className="lg:col-span-7 aspect-[16/10] bg-[#E9E1D4] overflow-hidden">
              <EditorialImage
                src={collection.image}
                alt={collection.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="pt-12 border-t border-[#171614]/15">
            <p className="editorial-label text-[#A18B69] mb-8">FORMULATIONS IN THIS EDIT</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-7">
              {collectionProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
