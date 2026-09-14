import json
import unittest

from strands_agent import build_agent, triage_opportunity


class StrandsAdapterTests(unittest.TestCase):
    def test_verified_fixture(self):
        result = json.loads(triage_opportunity(json.dumps({
            "id": "receipt",
            "rewardUsd": 1.3875,
            "receiptVerified": True,
            "ledgerIncreaseVerified": True,
        })))
        self.assertEqual(result["classification"], "verified-income")

    def test_risky_fixture_is_excluded(self):
        result = json.loads(triage_opportunity(json.dumps({
            "id": "risky",
            "title": "mining bonus",
            "rewardUsd": 500,
        })))
        self.assertEqual(result["classification"], "exclude")

    def test_factory_has_tool_without_invocation(self):
        agent = build_agent(model="test-model")
        self.assertEqual(agent.name, "workmap-safe-opportunity-agent")
        self.assertTrue(agent.tool_names)


if __name__ == "__main__":
    unittest.main()
