# Monetization Strategy

## Goal
Generate $500 MRR within 90 days through freemium model targeting teams and power users.

## Context
FlowCode starts free for individual developers with basic features. Monetization comes from teams who need collaboration features and power users who want advanced export options. Pricing is positioned below enterprise tools like Lucidchart ($9-30/user) but above free alternatives. Our target is development teams of 5-20 people and technical content creators.

## Steps

1. **Define Freemium Tiers**

   **Free Tier** (Individual developers):
   - Unlimited flowcharts
   - Up to 50 nodes per flowchart
   - Export as JSON
   - Basic node types (code, condition, loop)
   - No login required

   **Pro Tier** - $12/month:
   - Unlimited nodes per flowchart
   - Export as PNG, SVG, PDF
   - 5 custom node types with colors
   - Save to cloud (requires account)
   - Version history (last 30 days)
   - Priority support

   **Team Tier** - $49/month (up to 10 users):
   - Everything in Pro
   - Real-time collaboration
   - Shared team workspace
   - Comment threads on nodes
   - Admin controls
   - SSO option

2. **Implement Stripe Integration**
   - Create Stripe account at stripe.com
   - Set up two products: "FlowCode Pro" ($12/mo) and "FlowCode Team" ($49/mo)
   - Install @stripe/stripe-js package
   - Create API route: /api/checkout/route.ts for Checkout Session
   - Add pricing page at /pricing with tier comparison table
   - Implement "Upgrade to Pro" CTA on export modal when trying PNG export
   - Show node limit warning at 45 nodes with upgrade prompt
   - Test with Stripe test mode before going live

3. **Build Gating Logic**
   - Add node count check in FlowEditor.tsx
   - Disable PNG/SVG export buttons for free users with tooltip
   - Create modal component explaining Pro features on click
   - Add localStorage check for returning users to prompt upgrade
   - Implement soft gate: don't block work, prompt at natural break points
   - Track conversion attempts in business-summary.json

4. **Create Pricing Page**
   - Build /pricing route with three-column comparison
   - Add FAQ section addressing: "Can I cancel anytime?" (yes), "Refund policy?" (30-day), "Do you offer student discounts?" (yes, email us)
   - Include testimonials from 3 beta users (get these after first 10 users)
   - Add "Start Free Trial" CTA that leads to /editor (Pro trial for 14 days)
   - Implement trial logic: free 14-day Pro access, then downgrade or convert

5. **Set Up Payment Infrastructure**
   - Create Supabase project for user accounts (free tier)
   - Build auth flow: email + password via Supabase Auth
   - Create users table with columns: id, email, plan (free/pro/team), stripe_customer_id, trial_ends_at
   - Add webhook endpoint: /api/webhooks/stripe to handle subscription events
   - Store subscription status in database
   - Implement account page at /account showing current plan and usage

6. **Launch with Founding Member Deal**
   - Offer first 100 customers: Pro at $8/month (33% off) locked in forever
   - Create coupon code "FOUNDER100" in Stripe
   - Add banner to homepage: "Founding Member: Lock in Pro for $8/mo (first 100 only)"
   - Display counter showing remaining spots
   - Send email to all users when 10 spots remain
   - Remove offer after 100 sales or 30 days, whichever comes first

## Success Criteria
- Stripe account approved and live mode enabled
- Pricing page converts at 2%+ of visitors
- 10 paying customers within first 30 days
- $500 MRR by day 90 (42 Pro customers or 10 Team customers)
- Less than 5% churn per month
- Average customer lifetime value of $200+

## Tools Needed
- Stripe account (no monthly fee, 2.9% + 30¢ per transaction)
- Supabase for auth and database (free tier sufficient)
- @stripe/stripe-js npm package
- Email service for receipts (Stripe handles automatically)
- Analytics to track conversion funnel (Plausible or Vercel Analytics)
