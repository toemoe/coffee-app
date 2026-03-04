import styles from '../Body.module.css';

const PreviewCards = () => {
  return (
    <div className={styles.cards}>
      <div className={styles.cardEspresso}>
        <p>
          COFFEE<span> FOR ESPRESSO</span>
        </p>
      </div>
      <div className={styles.cardFilter}>
        <p>COFFEE<span> FOR FILTER</span></p>
      </div>
      <div className={styles.cardAccessories}>
        <p><span>ACCESSORIES</span></p>
      </div>
      <div className={styles.cardLogin}>
        <div>
          <p><span>LOG IN</span> FOR GET DISCOUNT</p>
          <p>more discounts in the account</p>
        </div>
        <div>
          <button className={styles.loginBtn}>LOG IN</button>
          <button className={styles.registerBtn}>REGISTER</button>
        </div>
      </div>
    </div>
  );
}

export default PreviewCards;