import styles from '../Body.module.css'

const VarietiesOfTheWeek = () => {
  return (
    <div className={styles.VarietiesOfTheWeek}>
      <p><span>VARIETIES OF THE WEEK</span> with discount</p>
      <div>
        <p>COFFEE MAGAZINE</p>
        <p><b>RED EYE COFFEE DRINK:<br/> FEATURES, RECIPE, VARIATIONS</b></p>
        <button>READ MORE</button>
      </div>
    </div>
  );
}

export default VarietiesOfTheWeek;