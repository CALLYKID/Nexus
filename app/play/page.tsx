import {Suspense} from "react";
import Player from "../../components/Player";
export default function Play(){return <Suspense fallback={<p>Loading player…</p>}><Player/></Suspense>}
