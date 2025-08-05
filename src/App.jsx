import { useEffect, useState } from 'react';
import SearchBar from './components/Layout/SearchBar';
import CardProduct from './components/CardProduct';
import { getData } from './api/api';



function App() {
  const [products, setProducts] = useState([]);
  const [category, setcategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);

  // Fetch products based on category
  useEffect(() => {
    const url =
      category === 'all'
        ? `${import.meta.env.VITE_BASE_URL}/products`
        : `${import.meta.env.VITE_BASE_URL}/products/category/${category}`;

    fetch(url)
      .then(res => res.json())
      .then(data => {
        setProducts(data.products || []);
        setFilteredProducts(data.products || []); // default to full list
      });
  }, [category]);

  

  // 🔍 Search by title or category (within loaded 30 products)
  const handleSearch = () => {
    const lower = searchTerm.toLowerCase();

    const result = products.filter(
      (p) =>
        p.title.toLowerCase().includes(lower) ||
        p.category.toLowerCase().includes(lower)
    );

    setFilteredProducts(result);
  };

  return (
    <div className='bg-gray-200 pt-10'>
      <main className='container mx-auto mb-20'>
        {/* category Dropdown */}
        <div className='flex justify-center gap-4 items-center mb-5'>
          <select
            name="Filter"
            id="category"
            className='text-xl font-medium bg-blue-950 text-white rounded-sm mb-5 px-2.5 py-2'
            onChange={(e) => setcategory(e.target.value)}
            value={category}
          >
            <option value="all">All</option>
            <option value="beauty">Beauty</option>
            <option value="fragrances">Fragrance</option>
            <option value="furniture">Furniture</option>
            <option value="groceries">Groceries</option>
          </select>
          {/* Search Bar with Button */}
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onSearch={handleSearch}
        />
        </div>

        

        {/* Product Cards */}
        <section className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
          {filteredProducts.map(product => (
            <CardProduct
              key={product.id}
              title={product.title}
              description={product.description}
              category={product.category}
              price={product.price}
              stock={product.stock}
              thumbnail={product.thumbnail}
              rating={product.rating}
              id={product.id}
            />
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;
