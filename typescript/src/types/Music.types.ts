export type TId = string
export type Imageurl = string

export type TStatus = `idle` | `loading` | `success` | `error`

export interface iBase {
    id:TId
    createAt:string
    updateAt:string
}

export interface iArtist extends iBase{
  
    name:string
    image:Imageurl
    isverifiled:boolean
}
export interface iTrack extends iBase{

    artist:iArtist
    title:string
    duration:number
    isPublished:boolean
    AudioUrl:string
}
