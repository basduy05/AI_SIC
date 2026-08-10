#!/bin/bash
set -e

echo "=== Healthcare Multimodal Chatbot - Setup Environment ==="

if [ ! -f .env ]; then
    echo "Creating .env from .env.example..."
    cp .env.example .env
fi

echo "Environment initialized successfully!"
