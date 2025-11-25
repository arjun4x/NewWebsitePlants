// 'use client'
// import React,{useState,useEffect} from 'react'
// import axios from 'axios';

// const Page = () => {

//   const [data,setData] = useState([]);

//   useEffect(()=>{
// (async()=>{
//   try{
//   const resp = await  axios.get('https://dummyjson.com/products');
//   debugger
//     setData(resp?.data?.products ? resp?.data?.products : []);
//   }catch(erro){
//     console.log(erro);
//       setData([]);
//   }

// })()
//   },[])


//   return (
//     <>
//     {data &&
//     data?.map((item,index)=>{
//       console.log(item)
//       return(
//         <>  
//          <h1 key={index} >{item?.description}</h1>
//          <br/>
//         </>
     
//       )
//     })
//     }
//     </>
//   )
// }

// export default Page
// 'use client'

// import React,{useState,useEffect, useCallback} from 'react';
// import axios from 'axios';
// import { useFieldArray } from 'react-hook-form';




// const Page = () =>{

//   const [data,setData] = useState([]);
//   const [displayContent,setDisplayContent] = useState([]);
//   const [pageNo,setPageNo] = useState(1); 
//   let pageListNO = 15; 
//   let pageNO = 1;

//   useEffect(()=>{
//     (async()=>{

//       try{

//         const resp = await axios.get('https://dummyjson.com/products');
//         setData(resp?.data?.products ? resp?.data?.products : []);
//         const pageData = resp?.data?.products?.slice(pageNO-1 *pageListNO,pageNO *pageListNO)
//  setDisplayContent(pageData);
//   console.log(resp?.data);
//       }catch(error){
//         console.log(error);
// // setData(resp?.data?.products ? resp?.data?.products : []);
//       }
   

//     })()
//   },[])

//   useEffect(()=>{

//      const startIndex = (pageNo-1) *pageListNO;
//      const endIndex = pageNo *pageListNO;

//         const pageData = data?.slice(startIndex,endIndex);
//         debugger
//  setDisplayContent(pageData);
//  console.log(pageData);

//   },[pageNo,data])

//   const handleClick = useCallback((val) =>{
//     debugger
//   if(val  == 'Next'){
// setPageNo((prev)=>{ 
// debugger
//   return prev+1
// })
//   }else{
// setPageNo((prev)=> prev == 1 ?  prev : prev -1)
//   }

//   },[])


//   return(
//     <>
//  {
//   displayContent?.map((item,index)=>
//     (
//   <>
//   <h1>{item?.title}</h1>
//   <br/>
//   <p>{item?.description}</p>
//   <br/>
//   <br/>
 
//   </>
// )  
//   )
//  }
//   <button onClick={()=>{handleClick('Next')}}>Next</button>{'           '}<button onClick={()=>{handleClick('Prev')}}>prev</button>
//     </>
//   )

// }
// export default Page;

// 'use client'

// import React, { useState, useEffect, useCallback } from 'react';
// import axios from 'axios';

// const Page = () => {
//   const [data, setData] = useState([]);
//   const [displayContent, setDisplayContent] = useState([]);
//   const [pageNo, setPageNo] = useState(1);

//   const pageListNO = 10; // items per page

//   // 🔹 1. Fetch all data once
//   useEffect(() => {
//     (async () => {
//       try {
//         const resp = await axios.get('https://dummyjson.com/products');
//         setData(resp?.data?.products ?? []);
//       } catch (error) {
//         console.log('Error fetching data:', error);
//       }
//     })();
//   }, []);

//   // 🔹 2. Slice data when page changes
//   useEffect(() => {
//     const startIndex = (pageNo - 1) * pageListNO;
//     const endIndex = pageNo * pageListNO;
//     const pageData = data.slice(0, endIndex); // show all data up to that page
//     setDisplayContent(pageData);
//   }, [pageNo, data]);

//   // 🔹 3. Handle scroll to bottom
//   useEffect(() => {
//     const handleScroll = () => {
//       const { scrollTop, scrollHeight, clientHeight } = document.documentElement;

//       // If user reached bottom
//       if (scrollTop + clientHeight >= scrollHeight - 100) {
//         setPageNo((prev) => {
//           // Only increase if more data available
//           const maxPages = Math.ceil(data.length / pageListNO);
//           return prev < maxPages ? prev + 1 : prev;
//         });
//       }
//     };

//     window.addEventListener('scroll', handleScroll);

//     return () => {
//       window.removeEventListener('scroll', handleScroll);
//     };
//   }, [data]);

//   // 🔹 4. Render content
//   return (
//   <>   
//    <div style={{ padding: '20px' }}>
//       {displayContent.map((item) => (
//         <div key={item.id} style={{ marginBottom: '30px' }}>
//           <h2>{item.title}</h2>
//           <p>{item.description}</p>
//         </div>
//       ))}

//       {displayContent.length < data.length && (
//         <p style={{ textAlign: 'center', margin: '20px 0' }}>Loading more...</p>
//       )}
//     </div>
//   </>

//   );
// };

// export default Page;

'use client'

import React,{useState,useEffect,useCallback} from 'react';
import axios from 'axios';


const Page = () =>{
  const [content,setContent] = useState([])
  const [pageNo,setPageNo] = useState(1);
  const [data,setData] = useState([])
 const listNo = 10;
  useEffect(()=>{
    (async()=>{
        try{
            const resp = await axios.get('https://dummyjson.com/products');
            setData(resp?.data?.products ?? [] );
            console.log(resp?.data?.products);

            
        }catch(erro){
          console.log(erro)
        }
    })()
  
  },[])

  useEffect(()=>{

            const startIndex = ( pageNo - 1 ) * listNo ;
          
            const endIndex = ( pageNo  ) * listNo ;
            console.log(startIndex,endIndex);
debugger  
            setContent(data?.slice(startIndex,endIndex));


  },[data,pageNo])
  console.log(content,'sdsdf');
  
useEffect(()=>{

const handleScroll = () => {

  const {scrollHeight,clientHeight,scrollTop} = document.documentElement;

  if(scrollTop + clientHeight < scrollHeight - 100){
    console.log(data.length,pageNo);
    
    const maxlength = Math.round((data.length/listNo));
    debugger
  setPageNo((prev)=> prev < maxlength ? prev + 1  : prev);
  }
}

window.addEventListener('scroll',handleScroll);

return(()=>{
  window.removeEventListener('scroll',handleScroll);  
}

)  

},[data,pageNo])

  return (
    <>
   {content?.map((item,index)=>{
      return(
 <React.Fragment key={index} >
 <br/>
  <h1>{item.title}</h1>
 <p>{item.description}</p>
 <br/>


</React.Fragment>
    
       )
  }
  )
  }
    </>

  )
}

export default Page;

