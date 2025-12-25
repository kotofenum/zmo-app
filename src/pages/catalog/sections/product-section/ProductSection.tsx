import { SectionWrapper } from "shared/ui";
import css from "./styles.module.scss";

interface IProductSectionProps extends React.PropsWithChildren {
  name: string;
}

export function ProductSection({ name, children }: IProductSectionProps) {
  return (
    <SectionWrapper className={css.productSection} borderless>
      <div className={css.heading}>{name}</div>
      <div className={css.content}>{children}</div>
    </SectionWrapper>
  );
}
