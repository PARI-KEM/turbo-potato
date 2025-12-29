export async function requestMicrophoneAccess(): Promise<MediaStream> {
  return await navigator.mediaDevices.getUserMedia({
    audio: true
  });
}
