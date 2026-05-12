import { type HTMLAttributes } from "react";

type Variant = "chrome" | "rose";

type Props = HTMLAttributes<HTMLSpanElement> & {
  as?: "span" | "h1" | "h2" | "h3";
  variant?: Variant;
};

export function ChromeText({
  as: Tag = "span",
  variant = "chrome",
  className = "",
  children,
  ...rest
}: Props) {
  const variantClass = variant === "rose" ? "text-rose-gradient" : "text-chrome";
  return (
    <Tag className={`${variantClass} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
