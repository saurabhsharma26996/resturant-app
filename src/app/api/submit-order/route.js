// app/api/submit-order/route.js

export async function POST(req) {
  const body = await req.json();
  console.log("✅ Received order:", body);

  // Simulate success response (you can add DB saving here later)
  return new Response(JSON.stringify({ message: 'Order received' }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}
