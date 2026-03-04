import styles from './Footer.module.css';
import logo from "../../../assets/Header/logo.svg"

const Footer = () => {

  return (
    <footer className={styles.header}>
      <img src={logo} alt="logo"/>
      Footer
    </footer>
  )
}

export default Footer