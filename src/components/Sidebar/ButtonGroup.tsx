interface ButtonData {
  className: string;
  label: string;
}

interface ButtonGroupProps {
  groupClass: string;
  buttons: ButtonData[];
}

export default function ButtonGroup({ groupClass, buttons }: ButtonGroupProps) {
  return (
    <div className={groupClass}>
      {buttons.map((btn, index) => (
        <button key={index} className={btn.className}>
          {btn.label}
        </button>
      ))}
    </div>
  );
}
