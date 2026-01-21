import { semantic } from "../../tokens";

export function Button({ label, variant = "primary" }) {
  const styles = {
    primary: {
      backgroundColor: semantic.color.background.primary,
      color: semantic.color.text.onPrimary,
      padding: `${semantic.space.button.paddingY} ${semantic.space.button.paddingX}`,
      borderRadius: semantic.space.button.radius,
      border: "none",
      cursor: "pointer",

      fontFamily: semantic.typography.button.family,
      fontSize: semantic.typography.button.size,
      fontWeight: semantic.typography.button.weight,
      lineHeight: semantic.typography.button.lineHeight,
    },
  };

  return <button style={styles[variant]}>{label}</button>;
}
