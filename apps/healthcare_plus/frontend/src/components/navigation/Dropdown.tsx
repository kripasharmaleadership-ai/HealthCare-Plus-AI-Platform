import { useEffect, useRef, useState, type ReactNode } from "react";

type DropdownProps = {
  trigger: (props: { onClick: () => void; "aria-expanded": boolean }) => ReactNode;
  children: ReactNode;
  align?: "left" | "right";
};

export function Dropdown({ trigger, children, align = "right" }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="dropdown" ref={ref}>
      {trigger({ onClick: () => setOpen((v) => !v), "aria-expanded": open })}
      {open ? <div className={`dropdown-menu dropdown-menu-${align}`}>{children}</div> : null}
    </div>
  );
}
