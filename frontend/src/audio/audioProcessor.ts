let audioContext: AudioContext | null = null;
let sourceNode: MediaStreamAudioSourceNode | null = null;
let processorNode: ScriptProcessorNode | null = null;

export async function startAudioProcessing(
  stream: MediaStream,
  onAudioChunk: (chunk: Float32Array, sampleRate: number) => void
) {
  audioContext = new AudioContext();

  console.log("AudioContext state:", audioContext.state);

  if (audioContext.state === "suspended") {
    await audioContext.resume();
    console.log("AudioContext resumed");
  }

  console.log("AudioContext sample rate:", audioContext.sampleRate);

  sourceNode = audioContext.createMediaStreamSource(stream);
  processorNode = audioContext.createScriptProcessor(4096, 1, 1);

  processorNode.onaudioprocess = (event) => {
    const input = event.inputBuffer.getChannelData(0);
    onAudioChunk(new Float32Array(input), audioContext!.sampleRate);
  };

  sourceNode.connect(processorNode);
  processorNode.connect(audioContext.destination);
}

export function stopAudioProcessing() {
  processorNode?.disconnect();
  sourceNode?.disconnect();
  audioContext?.close();

  processorNode = null;
  sourceNode = null;
  audioContext = null;

  console.log("Audio processing stopped");
}
