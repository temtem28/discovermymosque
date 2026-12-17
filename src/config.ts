// Stand-by switches: set to true to re-enable.
export const ENABLE_VOTE = false
export const ENABLE_DONATE = false

export const DONATE_TIERS = [
  { label: 'Guardian', amount: '$5 / month', url: 'https://buy.stripe.com/aFaaEXg0Haq33wA8Oh2ZO1k' },
  { label: 'Seed', amount: '$10', url: 'https://buy.stripe.com/8x200j15NcybaZ23tX2ZO1l' },
  { label: 'Heritage Builder', amount: '$50', url: 'https://buy.stripe.com/dRmdR96q7bu7gjmfcF2ZO1n' },
]

// Google Form that receives votes + emails (answers land in a Google Sheet).
// Fill in after creating the form: action = the form's /formResponse URL, entries = its "entry.NNN" field ids.
export const GOOGLE_FORM = {
  action: '',
  mosqueEntry: '',
  emailEntry: '',
}
