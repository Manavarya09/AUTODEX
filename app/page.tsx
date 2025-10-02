export default function Page() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        backgroundColor: "#111827",
        color: "#ffffff",
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "2rem",
      }}
    >
      <h1 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1rem" }}>Car Spotting Game</h1>
      <p
        style={{ fontSize: "1.125rem", color: "#9CA3AF", marginBottom: "2rem", textAlign: "center", maxWidth: "600px" }}
      >
        This app has been converted to a React Native mobile application using Expo.
      </p>
      <div
        style={{
          backgroundColor: "#1F2937",
          padding: "1.5rem",
          borderRadius: "0.75rem",
          maxWidth: "600px",
        }}
      >
        <h2 style={{ fontSize: "1.25rem", fontWeight: "600", marginBottom: "1rem" }}>To run the mobile app:</h2>
        <ol style={{ paddingLeft: "1.5rem", lineHeight: "1.75" }}>
          <li>
            Install dependencies:{" "}
            <code style={{ backgroundColor: "#374151", padding: "0.25rem 0.5rem", borderRadius: "0.25rem" }}>
              npm install
            </code>
          </li>
          <li>
            Start Expo:{" "}
            <code style={{ backgroundColor: "#374151", padding: "0.25rem 0.5rem", borderRadius: "0.25rem" }}>
              npx expo start
            </code>
          </li>
          <li>Scan the QR code with the Expo Go app on your mobile device</li>
        </ol>
      </div>
      <div style={{ marginTop: "2rem", color: "#6B7280", fontSize: "0.875rem" }}>
        <p>Features include:</p>
        <ul style={{ marginTop: "0.5rem", paddingLeft: "1.5rem" }}>
          <li>Camera-based car spotting with AR overlay</li>
          <li>Car collection and garage management</li>
          <li>Interactive map with hotspots</li>
          <li>Car battles and evolution system</li>
          <li>Events and achievements</li>
        </ul>
      </div>
    </div>
  )
}
