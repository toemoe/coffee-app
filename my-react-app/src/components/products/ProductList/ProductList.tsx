import ProductCard from "../ProductCard/ProductCard"
import styles from '../Products.module.css'

const ProductList = () => {
  const products = [
    {id: 1, name: 'BRAZILIA COFFEE'},
    {id: 2, name: 'BRAZILIA COFFEE'},
    {id: 3, name: 'BRAZILIA COFFEE'},
    {id: 4, name: 'BRAZILIA COFFEE'},
  ]
  return (
    <div className={styles.productList}>
      {products.map((product) => (
        <ProductCard key={product.id} name={product.name} />
      ))}
    </div>
  )
}

export default ProductList