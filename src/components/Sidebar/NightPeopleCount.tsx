import QuantityInput from "./QuantityInput";

interface NightPeopleCountProps {}

export default function NightPeopleCount({}: NightPeopleCountProps) {
  return (
    <div>
      <h4 className="ml-[10px]">
        Մարդկանց թույլատրելի <br /> քանակը գիշերակացով
      </h4>
      <div className="flex gap-[15px] ml-[10px] mb-[20px]">
        <QuantityInput placeholder="0" />
      </div>
    </div>
  );
}
