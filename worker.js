// Cloudflare sert les fichiers statiques via ASSETS. Les ressources absentes renvoient 404,
// pas une redirection HTML qui masquerait un PDF ou une image manquants.
export default {
  async fetch(request, env) {
    if (!['GET', 'HEAD'].includes(request.method)) {
      return new Response('Méthode non autorisée', { status: 405, headers: { Allow: 'GET, HEAD' } });
    }
    return env.ASSETS.fetch(request);
  },
};
