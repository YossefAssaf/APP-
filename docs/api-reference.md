# Smart Lighting Control API

REST API for controlling home lights: on/off and brightness. Works over WiFi, whether your app talks to a local hub or a cloud endpoint.

**Base URL**
```
https://api.yourapp.com/v1        (cloud)
http://<hub-ip>:8080/api/v1       (local)
```

---

## Authentication

All requests require a bearer token in the header.

```
Authorization: Bearer <your_api_token>
```

Get a token via `POST /auth/login` (see below). Tokens expire after 30 days — refresh before then.

### POST /auth/login
Exchange user credentials for an API token.

**Request**
```json
{
  "email": "user@example.com",
  "password": "your_password"
}
```

**Response `200 OK`**
```json
{
  "token": "eyJhbGciOi...",
  "expires_at": "2026-08-12T00:00:00Z"
}
```

---

## Devices

### GET /devices
List all lights registered to the account.

**Response `200 OK`**
```json
{
  "devices": [
    {
      "id": "light_001",
      "name": "Living Room Lamp",
      "room": "Living Room",
      "on": true,
      "brightness": 80,
      "online": true
    },
    {
      "id": "light_002",
      "name": "Kitchen Ceiling",
      "room": "Kitchen",
      "on": false,
      "brightness": 0,
      "online": true
    }
  ]
}
```

### GET /devices/{id}
Get the current state of a single light.

**Response `200 OK`**
```json
{
  "id": "light_001",
  "name": "Living Room Lamp",
  "room": "Living Room",
  "on": true,
  "brightness": 80,
  "online": true
}
```

### PATCH /devices/{id}/state
Update a light's on/off status and/or brightness. Send only the fields you want to change.

**Request**
```json
{
  "on": true,
  "brightness": 60
}
```

| Field | Type | Range | Notes |
|---|---|---|---|
| `on` | boolean | — | Turns the light on or off |
| `brightness` | integer | 0–100 | Setting `brightness` to 0 does **not** turn the light off; set `on: false` explicitly |

**Response `200 OK`**
```json
{
  "id": "light_001",
  "on": true,
  "brightness": 60,
  "updated_at": "2026-07-13T14:22:00Z"
}
```

---

## Errors

Standard HTTP status codes. Error body shape:

```json
{
  "error": {
    "code": "device_offline",
    "message": "Device light_002 is not reachable"
  }
}
```

| Status | Code | Meaning |
|---|---|---|
| 400 | `invalid_request` | Bad or missing field (e.g. brightness out of range) |
| 401 | `unauthorized` | Missing or expired token |
| 404 | `device_not_found` | No device with that ID on this account |
| 409 | `device_offline` | Device isn't reachable right now |
| 429 | `rate_limited` | Too many requests — back off and retry |
| 500 | `server_error` | Something went wrong on our end |

---

## Rate Limits

- 60 requests/minute per token for `GET` endpoints
- 20 requests/minute per token for `PATCH`/`POST` endpoints

Exceeding these returns `429 rate_limited` with a `Retry-After` header (seconds).

---

## Quick Example: Turn on a light at 50% brightness

```bash
curl -X PATCH https://api.yourapp.com/v1/devices/light_001/state \
  -H "Authorization: Bearer eyJhbGciOi..." \
  -H "Content-Type: application/json" \
  -d '{"on": true, "brightness": 50}'
```

---

## Notes for future expansion

Not in scope for v1, but worth knowing where they'd slot in later:
- **Color/color temperature** → would add `color` or `color_temp` fields to the state object
- **Scenes & schedules** → separate `/scenes` and `/schedules` resources
- **Grouping lights by room** → bulk `PATCH /rooms/{id}/state`
- **Push updates** → WebSocket or webhook endpoint instead of polling `GET /devices`
