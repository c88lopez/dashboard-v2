.PHONY: build up down logs dev dev-down dev-logs clean image-size

# Production
build:
	docker compose build

up:
	docker compose up --build -d

down:
	docker compose down

logs:
	docker compose logs -f

# Development
dev:
	docker compose -f docker-compose.dev.yml up --build -d

dev-down:
	docker compose -f docker-compose.dev.yml down

dev-logs:
	docker compose -f docker-compose.dev.yml logs -f

# Utilities
clean:
	docker compose down --rmi local --volumes
	docker compose -f docker-compose.dev.yml down --rmi local --volumes

image-size:
	docker images dashboard-v2-dashboard
