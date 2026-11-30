import styles from './StarfieldBackdrop.module.css';

export function StarfieldBackdrop() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <div className={styles.nebulaWash} />
      <div className={styles.starsSmall} />
      <div className={styles.starsMedium} />
    </div>
  );
}
