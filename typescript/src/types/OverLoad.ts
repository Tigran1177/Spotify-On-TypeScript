import type { iArtist, iTrack } from "./Music.types";
import type { IPlayerState } from "./Playlist.types";

function spotifyAPI(endpoint:`track`, id:string):Promise<iTrack>
function spotifyAPI(endpoint:`playlist`, id:string):Promise<IPlayerState>
function spotifyAPI(endpoint:`artist`, id:string):Promise<iArtist>
function spotifyAPI(endpoint:string, id:string):Promise<unknown>{
    return fetch(`https://api.spotify.com/v1/${endpoint}/${id}`)
    .then(res => res.json())
}
const track = await spotifyAPI('track', '123')
const playlist = await spotifyAPI('playlist', '123')
const artist = await spotifyAPI('artist', '123')