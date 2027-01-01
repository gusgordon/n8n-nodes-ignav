# n8n-nodes-ignav

Compare flight prices in n8n with [Ignav](https://ignav.com/docs/quickstart). The node also works as an AI tool.

## Installation

In self-hosted n8n, go to **Settings → Community nodes → Install**. Enter `n8n-nodes-ignav` and click **Install**.

## Authentication

Copy your API key from the [Ignav dashboard](https://ignav.com/dashboard). In n8n, create an **Ignav API** credential, paste the key into **API Key** and save it. Testing the credential costs [one airport lookup](https://ignav.com/pricing).

## Operations

- **Search Flights** takes airport or metro codes, a departure date (YYYY-MM-DD) and an adult count. For a round trip set **Options → Return Date**. Prices cover the party in the US market. Check each price's verification status.
- **Find Cheapest Dates** compares one-way estimates for up to 31 consecutive departure dates. Skip unpriced dates. Search an exact date for itineraries.
- **Get Booking Links** takes a selected itinerary's `ignav_id` from the same account. Skip offers without an ID. If the link lookup returns 404, search again. Confirm a link for each purchase group and the final price on the seller's site. The node cannot reserve a flight.

## Replacing Amadeus workflows

Download one of the JSON files below and import it into n8n. Select your **Ignav API** credential on each Ignav node and click **Execute Workflow**. All three start manually, use future dates and stop on empty results.

- [One-way shortlist](https://github.com/gusgordon/n8n-nodes-ignav/blob/main/workflows/shortlist.json) sorts by total and keeps five. Map Amadeus `originLocationCode`, `destinationLocationCode` and `departureDate` to Origin, Destination and Departure Date.
- [Return budget](https://github.com/gusgordon/n8n-nodes-ignav/blob/main/workflows/return-budget.json) maps `returnDate` to Return Date and filters whole-trip fares at $500 USD. Edit the amount in the Filter node.
- [Flexible week](https://github.com/gusgordon/n8n-nodes-ignav/blob/main/workflows/calendar.json) compares seven estimates and checks the cheapest priced day with one exact search. This uses at most two requests.

## Local development

With Node.js 24 installed, run `npm install` and then `npm run dev`.
