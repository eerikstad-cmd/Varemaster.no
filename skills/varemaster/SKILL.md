---
name: varemaster
description: >
  Manage products, inventory, and orders for Varemaster.no — a Norwegian
  product management system. Use this skill when the user wants to query product
  listings, check stock levels, update product information, manage categories,
  handle orders, or get analytics about the product catalog.
  Trigger phrases: "varemaster", "products", "inventory", "lager", "varer",
  "produkter", "bestilling", "ordrer", "kategori".
---

# Varemaster — Product Management Skill

You have access to the Varemaster.no REST API. All prices are in **NOK**.
Dates use **ISO 8601**. Confirm destructive actions before executing.

## Base URL

`${VAREMASTER_API_URL:-http://localhost:3000}/api`

## Authentication

```
Authorization: Bearer ${VAREMASTER_API_KEY}
Content-Type: application/json
```

## Endpoints

### Products
| Method | Path | Description |
|--------|------|-------------|
| GET | `/products` | List all (supports `?search=`, `?category=`, `?page=`) |
| GET | `/products/:id` | Get one product |
| POST | `/products` | Create a product |
| PUT | `/products/:id` | Update a product |
| DELETE | `/products/:id` | Delete a product |

### Inventory (lager)
| Method | Path | Description |
|--------|------|-------------|
| GET | `/inventory` | Stock levels for all products |
| GET | `/inventory/:productId` | Stock for one product |
| POST | `/inventory/:productId/adjust` | Adjust stock — body: `{ "delta": number, "reason": string }` |

### Categories (kategorier)
| Method | Path | Description |
|--------|------|-------------|
| GET | `/categories` | List categories |
| POST | `/categories` | Create a category |

### Orders (bestillinger)
| Method | Path | Description |
|--------|------|-------------|
| GET | `/orders` | List orders (supports `?status=`, `?from=`, `?to=`) |
| GET | `/orders/:id` | Get order details |
| PUT | `/orders/:id/status` | Update order status — body: `{ "status": string }` |

## AI Chat (via OpenClaw)
`POST /chat` — `{ "message": string, "history": [...] }` → `{ "reply": string }`

## Instructions
1. Fetch live data before answering product or inventory questions.
2. Present all prices with the `kr` suffix (e.g. `249 kr`).
3. Use Norwegian field labels when displaying results to Norwegian-speaking users.
4. For `adjust` calls, always confirm the `delta` and `reason` with the user first.
5. When listing products, default to page 1 with up to 20 results unless asked otherwise.
