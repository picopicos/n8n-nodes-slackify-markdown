import type {
	IDataObject,
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';
import { NodeConnectionTypes, NodeOperationError } from 'n8n-workflow';
import { slackifyMarkdown } from 'slackify-markdown';

export class SlackifyMarkdown implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Slackify Markdown',
		name: 'slackifyMarkdown',
		icon: {
			light: 'file:slackify-markdown.svg',
			dark: 'file:slackify-markdown.dark.svg',
		},
		group: ['transform'],
		version: 1,
		description: 'Convert Markdown text to Slack-specific markdown',
		defaults: {
			name: 'Slackify Markdown',
		},
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		usableAsTool: true,
		properties: [
			{
				displayName: 'Input Field',
				name: 'inputField',
				type: 'string',
				default: 'markdown',
				required: true,
				description: 'JSON field name containing markdown text',
			},
			{
				displayName: 'Output Field',
				name: 'outputField',
				type: 'string',
				default: 'slackText',
				required: true,
				description: 'JSON field name to store the converted Slack text',
			},
			{
				displayName: 'Treat Empty as Empty String',
				name: 'treatEmptyAsEmptyString',
				type: 'boolean',
				default: false,
				description: 'Whether to set empty or missing input to an empty output string',
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let itemIndex = 0; itemIndex < items.length; itemIndex++) {
			try {
				const inputField = this.getNodeParameter('inputField', itemIndex) as string;
				const outputField = this.getNodeParameter('outputField', itemIndex) as string;
				const treatEmptyAsEmptyString = this.getNodeParameter(
					'treatEmptyAsEmptyString',
					itemIndex,
					false,
				) as boolean;
				const item = items[itemIndex];
				const rawValue = item.json[inputField];
				let converted = '';

				if (rawValue === undefined || rawValue === null || rawValue === '') {
					if (!treatEmptyAsEmptyString) {
						throw new NodeOperationError(
							this.getNode(),
							`Field "${inputField}" is empty or missing. Enable "Treat Empty as Empty String" to allow this.`,
							{ itemIndex },
						);
					}
				} else if (typeof rawValue !== 'string') {
					throw new NodeOperationError(
						this.getNode(),
						`Field "${inputField}" must be a string, got ${typeof rawValue}.`,
						{ itemIndex },
					);
				} else {
					converted = slackifyMarkdown(rawValue);
				}

				const outputJson: IDataObject = {
					...item.json,
					[outputField]: converted,
				};
				returnData.push({
					json: outputJson,
					binary: item.binary,
					pairedItem: itemIndex,
				});
			} catch (error) {
				if (this.continueOnFail()) {
					const item = items[itemIndex];
					const message = error instanceof Error ? error.message : 'Unknown error';
					returnData.push({
						json: {
							...item.json,
							error: message,
						},
						binary: item.binary,
						pairedItem: itemIndex,
					});
					continue;
				}

				if (error instanceof NodeOperationError) {
					throw error;
				}

				throw new NodeOperationError(this.getNode(), error as Error, { itemIndex });
			}
		}

		return [returnData];
	}
}
