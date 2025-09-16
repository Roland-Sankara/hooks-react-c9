import { useEffect, useState } from "react";
import Product from "./components/Product";

function App(){
  let [products, setProducts] = useState(null)

  async function fetchData(){
    let response = await fetch('https://jsonplaceholder.typicode.com/photos')
    let data = await response.json()
    console.log(data)
    setProducts(data.slice(0,2))
  }

  useEffect(()=>{
    fetchData()
  },[])

  return(
    <div>
      <h1>Products</h1>
      {
        (products !== null) 
        ? (
        products.map((product)=>{
          console.log(product)
          return <Product key={product.id} name={product.title} price={product.id+2000} pic={product.url}/>
        })) 
        : <p>Loading...</p>
      }
      
    </div>
  )
}

export default App;



























// import { useState } from "react";

// function App(){
//   let [count, setCount] = useState(0)

//   function increase(){
//     let newCount = count + 1
//     setCount(newCount)
//   }

//   function decrease(){
//     let newCount = count - 1
//     setCount(newCount)
//   }

//   return(
//     <div>
//       <h1>Welcome to Site</h1>

//       <h3>{count}</h3>

//       <button onClick={increase}>Add+</button>
//       <button onClick={decrease}>Sub-</button>
//     </div>
//   )
// }

// export default App;