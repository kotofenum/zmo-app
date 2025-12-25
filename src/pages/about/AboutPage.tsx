import { Section } from "./sections";
import css from "./styles.module.scss";

export function AboutPage() {
  return (
    <div className={css.page}>
      <Section.Description />
      <Section.History />
      <Section.Documents />
    </div>
  );
}
