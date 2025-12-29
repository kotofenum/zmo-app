import { Collapser } from "pages/catalog/components/collapser";
import { ProductCard } from "pages/catalog/components/product-card";
import {
  productCards,
  products,
  type ProductSectionData,
} from "pages/catalog/data/products";
import React from "react";
import { Card, SectionWrapper } from "shared/ui";
import { ProductSection } from "../product-section";
import css from "./styles.module.scss";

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
            {productCards.map((product, idx) => (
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
