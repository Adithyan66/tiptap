import React from "react";

interface BtnProps {
  onClick: () => void;
  isActive?: boolean;
  isAccent?: boolean;
  disabled?: boolean;
  title: string;
  children: React.ReactNode;
}

export const Btn = ({
  onClick,
  isActive,
  isAccent,
  disabled,
  title,
  children,
}: BtnProps) => (
  <button
    type="button"
    className={`tb-btn${isActive ? " active" : ""}${isAccent ? " accent" : ""}`}
    onMouseDown={(e) => {
      e.preventDefault();
      onClick();
    }}
    disabled={disabled}
    title={title}
  >
    {children}
  </button>
);

export const Sep = () => <div className="tb-sep" />;
