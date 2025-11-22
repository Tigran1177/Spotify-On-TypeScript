import type { iTrack } from "./Music.types";

type Tplayfunction = (track:string) => void
type TVolumeFunction = (level:number) => void

const play: Tplayfunction = track =>{
console.log(`Playing Track: ${track}`);

}
const setVolume: TVolumeFunction = function(level){
if(level < 0 || level > 100){
    throw new Error(`Volume must be between 0 and 100`)
}
console.log(`Setting volume to: ${level}`);

} 

function AddToQueue (Track:iTrack, position:number =1, IsPlayedNext:boolean = false,){
    console.log(
        `Adding ${Track.title} to the queue at position ${position} `
    );
    
}

