import { useEffect, useState } from "react";
import ButtonGroup from "./ButtonGroup";

interface ButtonData {
  id: string | number;
  label: string;
  group: string;
  [key: string]: unknown;
}

export default function NightStay() {
  const [nightButtons, setNightButtons] = useState<ButtonData[]>([]);

  useEffect(() => {
    fetch("https://amaranoc-tailwind-d63d6-default-rtdb.firebaseio.com/buttons.json")
      .then((res) => res.json())
      .then((data) => {
        if (!data) return;

        let buttonsArray: ButtonData[] = [];

        if (Array.isArray(data)) {
          buttonsArray = data;
        } else {
          buttonsArray = Object.values(data) as ButtonData[];
        }

        const filtered = buttonsArray.filter((btn) => btn.group === "nightStay");
        setNightButtons(filtered);
      })
      .catch((error) => {
        console.error("Fetch error:", error);
      });
  }, []);

  return (
    <div>
      <h4 className="ml-[10px]">Գիշերակացի առկայություն</h4>
      <div className="flex ml-[10px] gap-[10px] mb-[20px]">
        <ButtonGroup
          groupClass="flex flex-col gap-[15px]"
          buttons={nightButtons.slice(0, 2)}
        />
        <ButtonGroup
          groupClass="ayo-wrapper"
          buttons={nightButtons.slice(2)}
        />
      </div>
    </div>
  );
}
