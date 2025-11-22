
export const AudioQuality = {
    Low: '96',
    Medium: '160',
    High: '320',
    Lossless: 'Flac'
}as const
export type AudioQuality = typeof AudioQuality[keyof typeof AudioQuality]

let q: AudioQuality
q = AudioQuality.Low
q = '320'
console.log(q);
