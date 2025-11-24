import ProductList from '../components/ProductList';

const products = [
  {
    id: 1,
    name: 'Lord Ganesha Murti',
    image: '',
    price: 883.57589,
    discountedPrice: 710,
    url: '',
  },
  // Add more products here...
];

export default function Home() {
  return <ProductList products={products} />;
}
