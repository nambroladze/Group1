function Pet({ pet, isSelected, onSelect }) {
  return (
    <li
      className={/* TODO: Add "selected" class when isSelected is true */}
      onClick={/* TODO: Call onSelect when the user clicks the pet */}
    >
      {/* TODO: Display the pet's emoji and name */}
    </li>
  );
}

export default Pet;