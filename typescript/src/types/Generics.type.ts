import type { iTrack } from "./Music.types"
import type { IPlayerState } from "./Playlist.types"

export async function fetchFromSpotify<T>(
    endpoint:string,
    params?:Record<string,string>
):Promise<T>{
    const url = new URL(`/api/${endpoint}`)
    if(params){
        Object.entries(params).forEach(([key,value])=>{
            url.searchParams.set(key,value)
        })
    }
    const response = await fetch(url.toString() )
    const data = await response.json() as {data:T}
return data.data
}
const track = await fetchFromSpotify<iTrack>('track/1')
const Playlist = await fetchFromSpotify<IPlayerState[]>('playlist/1.tracks',{
    limit:'10',
    offset:'0'

})

