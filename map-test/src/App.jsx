import User from "./components/User";

export default function App() {
  const userData = [
    {
      name: "Ivera",
      hobby: "Talking",
      favTeam: "Madrid",
    },
    {
      name: "Saba",
      hobby: "football",
      favTeam: "Liverpool",
    },
    {
      name: "Lazare",
      hobby: "Gaming",
      favTeam: "Marid",
    },
    {
      name: "Vasiko",
      hobby: "Working",
      favTeam: "Barca",
    },
  ];

  return (
    <div>
      {userData.map((user) => (
        <User key={user.name} {...user} />
      ))}
    </div>
  );
}
