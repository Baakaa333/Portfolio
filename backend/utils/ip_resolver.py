"""Extracts normalized client IP addresses behind reverse proxies or direct sockets."""


def resolve_client_ip(
    forwarded_for: str | None,
    real_ip: str | None = None,
    socket_host: str | None = None,
) -> str:
    if forwarded_for and forwarded_for.strip():
        first_hop = forwarded_for.split(",")[0].strip()
        if first_hop:
            return first_hop[:64]

    if real_ip and real_ip.strip():
        return real_ip.strip()[:64]

    if socket_host and socket_host.strip():
        return socket_host.strip()[:64]

    return "UNKNOWN"