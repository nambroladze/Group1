export default function MenuSection({ section }) {
  return (
    <section>
      {/*დაასრულეთ დაწყებული კოდი ისე რომ არჩეულ სექციაზე ჩამოწეროს სწორი კერძები*/}
      <h2>{section.label}</h2>
      <ul>
        {section.dishes.map((dish) => (
          <li key={dish.id}>
            <span className="emoji">{dish.emoji}</span>
            <div>
              <h3>{dish.name}</h3>
              <p>{dish.description}</p>
            </div>
            <span className="price">{dish.price} ₾</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
