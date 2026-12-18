// Redirect before asset handling so documents and static files share one origin.
const redirect = {
  fetch(request) {
    const url = new URL(request.url);
    url.protocol = "https:";
    url.hostname = "rwaq.app";
    url.port = "";
    return Response.redirect(url.href, 308);
  },
};

export default redirect;
