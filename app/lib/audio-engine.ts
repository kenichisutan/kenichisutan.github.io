// Kept framework-free so it can move to a Web Component or plain page later.

export interface Track {
  readonly id: string;
  readonly title: string;
  readonly src: string;
  readonly artist?: string;
}

export interface AudioState {
  readonly track: Track | null;
  readonly playing: boolean;
  readonly currentTime: number;
  readonly duration: number;
  readonly volume: number;
}

/** The subset of HTMLMediaElement the engine needs, so tests can pass a fake. */
export interface MediaElementLike {
  src: string;
  currentTime: number;
  volume: number;
  readonly duration: number;
  readonly paused: boolean;
  play(): Promise<void>;
  pause(): void;
  addEventListener(type: string, listener: () => void): void;
  removeEventListener(type: string, listener: () => void): void;
}

export type AudioStateListener = (state: AudioState) => void;

const MEDIA_EVENTS = ['play', 'pause', 'ended', 'timeupdate', 'durationchange', 'volumechange'] as const;

export class AudioEngine {
  private readonly media: MediaElementLike;
  private readonly listeners = new Set<AudioStateListener>();
  private readonly onMediaEvent = (): void => this.emit();
  private track: Track | null = null;

  constructor(media: MediaElementLike) {
    this.media = media;
    for (const type of MEDIA_EVENTS) media.addEventListener(type, this.onMediaEvent);
  }

  get state(): AudioState {
    return {
      track: this.track,
      playing: !this.media.paused,
      currentTime: this.media.currentTime,
      duration: Number.isFinite(this.media.duration) ? this.media.duration : 0,
      volume: this.media.volume,
    };
  }

  subscribe(listener: AudioStateListener): () => void {
    this.listeners.add(listener);
    listener(this.state);
    return () => this.listeners.delete(listener);
  }

  async play(track?: Track): Promise<void> {
    if (track && track.id !== this.track?.id) {
      this.track = track;
      this.media.src = track.src;
      this.emit();
    }
    if (!this.track) return;
    await this.media.play();
  }

  pause(): void {
    this.media.pause();
  }

  async toggle(): Promise<void> {
    if (this.media.paused) return this.play();
    this.pause();
  }

  seek(seconds: number): void {
    const max = this.state.duration;
    this.media.currentTime = Math.min(Math.max(seconds, 0), max);
  }

  setVolume(volume: number): void {
    this.media.volume = Math.min(Math.max(volume, 0), 1);
  }

  destroy(): void {
    this.media.pause();
    for (const type of MEDIA_EVENTS) this.media.removeEventListener(type, this.onMediaEvent);
    this.listeners.clear();
  }

  private emit(): void {
    const snapshot = this.state;
    for (const listener of this.listeners) listener(snapshot);
  }
}
