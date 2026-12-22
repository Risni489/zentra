export default function Placeholder({ title, description }) {
  return (
    <div className="placeholder-page">
      <div className="page-heading">
        <div>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </div>

      <div className="welcome-card">
        <h2>{title}</h2>
        <p>
          This section is being prepared for your Zentra workspace.
        </p>
      </div>
    </div>
  );
}
