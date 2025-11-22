import type { iBase, Id, Imageurl, iTrack } from "./Music.types";

export interface IPlayerState extends iBase{
    name:string
    descriptons?:string
    tracks:iTrack[]
    coverImage:Imageurl
    owner:{
        id:Id
        displayeName:string
        isPremium:boolean
    }
    isPublish:boolean
    isFolower:number 
}