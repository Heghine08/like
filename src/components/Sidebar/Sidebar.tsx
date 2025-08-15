import RegionFilter from "./RegionFilter";
import PriceFilter from "./PriceFilter";
import PeopleCountFilter from "./PeopleCountFilter";
import NightStay from "./NightStay";
import NightPeopleCount from "./NightPeopleCount";
import RoomCount from "./RoomCount"
import BathroomCount from "./BathroomCount";
import PoolFilter from "./PoolFilter";
import FeatureFilter from "./FeatureFilter";
import { FC } from "react";

const Sidebar: FC = () => {
  return (
    <div className="w-[285px] h-[1635px] border border-[#ccc] rounded-[15px] ml-[100px] mt-[30px]">
      <RegionFilter />
      <PriceFilter />    
      <PeopleCountFilter />
      <NightStay />
      <NightPeopleCount />
      <RoomCount />
      <BathroomCount />
      <PoolFilter />
      <FeatureFilter />
    </div>
  );
};

export default Sidebar;
