(function () {
    // Keep this destination and queue separate from the site's existing analytics.
    try {
        if (window.__ddnstoOutboundInitialized) return;
        window.__ddnstoOutboundInitialized = true;

        var measurementId = 'G-1QGR1XG068';
        var layerName = 'ddnstoOutboundDataLayer';
        window[layerName] = window[layerName] || [];

        function send() {
            window[layerName].push(arguments);
        }

        send('js', new Date());
        send('config', measurementId, {
            send_page_view: false,
            groups: 'ddnsto_outbound'
        });

        function handleClick(event) {
            // Observe navigation only; never cancel it or wait for analytics.
            try {
                if (event.type === 'auxclick' ? event.button !== 1 : event.button !== 0) return;
                var target = event.target;
                if (target && target.nodeType !== 1) target = target.parentElement;
                var link = target && target.closest('a[href]');
                if (!link) return;

                var href = link.getAttribute('href');
                var url = new URL(href, document.baseURI);
                if (url.protocol !== 'https:') return;

                var type;
                if (url.hostname === 'www.ddnsto.com' && url.pathname.indexOf('/app') === 0) {
                    type = 'console';
                } else if (url.hostname === 'www.ddnsto.com' || url.hostname === 'web.ddnsto.com') {
                    type = 'website';
                } else {
                    return;
                }

                send('event', 'ddnsto_outbound_click', {
                    send_to: measurementId,
                    source: 'document',
                    type: type
                });
            } catch (error) {
                // Tracking failures must not affect the original click handler.
            }
        }

        document.addEventListener('click', handleClick, { capture: true, passive: true });
        document.addEventListener('auxclick', handleClick, { capture: true, passive: true });

        var script = document.createElement('script');
        script.async = true;
        script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId + '&l=' + layerName;
        document.head.appendChild(script);
    } catch (error) {
        // The page remains usable even if analytics cannot initialize.
    }
})();
