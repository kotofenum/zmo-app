import { Section } from "./sections";
import css from "./styles.module.scss";

export function ContactsPage() {
  return (
    <div className={css.page}>
      <Section.Contacts />
    </div>
  );
}
