export async function POST(request) {
    const apiUrl = process.env.API_URL;
    const apiKey = process.env.API_KEY;
    const token = request.headers.get("authorization");
  
    if (!apiUrl || !apiKey) {
      return Response.json({ message: "API configuration is missing." }, { status: 500 });
    }
  
    if (!token) {
      return Response.json({ message: "Authentication required. Please log in." }, { status: 401 });
    }
  
    const body = await request.json();
  
    const response = await fetch(`${apiUrl}/events`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: token, "x-api-key": apiKey },
      body: JSON.stringify(body),
      cache: "no-store",
    });
  
    const result = await response.json();
    return Response.json(result, { status: response.status });
  }