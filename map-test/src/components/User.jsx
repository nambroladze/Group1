export default function User({ name, hobby, favTeam }) {
  return (
    <div style={{ background: "blue", color: "white" }}>
      <h3>{name}</h3>
      <h4>{hobby}</h4>
      <p>{favTeam}</p>
    </div>
  );
}
