# n8n-nodes-slackify-markdown

This is an n8n community node package for converting Markdown into Slack-formatted text.
It wraps the proven conversion behavior from `slackify-markdown` for use in n8n workflows.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/sustainable-use-license/) workflow automation platform.

[Installation](#installation)
[Operations](#operations)
[Credentials](#credentials)
[Compatibility](#compatibility)
[Usage](#usage)
[Resources](#resources)
[Version history](#version-history)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation.

## Operations

`convert`: Convert Markdown input into Slack-compatible markdown output.

## Credentials

No credentials are required.

## Compatibility

This project targets modern n8n versions supported by `@n8n/node-cli` and Node.js 22+.
Cloud support checks are intentionally disabled because this node depends on `slackify-markdown`.

## Usage

Node parameters:

- `Input Field`: Source JSON field name (default: `markdown`)
- `Output Field`: Destination JSON field name (default: `slackText`)
- `Treat Empty as Empty String`: If enabled, empty or missing input becomes `""` instead of an error

Example input:

```json
{
	"markdown": "# Hello\n\n- item 1\n- item 2"
}
```

Example output:

```json
{
	"markdown": "# Hello\n\n- item 1\n- item 2",
	"slackText": "*Hello*\n\n•   item 1\n•   item 2\n"
}
```

## Acknowledgements

This project is built with deep appreciation for the original `slackify-markdown` library by Yevhenii Baraniuk (`jsarafajr`), maintained in a separate repository.

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
- [slackify-markdown](https://github.com/jsarafajr/slackify-markdown)

## Version history

- 0.1.0 - Initial scaffold from `@n8n/node`.
