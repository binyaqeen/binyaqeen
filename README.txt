BINYAQEEN WEBSITE
=================

Files
- index.html: semantic page structure and metadata
- styles.css: responsive layout and accessible focus styles
- script.js: mobile navigation and contact form behavior
- assets/: supplied Binyaqeen logo artwork

Run locally
1. Keep the folder structure intact.
2. Open index.html in a modern browser, or serve this folder using a local static server.

Before publishing
1. Confirm hello@binyaqeen.com is the monitored company email before publishing; update it in index.html and script.js if needed.
2. The contact form sends enquiries through EmailJS. The browser uses the EmailJS public key; do not add a private key to client-side code.
3. Confirm the EmailJS template uses the variables name, email, service, and message.
4. If you add a backend later, validate and sanitize inputs on the server, use HTTPS, rate-limit submissions, protect against spam/CSRF as appropriate, and never expose secrets in client-side JavaScript.
5. Configure production HTTP security headers (including a restrictive Content-Security-Policy, HSTS, X-Content-Type-Options, Referrer-Policy, and frame protections) at your hosting/CDN layer.
6. The site uses system font stacks and does not load external fonts or third-party JavaScript.

No third-party JavaScript libraries are used. The contact form sends data to the EmailJS service.
