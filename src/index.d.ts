/**
 * mailchimp-sdk TypeScript declarations
 */
export interface MailchimpOptions {
  apiKey?: string;
  baseURL?: string;
  headers?: Record<string, string>;
}

export class Mailchimp {
  constructor(options?: MailchimpOptions);
  request(path: string, opts?: RequestInit): Promise<any>;
}

export default Mailchimp;

export const meta: {
  name: string;
  category: string;
  homepage: string;
  docs_url: string;
  endpoints_count: number;
};
