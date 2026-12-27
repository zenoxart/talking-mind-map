# Connector test

A throwaway check of two things: does a self-added connector show its card inside the Claude chat on a phone, and can you pinch to zoom it?

1. Create a free Cloudflare account. In **Workers & Pages**, create a Worker from the "Hello World" template and deploy it.
2. Choose **Edit code**, replace everything with [worker.js](worker.js), and deploy.
3. In Claude on the web or desktop: **Settings → Connectors → Add custom connector**, and paste the Worker's address.
4. On your phone, start a new chat with the connector on, and say: "Show a test map about a community garden."

The address is public and needs no sign-in. The Worker stores nothing and calls nothing. Delete it when you are done.
