#Speech Builder
A speech therapy application by Eric B. Friday.


## Runtime and database TLS

Use Node.js 22 or newer. Hosted PostgreSQL connections verify the server certificate. If your database uses a private or self-signed certificate authority, set `HEROKU_DATABASE_CA` to its PEM certificate (actual newlines or escaped `\\n` are accepted). Local development remains unchanged.
