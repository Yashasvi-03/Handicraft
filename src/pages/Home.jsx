import React, { useState } from 'react'
import Carousal from '../Component/Carousal'
import ExploreMenu from '../Component/ExploreMenu';
import ProductDisplay from '../Component/ProductDisplay';

const Home = () => {
  const [category,setCategory]=useState('All');
  return (
    <div className='overflow-x-hidden'>
      
      <Carousal/>
      <ExploreMenu category={category} setCategory={setCategory}/>
      <ProductDisplay category={category} limit={6}/> {/* Pass limit prop here */}
    </div>
  )
}

export default Home