import unittest
from backend.utils.node_metrics import summarize_node_cluster


class NodeMetricsTests(unittest.TestCase):
    def test_computes_online_nodes_and_mean_latency(self):
        report = summarize_node_cluster(
            [
                {"id": "ktm-1", "status": "online", "latency_ms": 18},
                {"id": "ith-1", "status": "online", "latency_ms": 24},
                {"id": "ldn-1", "status": "offline", "latency_ms": 140},
            ]
        )
        self.assertEqual(report["total_nodes"], 3)
        self.assertEqual(report["online_nodes"], 2)
        self.assertEqual(report["avg_latency_ms"], 21.0)


if __name__ == "__main__":
    unittest.main()