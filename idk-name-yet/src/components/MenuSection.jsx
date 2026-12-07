export default function MenuSection({ section }) {
  return (
    <section>
      {/*დაასრულეთ დაწყებული კოდი ისე რომ არჩეულ სექციაზე ჩამოწეროს სწორი კერძები*/}
      <h2>სექციის სახელი</h2>
      <ul>
        {section.dishes.map(() => (
          <li>
            <span className="emoji">ემოჯი</span>
            <div>
              <h3>სახელი</h3>
              <p>აღწერა</p>
            </div>
            <span className="price">ფასი ₾</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
