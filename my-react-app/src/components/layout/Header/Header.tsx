import styles from './Header.module.css';
import logo from "../../../assets/Header/logo.svg"
import favorite from "../../../assets/Header/favorite.svg"
import search from "../../../assets/Header/search.svg"
import cart from "../../../assets/Header/shopping_bag.svg"
import mobile from "../../../assets/Header/mobileButton.svg"
import { useState } from 'react';

const Header = () => {
  const [isExpanded, setIsExpanded] = useState(false)
  return (    
    <header className={styles.header}>
        <img src={logo} alt="logo" className={styles.logoImage} />
        <div className={styles.mainButtons}>
          <button className={styles.button}>COFFEE SHOP</button>
          <button className={styles.button}>COMMUNITY</button>
          <button className={styles.button}>REVIEWS</button>
          <button className={styles.button}>CONTACT</button>
        </div>
        <div className={styles.mobileButton} onClick={() => setIsExpanded(prev => !prev)}>
          <img src={mobile} alt='mobile' />
        </div>
      <div className={styles.smallButtons}>
        <img src={favorite} alt="favorite" />
        <img src={search} alt="logo" />
        <img src={cart} alt="logo" />
      </div>

      <div className={`${styles.expandedMenu} ${isExpanded ? styles.expanded: ''}`}>
        <button className={styles.mbutton}>COFFEE SHOP</button>
        <button className={styles.mbutton}>COMMUNITY</button>
        <button className={styles.mbutton}>REVIEWS</button>
        <button className={styles.mbutton}>CONTACT</button>
      </div>
    </header>
  )
}

export default Header