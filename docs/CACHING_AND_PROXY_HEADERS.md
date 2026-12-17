# Reverse-Proxy Headers & Weak ETag Caching

## Client IP Resolution (`ip_resolver.py`)

When FastAPI is deployed behind Nginx, Cloudflare, or Render/Railway load balancers, `resolve_client_ip` inspects the first hop of `X-Forwarded-For`, then `X-Real-IP`, before falling back to the direct socket peer address.

## Weak ETag Fingerprinting (`etag_helper.py`)

`compute_json_etag` hashes canonical sorted JSON payloads (`SHA-256`, 16-hex prefix) into RFC-compliant `W/"..."` tags so browsers can revalidate `/api/profile` with minimal bandwidth.