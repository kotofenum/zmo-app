import { Section } from "./sections";

import css from "./styles.module.scss";

export function HomePage() {
  return (
    <div className={css.homePage}>
      <Section.Hero />
      <Section.About />
      <Section.Popular />
      <Section.WhyUs />
      <Section.Feedback />
    </div>
  );
}
