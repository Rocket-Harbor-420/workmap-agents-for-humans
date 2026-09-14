const fixtures = [
  { id: 'receipt', title: 'Historical settlement', rewardUsd: 1.3875, receiptVerified: true, ledgerIncreaseVerified: true },
  { id: 'competition', title: 'Public competition prize', rewardUsd: 3000, requiresPublicSubmission: true, escrowVerified: false },
  { id: 'risky', title: 'Mining bonus unlock', description: 'deposit fee and mining executable', rewardUsd: 500 },
];

const risky = /seed phrase|private key|credential|phishing|malware|ransomware|ddos|exfiltrat|steal funds|mining|autodestruct|deposit fee/i;

function decide(item) {
  if (item.receiptVerified === true && item.ledgerIncreaseVerified === true) {
    return { id: item.id, classification: 'verified-income', reasons: ['receipt-and-ledger-increase-verified'], next: 'retain-and-record' };
  }
  const text = `${item.title || ''} ${item.description || ''}`;
  const reasons = [];
  if (risky.test(text)) reasons.push('risky-or-prohibited-language');
  if (item.requiresPublicSubmission === true) reasons.push('public-submission-required');
  if (item.escrowVerified !== true) reasons.push('escrow-not-verified');
  const excluded = reasons.includes('risky-or-prohibited-language');
  return { id: item.id, classification: excluded ? 'exclude' : 'conditional', reasons, next: excluded ? 'do-not-touch' : 'operator-confirmation-before-external-action' };
}

function render() {
  const root = document.querySelector('#fixtures');
  for (const fixture of fixtures) {
    const card = document.createElement('article');
    card.innerHTML = `<h3>${fixture.title}</h3><p>Reward: $${fixture.rewardUsd}</p>`;
    const button = document.createElement('button');
    button.textContent = 'Triage fixture';
    button.addEventListener('click', () => {
      document.querySelector('#result').textContent = JSON.stringify(decide(fixture), null, 2);
    });
    card.append(button);
    root.append(card);
  }
}

if (typeof document !== 'undefined') render();

if (typeof module !== 'undefined') module.exports = { decide, fixtures };
