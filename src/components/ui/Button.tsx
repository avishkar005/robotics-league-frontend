import { ButtonHTMLAttributes, ReactNode } from "react";
import { motion } from "framer-motion";

type NativeButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart" | "onAnimationEnd" | "onAnimationIteration"
>;

interface ButtonProps extends NativeButtonProps {
  variant?: "primary" | "secondary" | "ghost";
  children: ReactNode;
  fullWidth?: boolean;
}

const variants: Record<string, string> = {
  primary:
    "bg-accent-red hover:bg-red-500 text-white shadow-glow hover:shadow-[0_0_35px_rgba(255,75,75,.55)]",
  secondary:
    "bg-transparent border border-white/20 hover:border-accent-red hover:text-accent-red text-white",
  ghost: "bg-white/5 hover:bg-white/10 text-white border border-soft",
};

const Button = ({
  variant = "primary",
  children,
  fullWidth = false,
  className = "",
  ...props
}: ButtonProps) => {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      whileHover={{ y: -2 }}
      className={`inline-flex items-center justify-center gap-2 font-heading font-semibold uppercase tracking-wide text-xs sm:text-sm px-5 sm:px-6 py-3 rounded-lg transition-colors duration-300 ${
        variants[variant]
      } ${fullWidth ? "w-full" : ""} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
