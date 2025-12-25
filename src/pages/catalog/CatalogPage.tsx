import { CatalogSection } from "./sections/catalog-section";
import css from "./styles.module.scss";

export function CatalogPage() {
  return (
    <div className={css.page}>
      <CatalogSection />
    </div>
  );
}
