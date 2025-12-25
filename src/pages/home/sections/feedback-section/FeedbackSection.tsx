import { Button, Card, SectionWrapper } from "shared/ui";
import { Field } from "shared/ui/field";
import { TextInput } from "shared/ui/text-input";
import css from "./styles.module.scss";

export function FeedbackSection() {
  return (
    <SectionWrapper
      className={css.feedbackSection}
      variant="light"
      orientation="horizontal"
    >
      <div className={css.info}>
        <div className={css.heading}>Оставить заявку</div>
        <div className={css.description}>
          Произведём подбор редуктора и свяжемся для уточнения деталей.
        </div>
        <ul className={css.list}>
          <li className={css.item}>Срок ответа — в рабочее время</li>
          <li className={css.item}>По РФ, техподдержка, документы</li>
        </ul>
      </div>
      <Card className={css.form}>
        <Field label="Ваше имя" required>
          <TextInput placeholder="Например, Иван" />
        </Field>
        <Field label="Телефон для связи" required>
          <TextInput placeholder="+7 (___) ___-__-__" />
        </Field>
        <Field label="Комментарий">
          <TextInput placeholder="Модель, условия, вопросы..." />
        </Field>
        <div className={css.actions}>
          <Button>Отправить</Button>
          <div className={css.disclaimer}>
            Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
          </div>
        </div>
      </Card>
    </SectionWrapper>
  );
}
