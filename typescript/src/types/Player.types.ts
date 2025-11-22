import type { iTrack } from "./Music.types";

export interface IPlayerState {
currentTrack:iTrack |null
queve: iTrack[]
History:iTrack[]
volume:string
currentTime:string
reapeatMode:`off`|`one`|`all`
Isshuffling:boolean
IsPlaying:boolean
}