import type {MetadataRoute} from "next";
import {site} from "@/data/site";
import {articles} from "@/data/articles";
export default function sitemap():MetadataRoute.Sitemap{return [{url:site.url,lastModified:new Date(),changeFrequency:"monthly",priority:1},{url:`${site.url}/articles/`,lastModified:new Date(),changeFrequency:"weekly",priority:.8},...articles.map(a=>({url:`${site.url}/articles/${a.slug}/`,lastModified:new Date(a.date),changeFrequency:"monthly" as const,priority:.7}))];}
