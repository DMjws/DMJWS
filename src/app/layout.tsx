import type {Metadata} from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {site} from "@/data/site";
const url=site.url;
export const metadata:Metadata={
 metadataBase:new URL(url),title:{default:"Wedding Organizer Jakarta & Bekasi | JWS Wedding",template:"%s | JWS Wedding"},
 description:"JWS Wedding membantu perencanaan pernikahan, pemilihan vendor, dan koordinasi hari-H di Jakarta, Bekasi, dan area layanan yang telah dikonfirmasi.",
 openGraph:{type:"website",siteName:"JWS Wedding",locale:"id_ID",url, title:"Wedding Organizer Jakarta & Bekasi | JWS Wedding",description:site.description,images:["/images/og-jws.jpg"]},
 robots:{index:true,follow:true}, alternates:{canonical:"/"}
};
export default function RootLayout({children}:{children:React.ReactNode}){const org={"@context":"https://schema.org","@type":"Organization","name":"JWS Wedding","url":url,"logo":`${url}/images/logo.png`,"description":site.description};return <html lang="id"><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(org)}}/><Header/>{children}<Footer/></body></html>}
