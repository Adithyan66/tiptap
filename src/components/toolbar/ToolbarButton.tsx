import React from "react";

interface BtnProps {
    onClick: () => void;
    isActive?: boolean;
    isAccent?: boolean;
    disabled?: boolean;
    title: string;
    label?: string;
    children: React.ReactNode;
}

export const Btn = ({
    onClick,
    isActive,
    isAccent,
    disabled,
    title,
    label,
    children,
}: BtnProps) => (
    <button
        type="button"
        className={`tb-btn${isActive ? " active" : ""}${isAccent ? " accent" : ""}${label ? " tb-btn--labeled" : ""}`}
        onMouseDown={(e) => {
            e.preventDefault();
            onClick();
        }}
        disabled={disabled}
        title={title}
    >
        {children}
        {label && <span className="tb-btn-label">{label}</span>}
    </button>
);

export const Sep = () => <div className="tb-sep" />;
