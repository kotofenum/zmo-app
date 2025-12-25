import { ProductCard } from "pages/catalog/components/product-card";
import { Card, SectionWrapper } from "shared/ui";
import css from "./styles.module.scss";

const PRODUCTS: { name: string; description: string; imageUrl: string }[] = [
  {
    name: "Неполноповоротные",
    description: "PН-2, РН-4, РН-8, РН-16, РН-32",
    imageUrl: "",
  },
  {
    name: "Неполноповоротные ручные",
    description: "Р1МО-150, Р2МО-РН-8000, Р2МО-РН-16000",
    imageUrl: "",
  },
  {
    name: "Многооборотные, серия В",
    description: "Р1МО-В-1000",
    imageUrl: "",
  },
  {
    name: "Для трубопроводной арматуры",
    description: "Р2МО-В-1000",
    imageUrl: "",
  },
  {
    name: "Для трубопроводной арматуры",
    description: "Р1МО-Г-1800",
    imageUrl: "",
  },
  {
    name: "Для трубопроводной арматуры",
    description: "Р2МО-Г-2500",
    imageUrl: "",
  },
  {
    name: "Планетарный",
    description: "РПМО1-1000",
    imageUrl: "",
  },
];

export function CatalogSection() {
  return (
    <SectionWrapper className={css.catalogSection}>
      <div className={css.heading}>Редукторы</div>
      <Card className={css.listCard}>
        <div className={css.title}>Список продукции</div>
        <div className={css.list}>
          {PRODUCTS.map((product, idx) => (
            <ProductCard
              key={idx}
              name={product.name}
              description={product.description}
              imageUrl={product.imageUrl}
            />
          ))}
        </div>
      </Card>
    </SectionWrapper>
  );
}
