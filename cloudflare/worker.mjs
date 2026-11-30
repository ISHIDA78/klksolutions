export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname !== "/__recette/contact") return new Response(null,{status:404});
    if (request.method !== "POST") return new Response(null,{status:405});
    // Exercise a real form POST without forwarding a preview lead to Formspree.
    return new Response("Essai reçu sur la copie de recette KLK. Aucun courriel envoyé.",{
      headers:{"Content-Type":"text/plain; charset=utf-8","Cache-Control":"no-store","X-Robots-Tag":"noindex"},
    });
  },
};
