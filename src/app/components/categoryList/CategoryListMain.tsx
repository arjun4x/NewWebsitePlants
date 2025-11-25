'use client'

import React,{useState} from 'react'
import CategoryList from './CategoryList.tsx';

const CategoryListMain = () => {

  const [isLoading,setIsLoading] = useState(false);


    const productList = {
  "sectionTitle": "Shop by Category",
  "categories": [
    {
      "id": "electronics",
      "name": "Electronics",
      "redirectTo": "/category/electronics",
      "imageUrl": "/imges/electronics.jpg",
      // "imageUrl": "../../../../public/imges/electronics.jpg",
      "altText": "Smartphones, Laptops, Cameras and other electronic devices",
      "promoTag": "Sale Live!"
    },
    {
      "id": "mens-clothing",
      "name": "Men's Fashion",
      "redirectTo": "/category/mens-clothing",
      "imageUrl": "/imges/menfashion.avif",
      // "imageUrl": "../../../../public/imges/menfashion.avif",
      // "imageUrl": "https://example.com/images/categories/mens-fashion.jpg",
      "altText": "Men's Shirts, T-Shirts, Jeans, and Formal Wear"
    },
    {
      "id": "womens-clothing",
      "name": "Women's Fashion",
      "redirectTo": "/category/womens-clothing",
      "imageUrl": "/imges/womenfashion.avif",
      // "imageUrl": "../../../../public/imges/womenfashion.avif",
      // "imageUrl": "https://example.com/images/categories/womens-dresses.jpg",
      "altText": "Women's Dresses, Tops, Skirts, and Jeans",
      "promoTag": "New Arrivals"
    },
    {
      "id": "home-kitchen",
      "name": "Home & Kitchen",
      "redirectTo": "/category/home-kitchen",
      "imageUrl": "/imges/electronics.jpg",
      // "imageUrl": "../../../../public/imges/electronics.jpg",
      // "imageUrl": "https://example.com/images/categories/home-kitchen.jpg",
      "altText": "Home decor, furniture, and kitchen appliances"
    },
    {
      "id": "books-media",
      "name": "Books & Media",
      "redirectTo": "/category/books",
      "imageUrl": "/imges/electronics.jpg",
      // "imageUrl": "../../../../public/imges/electronics.jpg",
      // "imageUrl": "https://example.com/images/categories/books.jpg",
      "altText": "Books, movies, music, and video games"
    }
  ]
}

  return (
  <div style={{"padding": "50px"}}>
        {/* <h1>Product List</h1> */}
      <CategoryList
       sectionTitle={productList?.sectionTitle}
       categories={productList.categories}
       isLoading={isLoading}
      
      />
    </div>
  )
}

export default CategoryListMain