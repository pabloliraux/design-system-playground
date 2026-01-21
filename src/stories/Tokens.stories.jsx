import { tokens } from "../tokens";

export default {
  title: "Design Tokens/Colors",
};

export function NeutralColors() {
  return (
    <div style={{ display: "flex", gap: 16 }}>
      <div>
        <div
          style={{
            width: 80,
            height: 80,
            backgroundColor: tokens.color.neutral.black,
            borderRadius: 8,
          }}
        />
        <p>Neutral Black</p>
        <code>{tokens.color.neutral.black}</code>
      </div>

      <div>
        <div
          style={{
            width: 80,
            height: 80,
            backgroundColor: tokens.color.neutral.white,
            borderRadius: 8,
            border: "1px solid #ddd",
          }}
        />
        <p>Neutral White</p>
        <code>{tokens.color.neutral.white}</code>
      </div>
    </div>
  );
}
