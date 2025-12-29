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

          <iframe
            className={css.map}
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2263.4279291737785!2d65.25549731561712!3d55.43776998047027!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x43b7be66c60abff5%3A0xbd920cf7e6187410!2z0YPQuy4gMiDQp9Cw0YHQvtCy0LDRjywgNTAsINCa0YPRgNCz0LDQvSwg0JrRg9GA0LPQsNC90YHQutCw0Y8g0L7QsdC7LiwgNjQwMDA4!5e0!3m2!1sru!2sru!4v1467555442272"
            // style="position:absolute;left:0;top:0;width:100%;height:100%;border:0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Card>
      </div>
    </SectionWrapper>
  );
}
