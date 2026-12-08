export const config = { matcher: '/' };

const SITE_FILENAME = 'Rewelyn Arellano — Growth Portfolio - Main.html';

const FIX_SCRIPT = `
<script>
(function () {
  function resolvedSrcFor(tile) {
    var img = tile.querySelector('.work-tile-thumb img');
    if (!img) return null;
    return img.currentSrc || img.src || null;
  }
  document.addEventListener('click', function (e) {
    var tile = e.target.closest ? e.target.closest('.work-tile') : null;
    if (!tile) return;
    if (tile.getAttribute('data-type') !== 'image') return;
    var resolved = resolvedSrcFor(tile);
    if (!resolved) return;
    setTimeout(function () {
      var lbImg = document.getElementById('lightbox-img');
      if (lbImg && lbImg.src !== resolved) lbImg.src = resolved;
    }, 0);
  }, true);
})();
</script>
`;

export default async function middleware(request) {
  const assetUrl = new URL('/' + encodeURIComponent(SITE_FILENAME), request.url);
  const res = await fetch(assetUrl);
  if (!res.ok) return res;
  let html = await res.text();
  if (html.includes('</body>')) {
    html = html.replace('</body>', FIX_SCRIPT + '</body>');
  } else {
    html += FIX_SCRIPT;
  }
  return new Response(html, {
    status: 200,
    headers: { 'content-type': 'text/html; charset=utf-8' },
  });
}
