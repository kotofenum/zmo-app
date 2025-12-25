import { Collapser } from "./components/collapser";
import { products } from "./data/products";
import { CatalogSection } from "./sections/catalog-section";
import { ProductSection } from "./sections/product-section";
import css from "./styles.module.scss";

export function CatalogPage() {
  return (
    <div className={css.page}>
      <CatalogSection />
      {products.map((product, productIndex) => (
        <ProductSection key={productIndex} name={product.name}>
          {product.items.map((item, itemIndex) => (
            <Collapser key={itemIndex} label={item.label}>
              {item.render()}
            </Collapser>
          ))}
        </ProductSection>
      ))}
    </div>
  );
}
