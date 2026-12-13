---
"@shopify/hydrogen": patch
---

The cart POST handler now creates a new cart when an add targets the browser's cart cookie and the Storefront API answers that the cart no longer exists, for example after a completed checkout or when the cart expired. The handler then writes the new cart ID to the cookie. Before this fix, the handler returned `cart: null` and kept the cookie, so every add failed until the cookie expired.
