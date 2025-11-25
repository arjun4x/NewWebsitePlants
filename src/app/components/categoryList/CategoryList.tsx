

// import React, { useState } from 'react';

// const CategoryList = () => {
//   const [isLoading, setIsLoading] = useState(false);

//   const productList = {
//     "sectionTitle": "Shop by Category",
//     "categories": [
//       {
//         "id": "electronics",
//         "name": "Electronics",
//         "redirectTo": "/category/electronics",
//         "imageUrl": "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
//         "altText": "Smartphones, Laptops, Cameras and other electronic devices",
//         "promoTag": "Sale Live!"
//       },
//       {
//         "id": "mens-clothing",
//         "name": "Men's Fashion",
//         "redirectTo": "/category/mens-clothing",
//         "imageUrl": "https://images.unsplash.com/photo-1617137968427-85924c800a22?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
//         "altText": "Men's Shirts, T-Shirts, Jeans, and Formal Wear"
//       },
//       {
//         "id": "womens-clothing",
//         "name": "Women's Fashion",
//         "redirectTo": "/category/womens-clothing",
//         "imageUrl": "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
//         "altText": "Women's Dresses, Tops, Skirts, and Jeans",
//         "promoTag": "New Arrivals"
//       },
//       {
//         "id": "home-kitchen",
//         "name": "Home & Kitchen",
//         "redirectTo": "/category/home-kitchen",
//         "imageUrl": "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
//         "altText": "Home decor, furniture, and kitchen appliances"
//       },
//       {
//         "id": "books-media",
//         "name": "Books & Media",
//         "redirectTo": "/category/books",
//         "imageUrl": "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
//         "altText": "Books, movies, music, and video games"
//       }
//     ]
//   };

//   const handleCategoryClick = (redirectPath) => {
//     console.log(`Navigating to: ${redirectPath}`);
//     // In a real app, you would use: router.push(redirectPath);
//   };

//   if (isLoading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <div className="text-xl">Loading categories...</div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         <div className="text-center mb-12">
//           <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
//             {productList.sectionTitle}
//           </h2>
//           <p className="mt-4 text-lg text-gray-600">
//             Discover our wide range of products across various categories
//           </p>
//         </div>
        
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
//           {productList.categories.map((category) => (
//             <div
//               key={category.id}
//               className="group bg-white rounded-xl shadow-md overflow-hidden cursor-pointer transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
//               onClick={() => handleCategoryClick(category.redirectTo)}
//               onKeyDown={(e) => e.key === 'Enter' && handleCategoryClick(category.redirectTo)}
//               tabIndex={0}
//               role="button"
//             >
//               <div className="relative h-48 overflow-hidden">
//                 <img
//                   src={category.imageUrl}
//                   alt={category.altText}
//                   className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                 />
//                 {category.promoTag && (
//                   <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
//                     {category.promoTag}
//                   </span>
//                 )}
//                 <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
//               </div>
              
//               <div className="p-5">
//                 <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
//                   {category.name}
//                 </h3>
//                 <p className="mt-2 text-sm text-gray-600 line-clamp-2">
//                   {category.altText}
//                 </p>
//                 <div className="mt-4 flex items-center text-blue-600 group-hover:text-blue-800 transition-colors duration-300">
//                   <span className="text-sm font-medium">Shop now</span>
//                   <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
//                   </svg>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
        
//         <div className="mt-12 text-center">
//           <button className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
//             View all categories
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CategoryList;

import React, { useState } from 'react';

const CategoryList = () => {
  const [isLoading, setIsLoading] = useState(false);

  const productList = {
    "sectionTitle": "Shop by Category",
    "categories": [
      {
        "id": "electronics",
        "name": "Electronics",
        "redirectTo": "/category/electronics",
        "imageUrl": "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        "altText": "Smartphones, Laptops, Cameras and other electronic devices",
        "promoTag": "Sale Live!"
      },
      {
        "id": "mens-clothing",
        "name": "Men's Fashion",
        "redirectTo": "/category/mens-clothing",
        "imageUrl": "https://images.unsplash.com/photo-1617137968427-85924c800a22?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        "altText": "Men's Shirts, T-Shirts, Jeans, and Formal Wear"
      },
      {
        "id": "womens-clothing",
        "name": "Women's Fashion",
        "redirectTo": "/category/womens-clothing",
        "imageUrl": "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        "altText": "Women's Dresses, Tops, Skirts, and Jeans",
        "promoTag": "New Arrivals"
      },
      {
        "id": "home-kitchen",
        "name": "Home & Kitchen",
        "redirectTo": "/category/home-kitchen",
        "imageUrl": "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        "altText": "Home decor, furniture, and kitchen appliances"
      },
      {
        "id": "books-media",
        "name": "Books & Media",
        "redirectTo": "/category/books",
        "imageUrl": "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        "altText": "Books, movies, music, and video games"
      }
    ]
  };

  const handleCategoryClick = (redirectPath) => {
    console.log(`Navigating to: ${redirectPath}`);
    // In a real app, you would use: router.push(redirectPath);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl">Loading categories...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            {productList.sectionTitle}
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Discover our wide range of products across various categories
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {productList.categories.map((category) => (
            <div
              key={category.id}
              className="group bg-white rounded-xl shadow-md overflow-hidden cursor-pointer transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              onClick={() => handleCategoryClick(category.redirectTo)}
              onKeyDown={(e) => e.key === 'Enter' && handleCategoryClick(category.redirectTo)}
              tabIndex={0}
              role="button"
            >
              {/* <div className="relative h-48 overflow-hidden">
                <img
                  src={category.imageUrl}
                  alt={category.altText}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {category.promoTag && (
                  <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {category.promoTag}
                  </span>
                )}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
              </div> */}
              <div className="relative h-48 overflow-hidden">
  <img
    src={category.imageUrl}
    alt={category.altText}
    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
  />
   {/* <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div> */}
              </div> 
              
              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                  {category.name}
                </h3>
                <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                  {category.altText}
                </p>
                <div className="mt-4 flex items-center text-blue-600 group-hover:text-blue-800 transition-colors duration-300">
                  <span className="text-sm font-medium">Shop now</span>
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <button className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
            View all categories
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategoryList;