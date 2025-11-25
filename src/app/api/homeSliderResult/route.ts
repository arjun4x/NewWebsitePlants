import { handleApiRequest } from "@/app/utils/apiHandler";
import type { NextApiRequest } from "next"; 
import  { NextResponse } from "next/server";
import { api } from "@/app/apiutils/apiInstance"


export async function GET(req: NextApiRequest) {

  try{
    console.log("dsfffffffffffffffffffffffff");
   
    const res = await api('api/results/homeCuroselAllResult');
    console.log(res);

    //     const lowerMethod = method.toLowerCase();
    // const config: any = { method: lowerMethod, url, headers: {} };
    // return Response.json(res);
    return NextResponse.json({data:res?.data},{status:200})

  }catch(err){
NextResponse.json({error:err},{status:500})
    // console.log(err);

  }


}