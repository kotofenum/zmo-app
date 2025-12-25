import { routes } from "app/router/routes";
import { Link } from "react-router";
import { Button, Card, SectionWrapper } from "shared/ui";
import { AboutCard } from "./components/about-card";
import { StatsEntry } from "./components/stats-entry";
import css from "./styles.module.scss";

export function AboutSection() {
  return (
    <SectionWrapper className={css.aboutSection}>
      <div className={css.cards}>
        <AboutCard
          label="О компании"
          title="Собственное производство"
          description="Полный цикл мех. обработки: универсальные, ЧПУ и полуавтоматические станки. Серийный выпуск одно- и двухступенчатых редукторов."
          actions={
            <Link to={routes.about}>
              <Button variant="secondary">Подробнее</Button>
            </Link>
          }
        />
        <AboutCard
          label="Продукция"
          title="Линейки редукторов"
          description="РН-2, PH-4, PH-8, PH-16, РН-32, P1MO-B-1000, P2MO-B-1000, P1MO-Г-1800, P2MO-Г-2500, РПМО1-1000."
          actions={
            <Link to={routes.catalog}>
              <Button variant="secondary">Каталог</Button>
            </Link>
          }
        />
        <AboutCard
          label="Качество"
          title="Сертификаты и патенты"
          description="Решения сертифицированы и защищены патентами. Выпуск — по ISO 5211-2001 и ГОСТ 15150-69."
          actions={
            <Link to={routes.about}>
              <Button variant="secondary">Смотреть</Button>
            </Link>
          }
        />
      </div>
      <Card className={css.stats}>
        <StatsEntry label="единиц оборудования" value={70} />
        <StatsEntry label="сотрудников" value={29} />
        <StatsEntry label="кв.м производственных площадей" value={3000} />
        <StatsEntry label="видов редукторов" value={25} />
        <StatsEntry label="редукторов в месяц" value={500} />
      </Card>
    </SectionWrapper>
  );
}
