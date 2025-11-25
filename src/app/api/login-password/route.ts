// app/api/register/route.js
import type { NextApiRequest, NextApiResponse } from "next";
import axios from "axios";
import { NextResponse } from "next/server";
 // example: Prisma ORM

export async function POST(req:NextApiRequest) {
  try {
    const body = await req.json();
    const {email, password } = body;

    if ( !email || !password) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }
  const createOtp =  await axios.post(`${process.env.NEXT_PUBLIC_API_URL}api/admin/login`, {
  email: email,
  password : password
}, {
  headers: {
    // 'Authorization': 'Bearer your-token-here',
    'Content-Type': 'application/json',
    // 'X-Custom-Header': 'custom-value'
  }
})

    return NextResponse.json(createOtp.data, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}


