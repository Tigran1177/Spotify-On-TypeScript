import type { iBase, iTrack, TId } from "./Music.types";
import type { IPlayerState } from "./Playlist.types";

function UdtaeTrack(trackId:TId,data:Partial<Omit<iTrack, keyof iBase>>):void{
console.log(`Updating Tracking`,trackId,data );

}

interface IUser{
    name?:string
    age?:number
    city?:string

}
export type TUserProfile = Required<IUser>
export type TMainYSerProfile = Pick<TUserProfile, 'name' | 'age'>
type TUserDictionary = Record<string,string>
export const userDict:TUserDictionary = {
    man:`мужчина`,
    woman:`женщина`,
    other:`другой`
}
export type LockPlaylist = Readonly<IPlayerState>
type TUbdateTrackParams = Parameters<typeof UdtaeTrack>