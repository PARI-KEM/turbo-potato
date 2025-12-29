type Props = {
  transcript: string;
};

export function TranscriptView({ transcript }: Props) {
  return (
    <div style={{ marginTop: 16 }}>
      <h3>Transcript</h3>
      <div
        style={{
          minHeight: 80,
          padding: 12,
          border: "1px solid #ccc",
          borderRadius: 6
        }}
      >
        {transcript || "Start speaking..."}
      </div>
    </div>
  );
}
