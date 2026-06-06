import React, { use } from "react";
import PriceCard from "../priceCard/PriceCard";

const PriceOption = ({ pricePromise }) => {
  const priceData = use(pricePromise);
  //   console.log(priceData);
  return (
    <div>
      <h2 className="text-5xl">Our Member</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {priceData.map((pric) => (
          <PriceCard key={pric.id} pric={pric}></PriceCard>
        ))}
      </div>
    </div>
  );
};

export default PriceOption;
