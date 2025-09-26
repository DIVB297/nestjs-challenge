#!/bin/bash

# NestJS Challenge - Stop Development Services

echo "🛑 Stopping NestJS Challenge Development Services"
echo "================================================="

# Read PIDs from files
if [ -f .auth_pid ]; then
    AUTH_PID=$(cat .auth_pid)
    if kill -0 $AUTH_PID 2>/dev/null; then
        echo "🔐 Stopping Authentication Service (PID: $AUTH_PID)..."
        kill $AUTH_PID
    fi
    rm .auth_pid
fi

if [ -f .gateway_pid ]; then
    GATEWAY_PID=$(cat .gateway_pid)
    if kill -0 $GATEWAY_PID 2>/dev/null; then
        echo "🚪 Stopping Gateway Service (PID: $GATEWAY_PID)..."
        kill $GATEWAY_PID
    fi
    rm .gateway_pid
fi

# Fallback: kill any node processes running our apps
pkill -f "nest start"

echo "✅ All services stopped!"
