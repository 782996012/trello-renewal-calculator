# Seatcheck · Trello renewal calculator

**[Download the free calculator](https://github.com/782996012/trello-renewal-calculator/releases/download/v1.0.0/Seatcheck.html)** · [View a sample workspace review](sample.md) · [Ask about customization](https://github.com/782996012/trello-renewal-calculator/issues/new?template=custom-report.md)

What would it take to keep your Trello bill flat in 2027? Enter the number of members and guests in one workspace to compare the old and new US list prices. Test a seat change before touching anyone’s access. Export the numbers as CSV or print a one-page summary.

For example, a Standard workspace with 20 members and five multi-board guests goes from **$1,500 to $1,800 a year**. If five paid seats genuinely become unnecessary, the next eligible renewal would cost **$1,440**. Give every person the access they need. The calculator cannot determine who needs access.

## Check more than one workspace

The calculator is free. For teams and consultants who need one consolidated view, the **proposed pilot price is US$29** for a custom report covering up to five workspaces. It includes a comparison by workspace, a combined annualized estimate, a shareable summary and one round of corrections. Scope and terms must be agreed separately before work begins.

[Request a scope check](https://github.com/782996012/trello-renewal-calculator/issues/new?template=custom-report.md). Issues are public. Share only the number of workspaces and desired output format. Never post names, board links, customer data, invoices, payment details or login credentials. A scope request is free and creates no order.

## Counting rules

1. Count active workspace members once, including admins.
2. Add guests on two or more open boards within that workspace. Exclude single-board guests. Check the billable count in the admin view.
3. Treat each workspace separately, even if some people use more than one.
4. For existing paid teams, use the first renewal on or after February 1, 2027. The annual comparison uses the annual invoice rate. Monthly projections assume twelve equal payments.

| Plan | Previous annual | New annual | Previous monthly | New monthly |
| --- | ---: | ---: | ---: | ---: |
| Standard | $60 | $72 | $6 | $7.50 |
| Premium | $119.99 | $144 | $12.50 | $15 |

Amounts are per paid seat in USD. Individual quotes, discounts, changes during a billing cycle, trial transitions, taxes and credits can differ. No refunds or savings are guaranteed.

[Atlassian price notice](https://support.atlassian.com/trello/docs/trello-pricing-changes/) · [Billing rules](https://support.atlassian.com/trello/docs/how-billing-works-with-trello-premium-and-standard/) · [Multi-board guests](https://support.atlassian.com/trello/docs/multi-board-guests/)

## Use it offline

Open the downloaded Seatcheck.html in a browser. For the multi-workspace example, [download the sample report and CSV](https://github.com/782996012/trello-renewal-calculator/releases/download/v1.0.0/Seatcheck-example.zip) and extract both files. All calculations run locally. The calculator makes no network requests for your inputs, uses no analytics scripts and requires no API keys. GitHub hosts the public page. You can run the tests with Node.js using the command below.

~~~sh
node test.cjs
~~~

Built and tested with OpenAI Codex. Independent project, unaffiliated with Atlassian. Rate notice checked December 30, 2026 UTC.
