// A session cookie, shared by every tab until the browser quits.
// Mintlify stores a dismissed banner until its wording changes, and a
// blocking head script reads that record before the banner paints. This
// file also runs as a service worker so a later visit can clear that
// record before the head script, and the banner is present on first paint.
var bannerVisitCookie = 'speckle-docs-banner'
var bannerDismissedSuffix = 'bannerDismissed'

if (typeof ServiceWorkerGlobalScope !== 'undefined' && self instanceof ServiceWorkerGlobalScope) {
  var bannerVisitClear =
    '<head><script>(function(){var dismissed=("; "+document.cookie+";").indexOf("; ' +
    bannerVisitCookie +
    '=1;")!==-1;if(!dismissed){try{var i=localStorage.length;while(i--){var k=localStorage.key(i);if(k&&k.slice(-' +
    bannerDismissedSuffix.length +
    ')==="' +
    bannerDismissedSuffix +
    '")localStorage.removeItem(k)}}catch(e){}}var obs=new MutationObserver(function(){var b=document.querySelector("[data-layout-item=banner] button");if(!b)return;b.setAttribute("aria-label","Hide for this visit");obs.disconnect()});obs.observe(document.documentElement,{childList:true,subtree:true})})()</script>'

  self.addEventListener('install', function () {
    self.skipWaiting()
  })

  self.addEventListener('activate', function (event) {
    event.waitUntil(self.clients.claim())
  })

  self.addEventListener('fetch', function (event) {
    if (event.request.mode !== 'navigate') return
    event.respondWith(injectBannerVisitClear(event.request))
  })
} else {
  installBannerVisit()
}

function injectBannerVisitClear(request) {
  return fetch(request).then(function (response) {
    var type = response.headers.get('content-type') || ''
    if (!response.body || type.indexOf('text/html') === -1) return response
    var copy = response.clone()
    try {
      return rewriteBannerDocument(response)
    } catch (error) {
      return copy
    }
  })
}

function rewriteBannerDocument(response) {
  var reader = response.body.getReader()
  var decoder = new TextDecoder()
  var encoder = new TextEncoder()
  var pending = ''
  var injected = false
  var stream = new ReadableStream({
    pull: function (controller) {
      return reader.read().then(function (result) {
        if (result.done) {
          if (pending) controller.enqueue(encoder.encode(pending))
          controller.close()
          return
        }
        if (injected) {
          controller.enqueue(result.value)
          return
        }
        pending += decoder.decode(result.value, { stream: true })
        var at = pending.indexOf('<head>')
        if (at === -1) {
          if (pending.length > 8192) {
            controller.enqueue(encoder.encode(pending))
            pending = ''
            injected = true
          }
          return
        }
        controller.enqueue(
          encoder.encode(pending.slice(0, at) + bannerVisitClear + pending.slice(at + 6))
        )
        pending = ''
        injected = true
      })
    }
  })
  var headers = new Headers(response.headers)
  headers.delete('content-length')
  return new Response(stream, {
    status: response.status,
    statusText: response.statusText,
    headers: headers
  })
}

function installBannerVisit() {
  if (window.__speckleBannerVisit) {
    applyBannerVisit()
    return
  }
  window.__speckleBannerVisit = 1
  if (navigator.serviceWorker) {
    navigator.serviceWorker
      .register('/banner-dismiss.js', { updateViaCache: 'none' })
      .catch(function () {})
  }
  document.addEventListener(
    'click',
    function (event) {
      var banner = bannerElement()
      if (!banner) return
      var button = event.target.closest && event.target.closest('button')
      if (!button || !banner.contains(button)) return
      dismissBannerForVisit()
      applyBannerVisit()
    },
    true
  )
  window.addEventListener('mintlify:navigate', applyBannerVisit)
  applyBannerVisit()
}

function bannerVisitDismissed() {
  return ('; ' + document.cookie + ';').indexOf('; ' + bannerVisitCookie + '=1;') !== -1
}

function dismissBannerForVisit() {
  document.cookie = bannerVisitCookie + '=1; Path=/; SameSite=Lax'
}

function bannerElement() {
  return document.querySelector('[data-layout-item="banner"]')
}

function mintlifyBannerKeys() {
  var keys = []
  try {
    var index = localStorage.length
    while (index--) {
      var key = localStorage.key(index)
      if (key && key.slice(-bannerDismissedSuffix.length) === bannerDismissedSuffix) keys.push(key)
    }
  } catch (error) {
    // Private mode can block storage. The banner stays as Mintlify drew it.
  }
  return keys
}

function clearMintlifyBannerMemory() {
  mintlifyBannerKeys().forEach(function (key) {
    try {
      localStorage.removeItem(key)
    } catch (error) {}
  })
}

function nameBannerControl(banner) {
  var button = banner.querySelector('button')
  if (!button || button.getAttribute('aria-label') === 'Hide for this visit') return
  button.setAttribute('aria-label', 'Hide for this visit')
}

function hideBanner() {
  document.documentElement.setAttribute('data-banner-state', 'hidden')
  document.documentElement.style.setProperty('--banner-height', '0px')
}

function showBanner(banner) {
  document.documentElement.setAttribute('data-banner-state', 'visible')
  var height = banner.getBoundingClientRect().height
  if (height > 0) document.documentElement.style.setProperty('--banner-height', height + 'px')
}

function applyBannerVisit() {
  var dismissed = bannerVisitDismissed()
  if (!dismissed && mintlifyBannerKeys().length) clearMintlifyBannerMemory()
  var banner = bannerElement()
  if (!banner) return
  nameBannerControl(banner)
  if (dismissed) hideBanner()
  else showBanner(banner)
}
