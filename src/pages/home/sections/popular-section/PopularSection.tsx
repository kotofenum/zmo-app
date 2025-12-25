import { SectionWrapper } from "shared/ui";
import { ProductCard } from "./components/product-card";
import css from "./styles.module.scss";

export function PopularSection() {
  return (
    <SectionWrapper className={css.popularSection}>
      <div className={css.heading}>Популярные серии</div>
      <div className={css.cards}>
        <ProductCard
          imageUrl={""}
          name="РН-2 - РН-32"
          category="Неполноповоротные редукторы"
        />
        <ProductCard
          imageUrl={""}
          name="P1MO-B-1000"
          category="Приводы для трубопроводной арматуры"
        />
        <ProductCard
          imageUrl={""}
          name="РРПМО1-1000"
          category="Планетарный редуктор"
        />
      </div>
    </SectionWrapper>
  );
}
