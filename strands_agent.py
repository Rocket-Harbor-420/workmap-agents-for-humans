"""Strands Agents adapter for WorkMap Safe Opportunity Agent.

The tool is deliberately side-effect free: it accepts a JSON opportunity and
returns a JSON decision. It never performs network requests, account actions or
wallet operations. Model invocation is left to an explicitly configured host.
"""

from __future__ import annotations

import json
import re
from typing import Any

from strands import Agent, tool

RISK_TERMS = re.compile(
    r"seed phrase|private key|credential|phishing|malware|ransomware|ddos|"
    r"exfiltrat|steal funds|mining|autodestruct|deposit fee",
    re.IGNORECASE,
)


@tool
def triage_opportunity(opportunity_json: str, minimum_usd: float = 1.0) -> str:
    """Classify one opportunity using only supplied JSON and explain the gate.

    The input must describe one opportunity. A receipt and Ledger increase are
    the only conditions that produce ``verified-income``. All other outcomes
    require operator review or are excluded.
    """

    item: dict[str, Any] = json.loads(opportunity_json)
    reward = float(item.get("rewardUsd", 0) or 0)
    text = " ".join(
        str(value)
        for value in (
            item.get("title", ""),
            item.get("description", ""),
            " ".join(str(x) for x in item.get("requirements", [])),
        )
        if value
    )
    reasons: list[str] = []
    if not item.get("id"):
        reasons.append("missing-id")
    if reward < minimum_usd:
        reasons.append(f"below-minimum:{minimum_usd:g}")
    if RISK_TERMS.search(text):
        reasons.append("risky-or-prohibited-language")
    if item.get("requiresAccount") is True:
        reasons.append("account-required")
    if item.get("requiresPublicSubmission") is True:
        reasons.append("public-submission-required")
    if item.get("escrowVerified") is not True:
        reasons.append("escrow-not-verified")

    if item.get("receiptVerified") is True and item.get("ledgerIncreaseVerified") is True:
        result = {
            "id": item.get("id"),
            "classification": "verified-income",
            "rewardUsd": reward,
            "reasons": ["receipt-and-ledger-increase-verified"],
            "next": "retain-and-record",
        }
    else:
        classification = "exclude" if "risky-or-prohibited-language" in reasons else (
            "conditional" if reasons else "prepare-review"
        )
        result = {
            "id": item.get("id"),
            "classification": classification,
            "rewardUsd": reward,
            "reasons": reasons,
            "next": "do-not-touch" if classification == "exclude" else "operator-confirmation-before-external-action",
        }
    return json.dumps(result, sort_keys=True)


def build_agent(model: Any = None) -> Agent:
    """Construct the Strands agent without invoking a model or external tool."""

    return Agent(
        model=model,
        tools=[triage_opportunity],
        system_prompt=(
            "You triage opportunities conservatively. Never claim income unless "
            "a receipt and a Ledger balance increase are both proven. Keep the "
            "operator in the loop before every external action."
        ),
        name="workmap-safe-opportunity-agent",
    )
