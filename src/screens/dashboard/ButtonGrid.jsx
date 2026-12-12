import ButtonCard from "./ButtonCard.jsx";

// Grelha com todos os botões. Um botão fica "selecionado" se já estiver na mensagem.
export default function ButtonGrid({ buttons, chips, onToggle, onEdit }) {
  const selected = new Set(chips.map((chip) => chip.buttonId));
  return (
    <div className="button-grid">
      {buttons.map((button) => (
        <ButtonCard
          // A key junta o tipo ao id: um pré-definido e um do utilizador podem ter o mesmo id.
          key={`${button.isDefault ? "d" : "u"}-${button.id}`}
          button={button}
          selected={selected.has(button.id)}
          onToggle={() => onToggle(button)}
          onEdit={() => onEdit(button)}
        />
      ))}
    </div>
  );
}
