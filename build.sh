#!/bin/bash
# Build script for Nivesh Sathi Docker deployment

echo "🚀 Building Nivesh Sathi Docker Image..."

# Build the Docker image
docker build -t nivesh-sathi:latest .

if [ $? -eq 0 ]; then
    echo "✅ Docker image built successfully!"
    echo ""
    echo "To run the container:"
    echo "docker run -p 8080:80 nivesh-sathi:latest"
    echo ""
    echo "Or use Docker Compose:"
    echo "docker-compose up -d"
    echo ""
    echo "Access the application at: http://localhost:8080"
else
    echo "❌ Docker build failed!"
    exit 1
fi
