
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 1825, hash: '7c8c8375e076ce608ef34065ca522d55a2165bc0b9f58073a22bebd7114fb4dc', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 947, hash: '19dc6ff52285c3bbd55cef955d3065404e9f7bb633f617accdb670d35b444417', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 23132, hash: 'e395a0540f4957aec5eceb76a2413bf488b169b0861e520deaa6dee1e405eecf', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-N3GZVBPS.css': {size: 4544, hash: '77VuYXCVQuQ', text: () => import('./assets-chunks/styles-N3GZVBPS_css.mjs').then(m => m.default)}
  },
};
