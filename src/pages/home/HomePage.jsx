import axios from 'axios';
import { useEffect, useState } from 'react';
import './HomePage.css';
import { Header } from '../../components/Header';
import Checkmart from '../../assets/images/icons/checkmark.png'
import { ProductsGrid } from './ProductsGrid';
import { useSearchParams } from 'react-router';

export function HomePage({ cart,loadCart }) {

  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search');

  // fetch('http://localhost:3000/api/products')
  //   // .then((response)=>{
  //   //   response.json().then((data)=>{
  //   //     console.log(data);
  //   //   });
  //   // });
  //   .then((response)=>{
  //     return response.json();
  //   }).then((data)=>{
  //     console.log(data);
  //   });

  // useEffect(() => {
  //   axios.get('/api/products')
  //     .then((response) => {
  //       // console.log(response.data);
  //       setProducts(response.data);
  //     });
  // }, []);

  useEffect(()=>{
    const getHomeData = async ()=>{
      const urlPath = search ? `/api/products?search=${search}` : '/api/products';
      const response = await axios.get(urlPath);
      setProducts(response.data);
    };
    getHomeData();
  },[search]);

  return (
    <>
      <link rel="icon" type="image/svg+xml" href="home-favicon.png" />

      <title>Ecommerce Project</title>
      <Header cart={cart} />
      <div className="home-page">
        <ProductsGrid products={products} loadCart={loadCart} />
      </div>
    </>
  );
}