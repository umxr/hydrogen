---
"@shopify/hydrogen": patch
---

Cart handlers created with `customerSession` now add `logged_in=true` to the checkout URL in the JSON result of a cart change, as the GET handler does. Before this fix, the first add, quantity change, or other cart change replaced the cart's checkout URL with one that had no `logged_in=true`, so a logged-in customer had to log in again at checkout.
