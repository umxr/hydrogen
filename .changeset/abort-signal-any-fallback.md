---
"@shopify/hydrogen": patch
---

The cart store and the `public` Storefront API client now work in browsers without `AbortSignal.any`, such as Safari before 17.4, Chrome before 116, and Firefox before 124. Before this fix, every cart change, cart load, and client-side `graphql()` call threw a `TypeError` before the request started, so the buyer saw a network error and the cart did not change.
