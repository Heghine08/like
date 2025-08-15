import { useEffect, useState } from "react";
import ButtonGroup from "./ButtonGroup";

interface ButtonData {
  id: string | number;
  label: string;
  className?: string;
  group: string;
  [key: string]: unknown;
}

export default function PoolFilter() {
  const [poolButtons, setPoolButtons] = useState<ButtonData[]>([]);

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

        const filtered = allButtons.filter((btn) => btn.group === "pool");
        setPoolButtons(filtered);
      })
      .catch((error) => {
        console.error("Error fetching pool buttons:", error);
      });
  }, []);

  const row1 = poolButtons.slice(0, 2);
  const row2 = poolButtons.slice(2, 4);
  const row3 = poolButtons.slice(4);

  return (
    <div>
      <h4 className="ml-[10px]">Լողավազան</h4>
      <div className="ml-[10px] mb-[20px]">
        <ButtonGroup groupClass="flex flex-row gap-[10px]" buttons={row1} />
        <ButtonGroup groupClass="flex flex-row gap-[10px] mt-[10px]" buttons={row2} />
        <ButtonGroup groupClass="mt-[10px]" buttons={row3} />
      </div>
    </div>
  );
}
