import { routes } from "app/router/routes";
import { Link } from "react-router";
import { Button, SectionWrapper } from "shared/ui";
import css from "./styles.module.scss";

export function HeroSection() {
  return (
    <SectionWrapper className={css.heroSection} orientation="horizontal">
      <div className={css.info}>
        <div className={css.title}>
          Редукторы и приводы для трубопроводной арматуры
        </div>
        <div className={css.description}>
          ООО «Курганский завод механической обработки». Серийные редукторы
          РН-2…РН-32, P1MO, P2MO, РПМО1-1000. Поставка по РФ, техническая
          поддержка, сертификаты.
        </div>
        <div className={css.cta}>
          <Link to={routes.catalog}>
            <Button>Смотреть продукцию</Button>
          </Link>
          <Button variant="secondary">Запросить звонок</Button>
        </div>
      </div>
      <div className={css.illustration} />
    </SectionWrapper>
  );
}
