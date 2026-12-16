import { describe, expect, it } from 'vitest';
import { AudioEngine, type AudioState, type MediaElementLike, type Track } from '../app/lib/audio-engine';

class FakeMedia implements MediaElementLike {
  src = '';
  currentTime = 0;
  volume = 1;
  duration = 120;
  paused = true;
  private readonly handlers = new Map<string, Set<() => void>>();

  async play(): Promise<void> {
    this.paused = false;
    this.dispatch('play');
  }

  pause(): void {
    this.paused = true;
    this.dispatch('pause');
  }

  addEventListener(type: string, listener: () => void): void {
    const set = this.handlers.get(type) ?? new Set();
    set.add(listener);
    this.handlers.set(type, set);
  }

  removeEventListener(type: string, listener: () => void): void {
    this.handlers.get(type)?.delete(listener);
  }

  dispatch(type: string): void {
    for (const listener of this.handlers.get(type) ?? []) listener();
  }

  listenerCount(): number {
    return [...this.handlers.values()].reduce((sum, set) => sum + set.size, 0);
  }
}

const track: Track = { id: 'demo', title: 'Demo', src: '/audio/demo.mp3' };

describe('AudioEngine', () => {
  it('loads and plays a track', async () => {
    const media = new FakeMedia();
    const engine = new AudioEngine(media);

    await engine.play(track);

    expect(media.src).toBe(track.src);
    expect(engine.state.playing).toBe(true);
    expect(engine.state.track).toEqual(track);
  });

  it('does nothing when play is called with no track loaded', async () => {
    const media = new FakeMedia();
    const engine = new AudioEngine(media);

    await engine.play();

    expect(engine.state.playing).toBe(false);
  });

  it('toggles between playing and paused', async () => {
    const engine = new AudioEngine(new FakeMedia());
    await engine.play(track);

    await engine.toggle();
    expect(engine.state.playing).toBe(false);

    await engine.toggle();
    expect(engine.state.playing).toBe(true);
  });

  it('clamps seek and volume to valid ranges', () => {
    const media = new FakeMedia();
    const engine = new AudioEngine(media);

    engine.seek(500);
    expect(media.currentTime).toBe(120);
    engine.seek(-5);
    expect(media.currentTime).toBe(0);

    engine.setVolume(2);
    expect(media.volume).toBe(1);
    engine.setVolume(-1);
    expect(media.volume).toBe(0);
  });

  it('notifies subscribers and stops after unsubscribe', async () => {
    const engine = new AudioEngine(new FakeMedia());
    const seen: AudioState[] = [];
    const unsubscribe = engine.subscribe((state) => seen.push(state));

    await engine.play(track);
    const countAfterPlay = seen.length;
    unsubscribe();
    engine.pause();

    expect(countAfterPlay).toBeGreaterThan(1);
    expect(seen.length).toBe(countAfterPlay);
  });

  it('removes media listeners on destroy', () => {
    const media = new FakeMedia();
    const engine = new AudioEngine(media);

    engine.destroy();

    expect(media.listenerCount()).toBe(0);
  });
});
