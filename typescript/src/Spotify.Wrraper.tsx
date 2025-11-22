import { useRef, useState, type ReactNode } from "react";
import { type iArtist, type iTrack  } from "./types/Music.types";

export function SpotifyWrapper({ children }: { children:ReactNode }) {
const [currentTrack, setCurrentTrack] = useState<iTrack | null>(null);
const [queue, setQueue] = useState<iTrack[]>([]);
const [User , setUser] = useState<iArtist>({} as iArtist); 
const [volume, setVolume] = useState<number>(0.7);
const audioRaf = useRef<HTMLAudioElement>(null);
    return <div>
        {children }
    </div>
}