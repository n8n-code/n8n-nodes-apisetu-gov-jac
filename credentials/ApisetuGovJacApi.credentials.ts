import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovJacApi implements ICredentialType {
        name = 'N8nDevApisetuGovJacApi';

        displayName = 'Apisetu Gov Jac API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovJac/apisetu-gov-jac.svg', dark: 'file:../nodes/ApisetuGovJac/apisetu-gov-jac.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/jac/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/jac/v3',
                        description: 'The base URL of your Apisetu Gov Jac API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
