import React from "react";
import QuantityInput from "./QuantityInput";

const PeopleCountFilter: React.FC = () => {
  return (
    <div>
      <h4 className="ml-2">Մարդկանց թույլատրելի քանակ</h4>
      <div className="flex gap-4 ml-2 mb-5">
        <QuantityInput />
      </div>
    </div>
  );
};

export default PeopleCountFilter;
