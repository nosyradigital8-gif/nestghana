import { NextResponse } from 'next/server';
const requests:Array<Record<string,string>>=[];
export async function POST(request:Request){const body=await request.json().catch(()=>null);if(!body?.listing||!body?.date||!body?.time||!body?.name||!body?.phone)return NextResponse.json({error:'Please complete the viewing date, time, name and phone.'},{status:400});const item={reference:`NG-${Date.now()}`,listing:body.listing,town:body.town,date:body.date,time:body.time,name:body.name,phone:body.phone,status:'Pending confirmation'};requests.unshift(item);return NextResponse.json({ok:true,reference:item.reference,item})}
export async function GET(){return NextResponse.json({requests})}
