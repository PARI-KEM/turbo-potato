import { useState } from "react";
import { requestMicrophoneAccess } from "../audio/microphone";
import { startAudioProcessing, stopAudioProcessing } from "../audio/audioProcessor";
import { float32ToInt16 } from "../audio/pcmConverter";
import {
  connectToDeepgram,
  sendAudioToDeepgram,
  closeDeepgram
} from "../transcription/deepgramClient";
import { TranscriptView } from "./TranscriptView";

const DEEPGRAM_API_KEY = "76e1fe637447790df136d7171c770443c9a33fb8";

export function PushToTalkButton() {
  const [transcript, setTranscript] = useState("");

  async function startMic() {
    alert("START MIC CLICKED");
    console.log("Start Mic clicked");

    const stream = await requestMicrophoneAccess();

    await startAudioProcessing(stream, (chunk, sampleRate) => {
      const pcm16 = float32ToInt16(chunk);
      sendAudioToDeepgram(pcm16);
    });

    connectToDeepgram(
      DEEPGRAM_API_KEY,
      48000, // will match AudioContext on Windows
      (text) => {
        setTranscript((prev) => prev + " " + text);
      }
    );
  }

  function stopMic() {
    stopAudioProcessing();
    closeDeepgram();
  }

  return (
    <div>
      <button onClick={startMic}>Start Mic</button>
      <button onClick={stopMic}>Stop Mic</button>

      <TranscriptView transcript={transcript} />
    </div>
  );
}
