import styles from '../Products.module.css'
import fav from '../../../assets/ProductCard/Star.svg'
import reviews from '../../../assets/ProductCard/chat_bubble.svg'
import coffee from '../../../assets/ProductCard/coffeePic.png'
import ProgressBar from '../../common/ProgressBar'
import buy from '../../../assets/ProductCard/buy.svg'

interface PropsCard {
  name: string
}

const ProductCard = ({name}: PropsCard) => {
  return (
    <div className={styles.productCard}>
      <div className={styles.productCardHead}>
        <div>
          <p>for espresso</p>
          <p><b>{name}</b></p>
          <p>natural</p>
        </div>
        <div>
          <div>
            <img src={fav} alt="fav" />
            <img src={reviews} alt="reviews" />
          </div>
          <p style={{ backgroundColor: 'black', borderRadius: '4px', padding: '2px 6px', color: 'white'}}>sort of week</p>
          <p>recommended</p>
        </div>
      </div>
      <div className={styles.productCardBody}>
        <img src={coffee} alt="coffee" />
        <p>Dense coffee with notes of roasted nuts, chocolate and caramel</p>
      </div>
      <div className={styles.productCardFooter}>
        <div>
          <div className={styles.scales}>
            <p>density</p>
            <ProgressBar progress={75} />
          </div>
          <div className={styles.scales}>
            <p>acidity</p>
            <ProgressBar progress={50} />
          </div>
        </div>
        <div className={styles.buttonsInCard}>
          <div>
            <button className={styles.changeGr}>250 g <span>-20%</span></button>
            <button className={styles.changeGr}>500 g <span>-30%</span></button>
          </div>
          <button className={styles.buttonBuy}><img src={buy} alt="buy" /> $10.99</button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard