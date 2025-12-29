let socket: WebSocket | null = null;

export function connectToDeepgram(
  apiKey: string,
  sampleRate: number,
  onTranscript: (text: string) => void
) {
  console.log("Connecting to Deepgram...");

  const url =
    "wss://api.deepgram.com/v1/listen" +
    `?encoding=linear16` +
    `&sample_rate=${sampleRate}` +
    `&channels=1` +
    `&interim_results=true`;

  socket = new WebSocket(url, ["token", apiKey]);

  socket.onopen = () => {
    console.log("✅ Deepgram socket connected");
  };

  socket.onmessage = (msg) => {
    const data = JSON.parse(msg.data);
    const transcript = data.channel?.alternatives?.[0]?.transcript;

    if (transcript) {
      onTranscript(transcript);
    }
  };

  socket.onerror = (e) => {
    console.error("❌ Deepgram error", e);
  };

  socket.onclose = () => {
    console.log("🔌 Deepgram socket closed");
  };
}

export function sendAudioToDeepgram(buffer: Int16Array) {
  if (socket && socket.readyState === WebSocket.OPEN) {
    socket.send(buffer);
  }
}

export function closeDeepgram() {
  socket?.close();
  socket = null;
}
