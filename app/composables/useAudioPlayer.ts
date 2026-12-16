import { AudioEngine, type AudioState, type Track } from '~/lib/audio-engine';

const EMPTY_STATE: AudioState = { track: null, playing: false, currentTime: 0, duration: 0, volume: 1 };

let engine: AudioEngine | null = null;

function getEngine(): AudioEngine | null {
  if (import.meta.server) return null;
  engine ??= new AudioEngine(new Audio());
  return engine;
}

export function useAudioPlayer() {
  const state = useState<AudioState>('audio-player', () => EMPTY_STATE);
  let unsubscribe: (() => void) | undefined;

  onMounted(() => {
    unsubscribe = getEngine()?.subscribe((next) => {
      state.value = next;
    });
  });
  onBeforeUnmount(() => unsubscribe?.());

  return {
    state: readonly(state),
    play: (track?: Track) => getEngine()?.play(track),
    pause: () => getEngine()?.pause(),
    toggle: () => getEngine()?.toggle(),
    seek: (seconds: number) => getEngine()?.seek(seconds),
    setVolume: (volume: number) => getEngine()?.setVolume(volume),
  };
}
