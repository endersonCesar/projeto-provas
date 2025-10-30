#!/bin/bash


echo " Iniciando ambiente de desenvolvimento..."


if ! command -v docker &> /dev/null; then
    echo " Docker não está instalado. Por favor, instale o Docker primeiro."
    exit 1
fi


if ! command -v docker-compose &> /dev/null; then
    echo " Docker Compose não está instalado. Por favor, instale o Docker Compose primeiro."
    exit 1
fi

echo " Parando containers existentes..."
docker-compose down


echo " Construindo e iniciando os serviços..."
docker-compose up --build -d


echo " Aguardando serviços iniciarem..."
sleep 10


echo " Status dos containers:"
docker-compose ps

echo ""
echo " Ambiente iniciado com sucesso!"
echo " Frontend: http://localhost"
echo " API: http://localhost:3033"
echo ""
echo "Para parar o ambiente, execute: docker-compose down"
echo "Para ver logs: docker-compose logs -f"