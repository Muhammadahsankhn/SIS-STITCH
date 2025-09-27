import React from 'react'
import ProductList from '../components/ProductList'


const AllProduct = () => {
  return (
    <div>
        <ProductList category={["bestselling", "newarrival", "trending", "limitededition"]} heading="All Product!"/>
    </div>
  )
}

export default AllProduct