import styles from './Body.module.css';
import ListCoffeeSetsCards from './ListCoffeeSetsCards/ListCoffeeSetsCards';
import ListNewCards from './ListNewCards/ListNewCards';
import ListPopularCards from './ListPopularCards/ListPopularCards';
import PreviewCards from './PreviewCards/PreviewCards';
import VarietiesOfTheWeek from './VarietiesOfTheWeek/VarietiesOfTheWeek';

const Body = () => {
  return (
    <main className={styles.body}>
      <p className={styles.mainHeading}><span>WE ROAST COFFEE EVERY DAY</span><br />
      and deliver it all over World.</p>
      <PreviewCards />
      <VarietiesOfTheWeek />
      <ListNewCards />
      <ListPopularCards />
      <ListCoffeeSetsCards />
      {/* Здесь будет map генерирующий ассортимент с разными заголовками*/}
    </main>
  )
}

export default Body