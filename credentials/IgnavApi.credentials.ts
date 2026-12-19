import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	Icon,
	INodeProperties,
} from 'n8n-workflow';

export class IgnavApi implements ICredentialType {
	name = 'ignavApi';
	displayName = 'Ignav API';
	icon: Icon = { light: 'file:../icons/ignav.svg', dark: 'file:../icons/ignav.dark.svg' };
	documentationUrl = 'https://ignav.com/docs/quickstart';
	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			required: true,
			type: 'string',
			typeOptions: { password: true },
			description: 'Testing this credential uses one metered airport lookup',
			default: '',
		},
	];
	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: { headers: { 'X-Api-Key': '={{$credentials.apiKey}}' } },
	};
	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://ignav.com',
			method: 'GET',
			url: '/api/airports',
			qs: { q: 'SFO', limit: 1 },
		},
	};
}
