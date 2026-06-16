Deno.serve(() => {
  return Response.json({
    ok: true,
    service: "ekjaga-ai",
    function: "health"
  });
});
