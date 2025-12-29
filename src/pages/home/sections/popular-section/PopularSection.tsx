import { popularProducts } from "pages/catalog/data/products";
import { SectionWrapper } from "shared/ui";
import { ProductCard } from "./components/product-card";
import css from "./styles.module.scss";

export function PopularSection() {
  return (
    <SectionWrapper className={css.popularSection}>
      <div className={css.heading}>Популярные серии</div>
      <div className={css.cards}>
        {popularProducts.map((product, idx) => (
          <ProductCard
            key={idx}
            imageUrl={product.imageUrl}
            name={product.description}
            category={product.category}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
