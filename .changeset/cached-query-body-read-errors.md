---
"@shopify/hydrogen": patch
---

A Storefront API query with a `cache` strategy now rejects with `StorefrontTimeoutError` when the request times out while the response body streams, and with the caller's `AbortError` when the caller aborts it. Before this fix, both cases rejected with `StorefrontApiError: Failed to parse SFAPI response as JSON`, because the cache layer replaced the failed body with an empty one.

`createFetchWithCache` now rejects when a response body fails to read, instead of resolving with an empty body and the original status. With `staleIfError`, it serves the stale entry in that case.
