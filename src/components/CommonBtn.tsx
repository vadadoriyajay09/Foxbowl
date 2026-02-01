import React from "react";

interface CommonBtnProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "secondary" | "outline";
  disabled?: boolean;
}

const CommonBtn: React.FC<CommonBtnProps> = ({
  children,
  onClick,
  className = "",
  variant = "primary",
  disabled = false,
}) => {
  const baseClasses = "px-6 py-3 rounded-lg font-semibold transition-colors duration-200";
  
  const variantClasses = {
    primary: "bg-primary text-white hover:bg-primary/90",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
    outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${className} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      }`}
    >
      {children}
    </button>
  );
};

export default CommonBtn;

