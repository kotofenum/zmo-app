import { SectionWrapper } from "shared/ui";
import { EpochsCard } from "./components/epochs-card";
import { PhotosCard } from "./components/photos-card";
import css from "./styles.module.scss";

export function HistorySection() {
  return (
    <SectionWrapper className={css.historySection}>
      <div className={css.heading}>История предприятия</div>
      <div className={css.cards}>
        <EpochsCard className={css.card} />
        <PhotosCard className={css.card} />
      </div>
    </SectionWrapper>
  );
}
