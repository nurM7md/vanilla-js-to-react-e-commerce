import Card from "../Components/Card";
import * as React from "react";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import { products } from "../Data/Products";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";

const Home = () => {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [searchBy, setSearchBy] = React.useState("category");

  const filteredProducts = products.filter(
    (product) =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const [page, setPage] = React.useState(1);
  const productsPerPage = 18;

  const startIndex = (page - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, endIndex);

  const handleChange = (event, value) => {
    setPage(value);
  };

  return (
    <div className="flex flex-col items-center px-4 sm:px-6 lg:px-8">
      {/* search & dropdown */}
      <div className="flex flex-row w-full max-w-6xl gap-4 mb-20">
        {/* Dropdown */}
        <select
          value={searchBy}
          onChange={(e) => setSearchBy(e.target.value)}
          className="flex-1 px-4 py-3 border-2 rounded-lg outline-none border-sky-600"
        >
          <option value="title">Search By Title</option>
          <option value="category">Search By Category</option>
        </select>

        <input
          placeholder={`Search By ${searchBy}...`}
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 px-4 py-3 border-2 rounded-lg outline-none border-sky-600"
        />
      </div>

     
      {/* cards */}
      {currentProducts.length > 0 ? (
        <div className="grid w-full max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {currentProducts.map((prod) => (
            <Card key={prod.id} product={prod} />
          ))}
        </div>
      ) : (
        <div className="flex items-center justify-center w-full h-96">
          <h1 className="text-3xl font-bold text-center text-red-600">
            There are no products with "{searchTerm}" name!!
          </h1>
        </div>
      )}

      {/* pagination */}
      <Stack spacing={2} className="mt-8">
        <Pagination
          count={Math.ceil(filteredProducts.length / productsPerPage)}
          page={page}
          onChange={handleChange}
          variant="outlined"
          shape="rounded"
          color="primary"
        />
      </Stack>
    </div>
  );
};

export default Home;
