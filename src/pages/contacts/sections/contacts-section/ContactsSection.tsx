import { Card, SectionWrapper } from "shared/ui";
import css from "./styles.module.scss";

export function ContactsSection() {
  return (
    <SectionWrapper className={css.contactsSection}>
      <div className={css.heading}>Контакты</div>
      <div className={css.cards}>
        <Card className={css.card}>
          <div className={css.heading}>Генеральный директор</div>
          <div className={css.group}>
            <span>тел. +7 (3522) 44-39-10</span>
            <span>e-mail: zmo45@inbox.ru</span>
          </div>
          <div className={css.heading}>Реквизиты предприятия</div>
          <div className={css.group}>
            <span>ИНН: 4501159102</span>
            <span>КПП: 450101001</span>
            <span>ОГРН: 1104501002540</span>
            <span>ОКПО: 62615284</span>
          </div>
          <div className={css.group}>
            <span>Расчётный счёт: 4070280524200001354</span>
            <span>Банк: Филиал ПАО «Банк Уралсиб» в г. Екатеринбург</span>
            <span>БИК: 046577446</span>
            <span>Корр. счёт: 30101810165770000446</span>
          </div>
          <div className={css.heading}>Юридический адрес</div>
          <div className={css.group}>
            <span>г. Курган, ул. 2-я Часовая, д. 50</span>
          </div>
        </Card>
        <Card className={css.card}>
          <div className={css.heading}>Карта</div>
          <div className={css.map}></div>
        </Card>
      </div>
    </SectionWrapper>
  );
}
