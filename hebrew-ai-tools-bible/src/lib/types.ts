export interface Plan {
  name: string;
  price_monthly: number;
  billing_cycle: string;
  features: string[];
}

export interface Tool {
  slug: string;
  name: string;
  vendor: string;
  website_url: string;
  categories: string[];
  description_he: string;
  use_cases_he: string[];
  key_features: string[];
  pricing_model: 'Free' | 'Freemium' | 'One-time' | 'Subscription' | 'Enterprise';
  free_tier: boolean;
  free_tier_limits: string;
  trial_days: number;
  plans: Plan[];
  signup_link: string;
  has_signup_deal: boolean;
  deal_details_he: string;
  coupon_code: string;
  deal_valid_from: string;
  deal_valid_to: string;
  api_available: boolean;
  open_source: boolean;
  languages_ui: string[];
  privacy_compliance: string;
  limitations: string;
  pros_he: string[];
  cons_he: string[];
  alternatives: string[];
  tutorials: string[];
  tags: string[];
  logo_url: string;
  screenshots: string[];
  verified_at: string;
  verified_by: string;
  source_notes: string[];
  curated_score: number;
}

export interface Deal {
  slug: string;
  tool_slug: string;
  title_he: string;
  type: 'Coupon' | '%Off' | 'Months-Free' | 'Credits';
  details_he: string;
  coupon_code: string;
  valid_from: string;
  valid_to: string;
  link: string;
  terms_notes: string;
}

// Raw types from CSV parsing, before processing
export type RawTool = Omit<Tool, 'categories' | 'use_cases_he' | 'key_features' | 'plans' | 'languages_ui' | 'pros_he' | 'cons_he' | 'alternatives' | 'tutorials' | 'tags' | 'screenshots' | 'source_notes' | 'free_tier' | 'api_available' | 'open_source' | 'has_signup_deal' | 'trial_days' | 'curated_score'> & {
  categories: string;
  use_cases_he: string;
  key_features: string;
  plans: string;
  languages_ui: string;
  pros_he: string;
  cons_he: string;
  alternatives: string;
  tutorials: string;
  tags: string;
  screenshots: string;
  source_notes: string;
  free_tier: string;
  api_available: string;
  open_source: string;
  has_signup_deal: string;
  trial_days: string;
  curated_score: string;
};
