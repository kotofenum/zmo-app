import { SectionWrapper } from "shared/ui";
import { DocumentCard } from "./components/document-card";
import css from "./styles.module.scss";

export function DocumentsSection() {
  return (
    <SectionWrapper className={css.documentsSection}>
      <div className={css.heading}>Лицензии и сертификаты</div>
      <div className={css.documents}>
        <DocumentCard category="Патент" imageUrl={""} />
        <DocumentCard category="Сертификат" imageUrl={""} />
        <DocumentCard category="Разрешение" imageUrl={""} />
      </div>
    </SectionWrapper>
  );
}
