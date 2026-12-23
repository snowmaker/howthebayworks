# Vote backend (optional)

`index.mjs` is a single AWS Lambda handler (Node.js 22, ES modules) that the live site uses for "Which job is next?" voting and the write-in box. It runs behind a Lambda function URL with CORS enabled.

- `GET` returns `{counts: {<id>: n}}`
- `POST {"id": "<vote id>"}` records a vote. Each hashed IP gets 5 per day. Returns updated counts.
- `POST {"suggest": "text"}` stores a write-in of up to 120 chars. Each hashed IP gets 10 per day.

Valid vote IDs are hard-coded in `IDS` and must match `next[].id` in `data.js`.

## Environment

| Var | Meaning |
|-----|---------|
| `TABLE` | DynamoDB table name. Uses a string partition key `pk` and a string sort key `sk`. |
| `SALT` | Secret salt for hashing client IPs. Set your own. |

The function role needs `dynamodb:Query`, `dynamodb:UpdateItem`, and `dynamodb:PutItem` on the table. After deploying, put the function URL in `voteApi` in `../../data.js`.
