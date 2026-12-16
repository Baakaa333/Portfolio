"""Deterministic node telemetry helpers for the hacker globe and system health pane."""


def summarize_node_cluster(nodes: list[dict]) -> dict:
    if not nodes:
        return {"total_nodes": 0, "online_nodes": 0, "avg_latency_ms": 0.0}

    online = [n for n in nodes if n.get("status", "online") != "offline"]
    latencies = [float(n.get("latency_ms", 0.0)) for n in online if "latency_ms" in n]
    avg_latency = round(sum(latencies) / len(latencies), 2) if latencies else 0.0

    return {
        "total_nodes": len(nodes),
        "online_nodes": len(online),
        "avg_latency_ms": avg_latency,
    }