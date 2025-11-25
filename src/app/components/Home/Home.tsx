'use client'
import React,{useContext,Suspense} from 'react'
import Register from '../User/Register'
// import ProductMainPage from '../ProductList/ProductMainPage';
import { LoginButtonContext } from '@/app/context/loginButtonContext';
import CategoryListMain from '../categoryList/CategoryListMain';
import Login from '../User/Login';
import Slider from '../HomeSlider/Silder';
import CarouselFallback from '../HomeSlider/CarouselFallback'

const Home = () => {


    const {RegisterShow,loginShow} = useContext(LoginButtonContext)


  return (
    <>  

   {RegisterShow && <Register/>}  
   {loginShow && <Login/>}
      <section className="flex-grow flex">
      <Suspense fallback={<CarouselFallback/>}>
        <Slider/>
      </Suspense>
 
     
      </section>  
      <CategoryListMain/>
    {/* <ProductMainPage/> */}
    </>
    
  )
}

export default Home
