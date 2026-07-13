# Smart Lighting Control API

A REST API design and mock implementation for a home automation app that controls smart lights — on/off and brightness — over WiFi.

This project is a portfolio piece demonstrating API design, documentation, and specification skills: planning an endpoint structure, writing clear developer docs, defining a formal OpenAPI spec, and building a working mock server to validate the design.

## What's in this repo

| Path | What it is |
|---|---|
| [`openapi.yaml`](./openapi.yaml) | Formal OpenAPI 3.0 specification — importable into Swagger UI, Postman, etc. |
| [`docs/api-reference.md`](./docs/api-reference.md) | Human-readable API reference with examples |
| [`server/`](./server) | A lightweight Express mock server implementing the spec, for testing and demonstration |

## Features (v1 scope)

- Token-based authentication
- List all registered lights
- Get the state of a single light
- Turn a light on/off
- Set brightness (0–100)

Deliberately scoped to on/off + brightness for v1. See "Future expansion" in the docs for how color, scenes, and scheduling would extend this design.

## Quick start (mock server)

```bash
cd server
npm install
npm start
```

Server runs on `http://localhost:8080`. Try:

```bash
curl http://localhost:8080/v1/devices \
  -H "Authorization: Bearer demo-token"
```

## Why this project

Built to demonstrate the process of taking a product idea (a home lighting control app) from a rough concept to a documented, spec'd, and partially implemented API — the kind of work involved in API/technical product roles.

## License

MIT
