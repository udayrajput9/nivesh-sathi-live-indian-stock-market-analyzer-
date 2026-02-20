#!/bin/bash
# Deployment script for various cloud platforms

echo "🌐 Nivesh Sathi Deployment Script"
echo "=================================="

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Build the image
echo "📦 Building Docker image..."
docker build -t nivesh-sathi:latest .

if [ $? -ne 0 ]; then
    echo "❌ Docker build failed!"
    exit 1
fi

echo "✅ Docker image built successfully!"

# Ask user for deployment target
echo ""
echo "Select deployment target:"
echo "1) Local (Docker)"
echo "2) Google Cloud Run"
echo "3) AWS ECS"
echo "4) Digital Ocean"
echo "5) Azure Container Instances"
echo ""

read -p "Enter your choice (1-5): " choice

case $choice in
    1)
        echo "🖥️  Starting local deployment..."
        docker run -d -p 8080:80 --name nivesh-sathi nivesh-sathi:latest
        echo "✅ Application is running at http://localhost:8080"
        ;;
    2)
        echo "☁️  Google Cloud Run deployment"
        read -p "Enter your GCP Project ID: " project_id

        # Tag and push to GCR
        docker tag nivesh-sathi:latest gcr.io/$project_id/nivesh-sathi:latest
        docker push gcr.io/$project_id/nivesh-sathi:latest

        # Deploy to Cloud Run
        gcloud run deploy nivesh-sathi \
            --image gcr.io/$project_id/nivesh-sathi:latest \
            --platform managed \
            --region us-central1 \
            --allow-unauthenticated \
            --port 80
        ;;
    3)
        echo "🌊 AWS ECS deployment instructions:"
        echo "1. Push image to ECR:"
        echo "   aws ecr create-repository --repository-name nivesh-sathi"
        echo "   docker tag nivesh-sathi:latest YOUR_ECR_URL/nivesh-sathi:latest"
        echo "   docker push YOUR_ECR_URL/nivesh-sathi:latest"
        echo "2. Create ECS task definition and service using AWS Console or CLI"
        ;;
    4)
        echo "🌊 Digital Ocean App Platform deployment:"
        echo "1. Push your code to GitHub"
        echo "2. Connect your repository to Digital Ocean App Platform"
        echo "3. Use the provided Dockerfile for automatic deployment"
        ;;
    5)
        echo "☁️  Azure Container Instances deployment:"
        echo "az container create \"
        echo "  --resource-group myResourceGroup \"
        echo "  --name nivesh-sathi \"
        echo "  --image nivesh-sathi:latest \"
        echo "  --dns-name-label nivesh-sathi-app \"
        echo "  --ports 80"
        ;;
    *)
        echo "❌ Invalid choice"
        exit 1
        ;;
esac

echo ""
echo "🎉 Deployment script completed!"
