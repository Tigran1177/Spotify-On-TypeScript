import type { iTrack } from "./Music.types"

export const audioElement = document.getElementById('audio') as HTMLAudioElement |null
export const progresBar = document.querySelector('progress') as HTMLDivElement |null

interface ISpotifyResponse{
    tracks:iTrack[]
}
export async function fetchTracks():Promise<iTrack[]> {
    const response = await fetch('/api/tracks')
    const data = await response.json() as ISpotifyResponse
    return data.tracks

}