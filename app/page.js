export default function Home() {
  return (
    <main
      style={{
        margin: 0,
        padding: 0,
        width: "100%",
        height: "100dvh",
        overflow: "hidden",
        background: "#1a0d00",
      }}
    >
      <iframe
        src="/homepage.html"
        title="SDS LIVE - Sidhnath De Sewadar"
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          border: 0,
        }}
      />
    </main>
  );
}
