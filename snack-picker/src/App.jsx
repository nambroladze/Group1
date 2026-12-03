import { useState } from "react";

export default function App() {
  // {გვჭირდება useState რომ შევინახოთ არჩეული სნექი}
  // და ფუნქია რომელიც დაგვეხმარება სნექის არჩევაში.

  return (
    <main>
      <h1>Snack Picker</h1>

      <div className="snacks">
        {/* map() ფუნქციის დახმარებით SNACKS მასივში არსებული ყველა სნექი გამოიტანოს ეკრანზე
        მინიშნება გამოვიყენოთ SNACKS მასივი data.js-დან, ასევე SnackCard კომპონენტი და map() ფუნქცია
        არ დაგავიწყდეთ key პარამეტრი რომელიც snack.id-ს ტოლი იქნება რადგან id უნიკალურია */}
      </div>

      {/*
      თუ არ არის არჩეული სნექი მაშინ დაეწეროს pick a snack, 
      ხოლო თუ არის არჩეული სნექი მაშინ გამოიტანოს სნექის ემოჯი, სახელი და ფასი.
      <p>Pick a snack!</p>
      <p>
        You picked {emoji} {name} —{" "}
        {price} ₾
      </p> */}
    </main>
  );
}
