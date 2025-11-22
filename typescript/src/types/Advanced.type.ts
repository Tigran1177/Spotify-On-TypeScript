import type { iBase, iTrack } from "./Music.types"

type EctracktArrayType<T> = T extends Array<infer U>[] ? U : never
type TrackType = EctracktArrayType<iTrack[]>

// type OPtional<T> = {
//     [K in keyof T]?:T[K]
// }
// type Nullable<T> = {
//     [K in keyof T]:T[K] | null
// }
// type TrcakDraft = Optional<ITrack>
// type TrackUdate = Nullable<ITrack>
type Geterss<T> = {
    [k in keyof T as `get${Capitalize<string & k>}`]: ()=> T[k]
}  
type TrackGetters = Geterss<Omit<iTrack,keyof iBase>>