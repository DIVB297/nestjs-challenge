#!/bin/bash

# NestJS Challenge - Development Startup Script

echo "🚀 Starting NestJS Challenge Development Environment"
echo "=================================================="

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null; then
    echo "⚠️  MongoDB is not running. Please start MongoDB first:"
    echo "   brew services start mongodb-community"
    echo "   or docker run -d -p 27017:27017 mongo:7"
    exit 1
fi

# Build the project first
echo "🔨 Building project..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed. Please fix the errors and try again."
    exit 1
fi

echo "✅ Build successful!"

# Create logs directory
mkdir -p logs

# Start Authentication Service in background
echo "🔐 Starting Authentication Service on port 3001..."
npm run start:auth > logs/auth-service.log 2>&1 &
AUTH_PID=$!

# Wait a moment for auth service to start
sleep 3

# Start Gateway Service in background
echo "🚪 Starting Gateway Service on port 3000..."
npm run start:gateway > logs/gateway.log 2>&1 &
GATEWAY_PID=$!

# Wait a moment for gateway to start
sleep 3

echo ""
echo "✅ Services started successfully!"
echo ""
echo "🔗 Available endpoints:"
echo "   Gateway API: http://localhost:3000"
echo "   Swagger Docs: http://localhost:3000/api"
echo "   Health Check: http://localhost:3000/health"
echo ""
echo "📋 Process IDs:"
echo "   Authentication Service: $AUTH_PID"
echo "   Gateway Service: $GATEWAY_PID"
echo ""
echo "📁 Logs are available in:"
echo "   Authentication: logs/auth-service.log"
echo "   Gateway: logs/gateway.log"
echo ""
echo "🛑 To stop services, run:"
echo "   kill $AUTH_PID $GATEWAY_PID"
echo "   or use: npm run stop-dev"
echo ""
echo "🎉 Ready for development!"

# Save PIDs for later cleanup
echo "$AUTH_PID" > .auth_pid
echo "$GATEWAY_PID" > .gateway_pid
