import { MetadataRoute } from 'next';
export default function robots():MetadataRoute.Robots{return{rules:{userAgent:'*',allow:'/',disallow:['/admin','/customer','/api/']},sitemap:'https://nestghana.example.com/sitemap.xml'}}
