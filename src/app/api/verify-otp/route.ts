// app/api/register/route.js
import type { NextApiRequest, } from "next";
import axios from "axios";
import { NextResponse } from "next/server";
 // example: Prisma ORM

export async function POST(req:NextApiRequest) {
  try {
        console.log("ggggggggggggggggggggggggggg");
    const body = await req.json();
    const {email, otp } = body;
        console.log("ggggggggggggggggggggggggggg");

    if ( !email || !otp) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }
    console.log("ggggggggggggggggggggggggggg");
  const verifyOtp =  await axios.post(`${process.env.NEXT_PUBLIC_API_URL}api/admin/verify-otp`, {
  email: email,
  otp : otp
}, {
  headers: {
    // 'Authorization': 'Bearer your-token-here',
    'Content-Type': 'application/json',
    // 'X-Custom-Header': 'custom-value'
  }
})



    return NextResponse.json(verifyOtp.data, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
