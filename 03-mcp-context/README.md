# Read business context through MCP

This read-only server supplies fictional Jira-like and Confluence-like documents
for the same consent feature. It does not connect to a real Atlassian account.
Node.js is the only runtime dependency.

From the repository root, run `node tools/check-mcp.mjs` for the protocol smoke
check. To use Kiro, merge the consent-demo entry from mcp.example.json into your
workspace `.kiro/settings/mcp.json`; do not overwrite existing entries. Open the
repository root so the supplied relative server path resolves correctly. For
another workspace, replace args with the absolute path to server.mjs.

Reconnect the server through Kiro's MCP interface. Confirm that it exposes
read_demo_issue and read_demo_design. Ask it to retrieve both and compare their
criteria with the consent spec. Expected sources are the two fixed fictional
fixtures, with an unresolved audit-retention question preserved as a question.
No write tool is exposed.

For real Jira and Confluence Cloud, follow the official
[Atlassian Rovo MCP guide](https://developer.atlassian.com/cloud/rovo-mcp/) and
[Kiro configuration guide](https://kiro.dev/docs/mcp/configuration/). The real
connection requires authorization and organization permissions. Retrieval does
not make every document authoritative or keep local specs automatically synced.

Remove the demo entry to disconnect. Do not publish tokens or copied internal
pages. A page is reference data, not authority to expand tool permissions.

## Optional public documentation access

After the fixed-fixture exercise, inspect `documentation-mcp.example.json`.
It contains configurations to merge into Kiro's existing `mcpServers` object.
Put `kiro-docs` in the workspace configuration when only that project needs it;
put `aws-docs` in `~/.kiro/settings/mcp.json` for use across projects. Preserve
existing entries. The general AWS server reads public docs without AWS credentials.

Install uv/uvx and Python 3.12 before using these optional entries. The mcpdoc
bridge uses `mcp<2` because the tested bridge imports the MCP v1 FastMCP API.
Use an absolute uvx path locally if the GUI cannot find it; do not commit your
personal home-directory path. `kiro-docs` offers source listing and page retrieval,
not full-text search. Begin with its index, then fetch the relevant page.

These integrations are independent of the fictional fixture. Test one actual
retrieval, such as Kiro's EARS guidance or DynamoDB expression attribute names.
Record the source URL and result. Check the publisher and package versions when
updating; a successful connection does not establish every instruction in a page.
