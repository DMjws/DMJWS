import {site} from "@/data/site";
export default function WhatsAppLink({label="Konsultasi Gratis"}:{label?:string}){const msg=encodeURIComponent("Halo JWS Wedding, saya ingin berkonsultasi mengenai layanan wedding.");return <a className="btn" href={`https://wa.me/${site.whatsapp}?text=${msg}`} target="_blank" rel="noopener noreferrer">{label}</a>}
