// src/app/api/check/route.js
export async function GET(req) {
  try {
    const url = new URL(req.url);
    const pan = url.searchParams.get("pan");
    if (!pan) {
      return new Response(JSON.stringify({ error: "PAN is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const response = await fetch(
      `https://0uz601ms56.execute-api.ap-south-1.amazonaws.com/prod/api/query?type=pan&pan=${pan}`
    );

    const data = await response.json();

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export async function POST(req) {
  try {
    const { pan } = await req.json();

    if (!pan) {
      return new Response(JSON.stringify({ error: "PAN is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const response = await fetch(
      `https://0uz601ms56.execute-api.ap-south-1.amazonaws.com/prod/api/query?type=pan&pan=${pan}`
    );

    const data = await response.json();

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
