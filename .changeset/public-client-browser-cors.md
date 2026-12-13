---
"@shopify/hydrogen": patch
---

A `public` Storefront API client no longer sends the `X-Hydrogen-Version` header from a browser. The Storefront API's CORS policy does not allow that header, so the browser failed the preflight and every `graphql()` call to a store rejected with `StorefrontApiError: SFAPI request failed`. Server-side clients still send the header.
