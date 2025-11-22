import type { iTrack } from "./types/Music.types"

interface Props{
    track:iTrack
}
export function Track({track}:Props){
return <div>{track.title}</div>
}