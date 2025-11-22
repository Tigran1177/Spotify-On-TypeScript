import {Howl} from 'howler' 
import type { IPlayerState } from './Player.types'
import type { iTrack } from './Music.types'
export class SpotifyPlayer{
private audio: Howl|null = null
private state: IPlayerState

constructor(){
this.state = {
currentTrack:null,
queve:[],  
History:[],
IsPlaying:false,
volume:'0.7',
currentTime:'0',
reapeatMode:'off',
Isshuffling:false
}

}
play(track?:iTrack):void{
if(track){
this.loadTrack(track)
}
this.audio?.play()
this.state.IsPlaying = true
}

private loadTrack(track:iTrack):void{
    this.audio = new Howl({
        src:[track.AudioUrl],
        html5:true,
        volume:parseFloat(this.state.volume)
    })
    this.state.currentTrack = track
}
seek(time:number):void{
   
    this.audio?.seek(time)
}
}