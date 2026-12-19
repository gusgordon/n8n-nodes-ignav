import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';

const route = { show: { operation: ['search', 'calendar'] } };

export class Ignav implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Ignav',
		name: 'ignav',
		subtitle: '={{$parameter.operation}}',
		icon: { light: 'file:../../icons/ignav.svg', dark: 'file:../../icons/ignav.dark.svg' },
		group: ['input'],
		version: 1,
		description:
			'Search flight fares, compare dates and get booking links. Successful requests are metered.',
		defaults: { name: 'Ignav' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'ignavApi', required: true }],
		requestDefaults: { baseURL: 'https://ignav.com/api/fares', method: 'POST' },
		properties: [
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				default: 'search',
				options: [
					{
						name: 'Find Cheapest Dates',
						value: 'calendar',
						action: 'Find cheapest dates',
						description: 'Compare one-way fare estimates across up to 31 dates',
						routing: {
							request: {
								url: '/cheapest-dates',
								body: {
									departure_date_range: {
										start: '={{$parameter.departureDate}}',
										end: '={{$parameter.endDate}}',
									},
								},
							},
						},
					},
					{
						name: 'Get Booking Links',
						value: 'links',
						action: 'Get booking links',
						description: 'Get checkout options after the traveler selects an itinerary',
						routing: {
							request: { url: '/booking-links', body: { ignav_id: '={{$parameter.ignavId}}' } },
						},
					},
					{
						name: 'Search Flights',
						value: 'search',
						action: 'Search flights',
						description: 'Find one-way or round-trip fares for specific dates',
						routing: {
							request: {
								url: '/search',
								body: {
									departure_date: '={{$parameter.departureDate}}',
								},
							},
						},
					},
				],
			},
			{
				displayName: 'Origin',
				name: 'origin',
				type: 'string',
				required: true,
				default: '',
				description: 'Departure airport or metro IATA code',
				placeholder: 'SFO',
				displayOptions: route,
				routing: { send: { type: 'body', property: 'origin' } },
			},
			{
				displayName: 'Destination',
				name: 'destination',
				type: 'string',
				required: true,
				default: '',
				description: 'Arrival airport or metro IATA code',
				placeholder: 'JFK',
				displayOptions: route,
				routing: { send: { type: 'body', property: 'destination' } },
			},
			{
				displayName: 'Departure Date',
				name: 'departureDate',
				type: 'string',
				required: true,
				default: '',
				description: 'Departure date or first calendar date (YYYY-MM-DD)',
				displayOptions: route,
			},
			{
				displayName: 'Options',
				name: 'options',
				type: 'collection',
				default: {},
				placeholder: 'Add Option',
				displayOptions: { show: { operation: ['search'] } },
				options: [
					{
						displayName: 'Return Date',
						name: 'returnDate',
						type: 'string',
						default: '',
						description: 'Return date (YYYY-MM-DD). Omit for one way.',
						routing: { send: { type: 'body', property: 'return_date', value: '={{$value || null}}' } },
					},
				],
			},
			{
				displayName: 'End Date',
				name: 'endDate',
				type: 'string',
				required: true,
				default: '',
				description: 'Last departure date, inclusive (YYYY-MM-DD)',
				displayOptions: { show: { operation: ['calendar'] } },
			},
			{
				displayName: 'Adults',
				name: 'adults',
				type: 'number',
				required: true,
				default: 1,
				typeOptions: { minValue: 1, maxValue: 9 },
				displayOptions: route,
				routing: { send: { type: 'body', property: 'adults' } },
			},
			{
				displayName: 'Ignav ID',
				name: 'ignavId',
				type: 'string',
				default: '',
				required: true,
				description: 'The ignav_id from the chosen search result',
				displayOptions: { show: { operation: ['links'] } },
			},
		],
	};
}
