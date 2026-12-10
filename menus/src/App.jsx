import { useState } from "react";
import { MENU } from "./data";
import MenuButton from "./components/MenuButton";
import MenuSection from "./components/MenuSection";

export default function App() {
  const [selectedMenuId, setSelectedMenuId] = useState(null);
  const selectedMenu = MENU.find((m) => m.id === selectedMenuId);

  return (
    <main>
      <h1>Cafe Menu</h1>
      <div className="tabs">
        {MENU.map((m) => (
          <MenuButton key={m.id} onHandleSelect={() => setSelectedMenuId(m.id)}>
            {m.label}
          </MenuButton>
        ))}
      </div>

      {selectedMenu ? (
        <MenuSection section={selectedMenu} />
      ) : (
        <p className="hint">Choose a menu.</p>
      )}
    </main>
  );
}
