import { handleApiRequest } from "@/app/utils/apiHandler";



export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";

    let parsedData: any;
    let url: string;

    if (contentType.includes("multipart/form-data")) {
      // ✅ Multipart form (files + fields)
      parsedData = await req.formData();
      url = "api/admin/homeCuroselManagement/upload";
    } else {
      // ✅ JSON body
      parsedData = await req.json();
      url = "api/admin/homeCuroselManagement/url";
    }

    console.log("✅ Parsed data:", parsedData);

    const result = await handleApiRequest(
      "POST",
      url,
      parsedData,
      contentType
    );

    return Response.json(result);
  } catch (error: any) {
    console.error("❌ Error in POST handler:", error);

    return new Response(
      JSON.stringify({
        success: false,
        message: "Internal Server Error",
        error: error?.message || error,
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
