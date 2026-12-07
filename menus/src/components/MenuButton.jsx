export default function MenuButton({ children, isSelected, onSelect }) {
  return (
    //className prop-ის დახმარებით არჩეული ღილაკის სტილი უნდა იყოს განსხვავებული ანუ დავადოთ "active" კლასი. (className არის იგივე class attribute ოღონდ რეაქტის)
    <button onClick={onSelect}>{children}</button>
  );
}
