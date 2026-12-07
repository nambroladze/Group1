export default function SnackCard({ snack, isSelected, onSelect }) {
  return (
    <div className={isSelected ? "card selected" : "card"}>
      <span className="emoji">{snack.emoji}</span>
      <h3>{snack.name}</h3>
      <p>{snack.price} ₾</p>

      {snack.inStock ? (
        <button onClick={onSelect}>Choose</button>
      ) : (
        <p className="sold-out">Sold out</p>
      )}
    </div>
  );
}
