.PHONY: help setup dev down build test seed clean

help:
	@echo "Healthcare Multimodal Chatbot - Command Shortcuts"
	@echo "  make setup     : Initial local setup (create .env, setup python/node environment)"
	@echo "  make dev       : Start all services in development mode using Docker Compose"
	@echo "  make down      : Stop all running containers"
	@echo "  make build     : Rebuild all docker images"
	@echo "  make test      : Run tests across backend and ai_engine"
	@echo "  make seed      : Run initial database seeding scripts"
	@echo "  make clean     : Remove temporary build files and python caches"

setup:
	@cp -n .env.example .env || true
	@chmod +x scripts/setup_env.sh
	@./scripts/setup_env.sh

dev:
	docker-compose up --build

down:
	docker-compose down

build:
	docker-compose build --no-cache

test:
	@echo "Running Backend Unit Tests..."
	cd apps/backend && pytest
	@echo "Running AI Engine Unit Tests..."
	cd apps/ai_engine && pytest

seed:
	python3 scripts/init_db.py
	python3 scripts/seed_data.py

clean:
	find . -type d -name "__pycache__" -exec rm -rf {} +
	find . -type f -name "*.pyc" -delete
