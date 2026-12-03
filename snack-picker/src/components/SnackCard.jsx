export default function SnackCard({ snack, isSelected, onSelect }) {
  return (
    <div>
      {/* div-ს უნდა მივანიჭოთ ორი კლაცი card და selected თუ არჩეულია ხოლო ერთიკლასი მარტო card თუ არ არის არჩერული ეს სნექი.*/}
      <span className="emoji">{snack.emoji}</span>
      <h3>{snack.name}</h3>
      <p>{snack.price} ₾</p>

      {/* 
      უნდა გამოვიტანოთ ღილაკი თუ მარაგში გვაქ სნექი თუარადა უნდა გამოვიტანოთ Sold out ტექსტი.
      ასევე ღილაკს დაჭერაზე უნდა შეგვეძლოს არჩევა სნექის.
      <button onClick={}>Choose</button>
      <p className="sold-out">Sold out</p> */}
    </div>
  );
}
