import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/Shop-context";
import Title from "./Title";
import Product_Item from "./Product_Item";

const LatestCollection = () => {
  const { products } = useContext(ShopContext);
  const [LatestProduct, SetLatestProducts] = useState([]);

  useEffect(() => {
    SetLatestProducts(products.slice(0, 10));
  }, []);

  return (
    <div className="my-10 ">
      <div className="text-center py-8 text-3xl ">
        <Title text1={"LATEST"} text2={"COLLECTION"} />
        <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
          {" "}
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam,
          consequuntur odit adipisci soluta quod possimus facere perferendis
          blanditiis ex corporis maxime quo voluptatem dolor pariatur minima
          praesentium dicta in ipsa!
        </p>
      </div>

      {/* rendering products */}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
        {LatestProduct.map((item, index) => (
          <Product_Item
            key={index}
            id={item._id}
            image={item.image}
            name={item.name}
            price={item.price}
          />
        ))}
      </div>
    </div>
  );
};

export default LatestCollection;
