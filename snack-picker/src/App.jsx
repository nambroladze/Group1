import { useState } from "react";
import SnackCard from "./components/SnackCard";
import { SNACKS } from "./data.js";

export default function App() {
  const [selectedSnack, setSelectedSnack] = useState(null);

  return (
    <main>
      <h1>Snack Picker</h1>

      <div className="snacks">
        {SNACKS.map((snack) => (
          <SnackCard
            snack={snack}
            isSelected={selectedSnack && selectedSnack.id === snack.id}
            onSelect={() => setSelectedSnack(snack)}
          />
        ))}
      </div>

      {!selectedSnack ? (
        <p>Pick a snack!</p>
      ) : (
        <p>
          You picked {selectedSnack.emoji} {selectedSnack.name} —{" "}
          {selectedSnack.price} ₾
        </p>
      )}
    </main>
  );
}
