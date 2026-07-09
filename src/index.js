/**
 * mailchimp-sdk · sovereign wrapper for Mailchimp
 * Marketing
 *
 * Auto-generated from target docs · 2026-07-09
 * generic HTTP client
 *
 * Docs (upstream): https://mailchimp.com/developer/marketing/api/
 * Homepage: https://mailchimp.com
 */

export class Mailchimp {
  constructor({ apiKey, baseURL = 'https://mailchimp.com', headers = {} } = {}) {
    this.apiKey = apiKey;
    this.baseURL = baseURL;
    this.headers = {
      
      
      ...headers
    };
  }

  /** Not yet implemented — this API's OpenAPI spec was not machine-parseable. Use fetch() directly against https://mailchimp.com/developer/marketing/api/. */
  async request(path, opts = {}) {
    const res = await fetch(this.baseURL + path, { ...opts, headers: { ...this.headers, ...opts.headers } });
    if (!res.ok) throw new Error('mailchimp ' + res.status);
    return res.json();
  }
}

export default Mailchimp;

// Metadata
export const meta = {
  "name": "Mailchimp",
  "category": "Marketing",
  "homepage": "https://mailchimp.com",
  "docs_url": "https://mailchimp.com/developer/marketing/api/",
  "endpoints_count": 0
};
