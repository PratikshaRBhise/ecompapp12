import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [cnt, setCnt] = useState(0);

  useEffect(() => {
    fetch('http://localhost:3000/products')
      .then(res => res.json())
      .then(res1 => setProducts(res1))
      .catch(err => console.error("Error fetching products:", err));
  }, [cnt]);

  console.log(products);

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => setCnt(cnt + 1)}>Reload</button>

      <h3>Products List</h3>
      <ul>
        {products.map((p, i) => (
          <li key={i}>{p.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
