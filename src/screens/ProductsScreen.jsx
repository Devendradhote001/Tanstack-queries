import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";

const ProductsScreen = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      console.log("Products apii trigerred....");

      let response = await axios.get("https://fakestoreapi.com/products");
      return response.data;
    },
    staleTime: Infinity,
  });

  console.log(data);

  return <div>Products</div>;
};

export default ProductsScreen;
