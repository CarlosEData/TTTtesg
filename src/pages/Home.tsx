import React from 'react';
import { Hero } from '../components/Hero';
import { FeaturedProducts } from '../components/FeaturedProducts';
import { AboutBrand } from '../components/AboutBrand';
import { Collections } from '../components/Collections';

export function Home() {
  return (
    <div>
      <Hero />
      <FeaturedProducts />
      <AboutBrand />
      <Collections />
    </div>
  );
}