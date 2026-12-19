import type {Metadata} from "next";
import "./globals.css";
import Navigation from "../components/Navigation";
export const metadata:Metadata={title:"NEXUS Game Studio",description:"Independent game studio and playable game library."};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body><Navigation/><main>{children}</main><footer>NEXUS GAME STUDIO · Independent game development</footer></body></html>}
