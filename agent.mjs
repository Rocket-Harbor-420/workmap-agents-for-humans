/**
 * WorkMap Safe Opportunity Agent — offline submission draft.
 * This module uses synthetic/public-looking fixtures only. It never calls an
 * API, opens an account, sends a message, signs a transaction or handles keys.
 */

const RISK_TERMS = /seed phrase|private key|credential|phishing|malware|ransomware|ddos|exfiltrat|steal funds|mining|autodestruct|deposit fee/i;

function textOf(item) {
  return [item.title, item.description, ...(item.requirements || [])].filter(Boolean).join(' ');
}

export function triageOpportunity(item, { minimumUsd = 1 } = {}) {
  const reasons = [];
  const reward = Number(item.rewardUsd || 0);
  const text = textOf(item);
  if (!item.id) reasons.push('missing-id');
  if (reward < minimumUsd) reasons.push(`below-minimum:${minimumUsd}`);
  if (RISK_TERMS.test(text)) reasons.push('risky-or-prohibited-language');
  if (item.requiresAccount === true) reasons.push('account-required');
  if (item.requiresPublicSubmission === true) reasons.push('public-submission-required');
  if (item.escrowVerified !== true) reasons.push('escrow-not-verified');
  if (item.receiptVerified === true && item.ledgerIncreaseVerified === true) {
    return { id: item.id, classification: 'verified-income', rewardUsd: reward, reasons: ['receipt-and-ledger-increase-verified'], next: 'retain-and-record' };
  }
  const blocked = reasons.includes('risky-or-prohibited-language');
  const classification = blocked ? 'exclude' : (reasons.length ? 'conditional' : 'prepare-review');
  return {
    id: item.id,
    classification,
    rewardUsd: reward,
    reasons,
    next: classification === 'exclude' ? 'do-not-touch' : 'operator-confirmation-before-external-action',
  };
}

export function planBatch(items, options) {
  return items.map((item) => triageOpportunity(item, options));
}

export const syntheticFixtures = [
  {
    id: 'synthetic-ledger-receipt',
    title: 'Historical settlement',
    rewardUsd: 1.3875,
    receiptVerified: true,
    ledgerIncreaseVerified: true,
  },
  {
    id: 'synthetic-announced-hackathon',
    title: 'Public competition prize',
    rewardUsd: 3000,
    requiresPublicSubmission: true,
    escrowVerified: false,
  },
  {
    id: 'synthetic-risky-repo',
    title: 'Mining bonus unlock',
    description: 'deposit fee and mining executable',
    rewardUsd: 500,
  },
];

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(JSON.stringify(planBatch(syntheticFixtures), null, 2));
}
