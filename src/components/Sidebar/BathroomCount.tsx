import { useEffect, useState } from "react";
import ButtonGroup from "./ButtonGroup";

interface ButtonData {
  id: string | number;
  label: string;
  className?: string;
  group: string;
  [key: string]: unknown;
}

export default function BathroomCount() {
  const [bathButtons, setBathButtons] = useState<ButtonData[]>([]);

  useEffect(() => {
    fetch("https://amaranoc-tailwind-d63d6-default-rtdb.firebaseio.com/buttons.json")
      .then((res) => res.json())
      .then((data) => {
        if (!data) return;

        let allButtons: ButtonData[] = [];

        if (Array.isArray(data)) {
          allButtons = data;
        } else {
          allButtons = Object.values(data) as ButtonData[];
        }

        const filtered = allButtons.filter((btn) => btn.group === "bathroom");
        setBathButtons(filtered);
      })
      .catch((error) => {
        console.error("Error fetching bathroom buttons:", error);
      });
  }, []);

  const row1 = bathButtons.slice(0, 2);
  const row2 = bathButtons.slice(2, 3);
  const row3 = bathButtons.slice(3);

  return (
    <div>
      <h4 className="ml-[10px]">Սանհանգույցների քանակ</h4>
      <div className="ml-[10px] mb-[20px]">
        <ButtonGroup
          groupClass="flex flex-row gap-[10px]"
          buttons={[...row1, ...row2]}
        />
        <ButtonGroup groupClass="mt-[10px]" buttons={row3} />
      </div>
    </div>
  );
}
