.PHONY: help up down restart logs build ps clean \
        shell-backend shell-frontend \
        db-migrate db-generate db-studio db-reset \
        test-backend

help:
	@echo ""
	@echo "  Commandes disponibles :"
	@echo ""
	@echo "  make up              Démarrer tous les services"
	@echo "  make down            Arrêter tous les services"
	@echo "  make restart         Redémarrer tous les services"
	@echo "  make logs            Suivre les logs en temps réel"
	@echo "  make build           Reconstruire les images Docker"
	@echo "  make ps              Afficher les services en cours"
	@echo "  make clean           Arrêter et supprimer les volumes"
	@echo ""
	@echo "  make shell-backend   Ouvrir un shell dans le backend"
	@echo "  make shell-frontend  Ouvrir un shell dans le frontend"
	@echo ""
	@echo "  make db-migrate      Exécuter les migrations Prisma"
	@echo "  make db-generate     Régénérer le client Prisma"
	@echo "  make db-studio       Ouvrir Prisma Studio"
	@echo "  make db-reset        Réinitialiser la base de données"
	@echo ""
	@echo "  make test-backend    Lancer les tests backend"
	@echo ""

up:
	docker compose up -d

down:
	docker compose down

restart:
	docker compose restart

logs:
	docker compose logs -f

build:
	docker compose build --no-cache

ps:
	docker compose ps

clean:
	docker compose down -v

shell-backend:
	docker compose exec backend sh

shell-frontend:
	docker compose exec frontend sh

db-migrate:
	docker compose exec backend npx prisma migrate dev

db-generate:
	docker compose exec backend npx prisma generate

db-studio:
	docker compose exec backend npx prisma studio --browser none

db-reset:
	docker compose exec backend npx prisma migrate reset

test-backend:
	docker compose exec backend npm test
