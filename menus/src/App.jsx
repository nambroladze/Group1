import { useState } from "react";
import { MENU } from "./data";
import MenuButton from "./components/MenuButton";
import MenuSection from "./components/MenuSection";

export default function App() {
  // აუცილებლად დაგჭირდებათ state-ი, რადგან UI უნდა განახლდეს როდესაც მენიუს ავირჩევთ

  const [selectedMenuId, setSelectedMenuId] = useState(null);

  console.log(selectedMenuId);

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
      {/* {conditional rendering-ის დახმარებით დავწეროთ ან "Choose a menu." ან გამოვიტანოთ არჩეული სექცია (MenuSection)} */}
      {/* <p className="hint">Choose a menu.</p> */}
      {/* <MenuSection section={} /> */}
    </main>
  );
}
