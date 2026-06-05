import React, { useState, useEffect } from 'react'; // Import useEffect



import { product_list, menu_list } from '../assets/handicraft product/assets'; // Import product_list and assets
import all_image from '../assets/handicraft product/All.jpg';



import ProductItem from '../Component/ProductItem'; // Assuming you have a ProductItem component



const Product = () => {

  const [category, setCategory] = useState("All");

  const initialMaxPrice = Math.max(...product_list.map(p => p.price), 0); 

  const [maxPrice, setMaxPrice] = useState(initialMaxPrice.toString()); // Initialize maxPrice with the highest product price

  const minPrice = 0; // Fixed minimum price



  // Pagination state

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 8; // Display 8 items per page



  const resetFilters = () => {

    setCategory("All");

    setMaxPrice(initialMaxPrice.toString());

    setCurrentPage(1); // Reset current page when filters are reset

  };



  console.log("product_list:", product_list); // Log product_list



  const handleCategory = (menuName) => { // Changed to directly accept menuName

    setCategory(menuName);

    setCurrentPage(1); // Reset to first page on category change

  };



  const handlePriceChange = (e) => {

    setMaxPrice(e.target.value);

    setCurrentPage(1); // Reset to first page on price change

  };



  const filteredProducts = product_list.filter(product => {

    // Category Filter

    if (category === "All" || product.category === category) {

      // Price Filter

      const productPrice = product.price;

      const max = parseFloat(maxPrice);



      // Filter only based on max price (minPrice is implicitly 0)

      if (productPrice >= minPrice && productPrice <= max) { 

        return true;

      }

    }

    return false;

  });



  console.log("filteredProducts:", filteredProducts); // Log filteredProducts



  // Pagination Logic

  const indexOfLastItem = currentPage * itemsPerPage;

  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);



  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);



  const paginate = (pageNumber) => setCurrentPage(pageNumber);



  // Function to get visible page numbers, including ellipses

  const getVisiblePageNumbers = () => {

    const pageNumbers = [];

    const maxPageButtons = 5; // Number of page buttons to show directly

    const startPage = Math.max(1, currentPage - Math.floor(maxPageButtons / 2));

    const endPage = Math.min(totalPages, startPage + maxPageButtons - 1);



    if (startPage > 1) {

      pageNumbers.push(1);

      if (startPage > 2) {

        pageNumbers.push('...');

      }

    }



    for (let i = startPage; i <= endPage; i++) {

      pageNumbers.push(i);

    }



    if (endPage < totalPages) {

      if (endPage < totalPages - 1) {

        pageNumbers.push('...');

      }

      pageNumbers.push(totalPages);

    }

    return [...new Set(pageNumbers)]; // Ensure unique numbers

  };



  const visiblePageNumbers = getVisiblePageNumbers();



  // Effect to reset page when filters change (if not already handled by setCurrentPage(1) in handlers)

  useEffect(() => {

    setCurrentPage(1);

  }, [category, maxPrice]); // Run when category or maxPrice changes



  return (

    <div className='flex flex-col md:flex-row p-4'>

      {/* Filter Section */}

      {/* Filter Section */}
      <div className='w-full md:w-1/4 p-4 border-b md:border-b-0 md:border-r border-gray-200'>
        <h2 className='text-2xl font-bold mb-4'>Filter Products</h2>

        {/* Category Filter */}
        <div className='mb-6'>
          <h3 className='text-xl font-semibold mb-2'>Category</h3>
          <div className='grid grid-cols-2 gap-3 justify-items-center'> {/* 2 categories per row */}
            {[{ menu_name: "All", menu_image: all_image }, ...menu_list].map((item, index) => (
              <div
                key={index}
                onClick={() => handleCategory(item.menu_name)} // Use handleCategory
                className={`w-24 h-24 md:w-28 md:h-28 flex flex-col items-center justify-center border border-gray-300 rounded-full cursor-pointer transition-all duration-200 px-2 overflow-hidden
                            ${category === item.menu_name ? 'bg-orange-800 text-white shadow-md' : 'bg-white hover:bg-gray-100'}`}
              >
                <img src={item.menu_image} alt={item.menu_name} className="w-10 h-10 md:w-12 md:h-12 object-contain mb-1 rounded-full" />
                <p className="text-[10px] md:text-xs font-bold text-center leading-tight">{item.menu_name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Price Filter - Range Slider */}
        <div className='mb-6'>
          <h3 className='text-xl font-semibold mb-2'>Max Price</h3>
          <input
            type='range'
            min='0'
            max={initialMaxPrice} // Set max of slider to the highest product price
            value={maxPrice}
            onChange={handlePriceChange}
            className='w-full accent-orange-800' // Added accent color for the slider thumb
          />
          <p className="mt-2 text-center text-lg font-medium">Rs. {maxPrice}</p> {/* Display current max price */}
        </div>

        {/* Reset Filter Button */}
        <div className='mt-6'>
          <button
            onClick={resetFilters}
            className='w-full bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-full transition-colors duration-200'
          >
            Reset Filters
          </button>
        </div>
      </div>

      {/* Product Display Section */}
      <div className='w-full md:w-3/4 p-4'>
        <h2 className='text-3xl font-bold text-center mb-6'>All Products</h2>
        <div className='grid grid-cols-2 min-[1000px]:grid-cols-3 min-[1151px]:grid-cols-4 gap-4 md:gap-6'>

          {currentItems.length > 0 ? (

            currentItems.map((product, index) => {

              console.log("Rendering ProductItem for product:", product); // Log individual product

              return <ProductItem key={index} product={product} />;

            })

          ) : (

            <p className='text-center text-gray-500 col-span-full'>No products found matching your criteria.</p>

          )}

        </div>



        {/* Pagination Controls */}

        {totalPages > 1 && (

          <div className='flex justify-center mt-8 space-x-2'>

            {/* Previous Button */}

            <button

              onClick={() => paginate(currentPage - 1)}

              disabled={currentPage === 1}

              className={`px-4 py-2 rounded-full font-semibold transition-colors duration-200

                          ${currentPage === 1 ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}

            >

              Previous

            </button>



            {/* Page Numbers with Ellipsis */}

            {visiblePageNumbers.map((number, index) => (

              <button

                key={index} // Using index as key for ellipses is fine here

                onClick={() => typeof number === 'number' && paginate(number)}

                className={`px-4 py-2 rounded-full font-semibold transition-colors duration-200

                            ${currentPage === number ? 'bg-orange-800 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}

                            ${typeof number !== 'number' ? 'cursor-default' : ''}`}

                disabled={typeof number !== 'number'} // Disable ellipsis buttons

              >

                {number}

              </button>

            ))}



            {/* Next Button */}

            <button

              onClick={() => paginate(currentPage + 1)}

              disabled={currentPage === totalPages}

              className={`px-4 py-2 rounded-full font-semibold transition-colors duration-200

                          ${currentPage === totalPages ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}

            >

              Next

            </button>

          </div>

        )}

      </div>

    </div>

  );

};



export default Product;