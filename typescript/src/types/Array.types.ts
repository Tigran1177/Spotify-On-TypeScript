import type { iTrack } from "./Music.types";

const resentlyPlayed: iTrack[] = []
const TopTrack:ReadonlyArray<iTrack[]> = []
type TVisualizerseBar = [frequency:number, amplitude:number]
const bars = [
    [60,0.8],
    [120,0.6],
    [180,0.9],
    [240,0.4],
    [300,0.7],
    [360,0.5],

]
type TtimeFormat = [minutes:number,seconds:number ]
const time: TtimeFormat = [0,0]
function formatDuration(duratiuon:number): TtimeFormat {
    
    return [Math.floor(duratiuon / 60), duratiuon % 60]
}
