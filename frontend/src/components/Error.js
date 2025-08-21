// src/components/Error.js
export default function Error({ message = "Something went wrong." }) {
  return (
    <p style={{ color: "crimson", padding: 16 }}>
      ❌ {message}
    </p>
  );
}
