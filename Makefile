.PHONY: test lint up down

test:
	cd server && python manage.py test

lint:
	cd client && npm run lint

up:
	docker compose up -d --build

down:
	docker compose down
