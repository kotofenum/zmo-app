import { SectionWrapper } from "shared/ui";
import { AdvantageCard } from "./components/advantage-card";
import css from "./styles.module.scss";

export function WhyUsSection() {
  return (
    <SectionWrapper className={css.whyUsSection}>
      <div className={css.heading}>Почему выбирают нас</div>
      <div className={css.cards}>
        <AdvantageCard
          title="Надёжность"
          description="Ресурс — 3000 циклов, срок службы — не менее 30 лет. Контроль качества на всех этапах."
        />
        <AdvantageCard
          title="Совместимость"
          description="Стандарты ISO 5211-2001 и ГОСТ 15150-69. Посадочные размеры — по требованиям арматуростроения."
        />
        <AdvantageCard
          title="Поддержка"
          description="Помогаем с подбором, документацией и эксплуатацией. Работаем с предприятиями по всей РФ."
        />
      </div>
    </SectionWrapper>
  );
}
