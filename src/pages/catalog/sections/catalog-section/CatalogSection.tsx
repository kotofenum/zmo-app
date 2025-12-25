import { Collapser } from "pages/catalog/components/collapser";
import { ProductCard } from "pages/catalog/components/product-card";
import { products, ProductSectionData } from "pages/catalog/data/products";
import React from "react";
import { Card, SectionWrapper } from "shared/ui";
import { ProductSection } from "../product-section";
import css from "./styles.module.scss";

import ph2_32 from "assets/products/ph2-32.png";
import p1mo_150_p2mo from "assets/products/p1mo-150-p2mo.png";
import p1mo_b_1000 from "assets/products/p1mo-b-1000.png";
import p2mo_b_1000 from "assets/products/p2mo-b-1000.png";
import p1mo_g_1800 from "assets/products/p1mo-g-1800.png";
import p2mo_g_2500 from "assets/products/p2mo-g-2500.png";
import rpmo1_1000 from "assets/products/rpmo1-1000.png";

const PRODUCTS: { name: string; description: string; imageUrl: string }[] = [
  {
    name: "Неполноповоротные",
    description: "PН-2, РН-4, РН-8, РН-16, РН-32",
    imageUrl: ph2_32,
  },
  {
    name: "Неполноповоротные ручные",
    description: "Р1МО-150, Р2МО-РН-8000, Р2МО-РН-16000",
    imageUrl: p1mo_150_p2mo,
  },
  {
    name: "Многооборотные, серия В",
    description: "Р1МО-В-1000",
    imageUrl: p1mo_b_1000,
  },
  {
    name: "Для трубопроводной арматуры",
    description: "Р2МО-В-1000",
    imageUrl: p2mo_b_1000,
  },
  {
    name: "Для трубопроводной арматуры",
    description: "Р1МО-Г-1800",
    imageUrl: p1mo_g_1800,
  },
  {
    name: "Для трубопроводной арматуры",
    description: "Р2МО-Г-2500",
    imageUrl: p2mo_g_2500,
  },
  {
    name: "Планетарный",
    description: "РПМО1-1000",
    imageUrl: rpmo1_1000,
  },
];

export function CatalogSection() {
  const [selectedProduct, setSelectedProduct] =
    React.useState<ProductSectionData>(products[0]);

  return (
    <SectionWrapper className={css.catalogSection}>
      <div className={css.heading}>Редукторы</div>
      <div className={css.content}>
        <Card className={css.listCard}>
          <div className={css.title}>Список продукции</div>
          <div className={css.list}>
            {PRODUCTS.map((product, idx) => (
              <ProductCard
                key={idx}
                name={product.name}
                description={product.description}
                imageUrl={product.imageUrl}
                onClick={() => setSelectedProduct(products[idx])}
              />
            ))}
          </div>
        </Card>
        <ProductSection key={selectedProduct.name} name={selectedProduct.name}>
          {selectedProduct.items.map((item, itemIndex) => (
            <Collapser
              key={itemIndex}
              label={item.label}
              isInitiallyOpen={itemIndex === 0}
            >
              {item.render()}
            </Collapser>
          ))}
        </ProductSection>
      </div>
    </SectionWrapper>
  );
}
