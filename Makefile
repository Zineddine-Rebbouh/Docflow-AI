.PHONY: install test lint format typecheck eval run worker up down

install:
	python -m pip install -e ".[dev]"

test:
	python -m pytest

lint:
	ruff check .

format:
	ruff format .

typecheck:
	mypy

eval:
	python ml/datagen/generate.py
	python -m ml.evaluation.benchmark

run:
	uvicorn docuflow.api.app:app --reload

worker:
	python -m docuflow.worker.main

up:
	docker compose -f deploy/compose/docker-compose.yml up --build

down:
	docker compose -f deploy/compose/docker-compose.yml down
