// Logótipo do Vozzi. size: "small" (barra de topo) ou "large" (ecrã de login).
export default function Logo({ size = "small" }) {
  return (
    <span className={`logo logo-${size}`}>
      <img src="/vozzi_icon.png" alt="" />
      <span>Vozzi</span>
    </span>
  );
}
