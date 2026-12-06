
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

function Home() {

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  useEffect(() => {

    async function fetchProducts() {
      try {
        setLoading(true);
        setError("");

        const [productResponse, categoryResponse] =
          await Promise.all([
            fetch("https://fakestoreapi.com/products"),
            fetch("https://fakestoreapi.com/products/categories")
          ]);

        if (!productResponse.ok || !categoryResponse.ok) {
          throw new Error("Unable to fetch products");
        }

        const productData = await productResponse.json();
        const categoryData = await categoryResponse.json();

        setProducts(productData);
        setCategories(categoryData);

      } catch (err) {
        setError("Something went wrong. Please try again!");
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();

  }, []);

  let filteredProducts = products.filter(product => {

    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (loading) {
    return <h2 className="message">Loading products... ⏳</h2>;
  }

  if (error) {
    return (
      <div className="message">
        <h2>{error}</h2>
        <button onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <main className="home">

      <section className="hero">
        <h1>Welcome to ShopEase 🛍️</h1>
        <p>Find your favourite products at great prices.</p>
      </section>

      <section className="controls">

        <input
          type="search"
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          aria-label="Search products"
        />

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          <option value="all">All Categories</option>

          {categories.map(item => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={e => setSort(e.target.value)}
        >
          <option value="default">Sort By</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>

      </section>

      <h2 className="section-title">Our Products</h2>

      {filteredProducts.length === 0 ? (
        <p className="message">No products found.</p>
      ) : (
        <section className="product-grid">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </section>
      )}

    </main>
  );
}

export default Home;
