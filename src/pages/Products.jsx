import { useState } from "react";
import products from "../data/products";
import SearchBar from "../components/common/SearchBar";
import ProductsTable from "../components/tables/ProductsTable";

export default function Products() {

  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold">
        Products
      </h1>

      <SearchBar
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ProductsTable products={filteredProducts} />

    </div>
  );
}   