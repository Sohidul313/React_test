import React, { useEffect, useState } from "react";

export const App = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h1 className="text-3xl text-center mt-20">Loading...</h1>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold underline text-center mt-5">Product List</h1>

      <div className="flex py-10 w-full flex-wrap gap-10 justify-center">
        {products.map((item) => (
          <div
            className="h-[260px] w-[260px] border rounded p-2 hover:bg-gray-300 cursor-pointer flex flex-col items-center"
            key={item.id}
          >
            <picture className="flex items-center justify-center h-[60%] w-full">
              <img
                src={item.images[0]}
                alt={item.title}
                className="h-full w-full object-contain"
              />
            </picture>
            <h2 className="mt-2 font-semibold">{item.title}</h2>
            <p className="text-sm">Brand: {item.brand}</p>
            <p className="text-sm">Price: ${item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
