export default function Blogsettings({ onBewerk, onVerwijder }) {
  return (
    <div className="setting-popup">
      <button type="button" onClick={onBewerk}>Bewerk</button>
      <button type="button" className="deleteButton" onClick={onVerwijder}>Delete</button>
    </div>
  );
}