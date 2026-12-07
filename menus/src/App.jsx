import { useState } from "react";
import { MENU } from "./data";
import MenuButton from "./components/MenuButton";
import MenuSection from "./components/MenuSection";

export default function App() {
  // აუცილებლად დაგჭირდებათ state-ი, რადგან UI უნდა განახლდეს როდესაც მენიუს ავირჩევთ

  return (
    <main>
      <h1>Cafe Menu</h1>
      <div className="tabs">
        {/* {map() დახმარებით გამოვიტანოთ იმდენი ღილაკი (MenuButton) რამდენი სექციაც არის MENU-ში} */}
      </div>
      {/* {conditional rendering-ის დახმარებით დავწეროთ ან "Choose a menu." ან გამოვიტანოთ არჩეული სექცია (MenuSection)} */}
      {/* <p className="hint">Choose a menu.</p> */}
      {/* <MenuSection section={} /> */}
    </main>
  );
}
