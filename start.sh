#!/bin/bash
# Starts a simple python web server for the ocean simulation

echo "Starting Ocean Simulation..."
echo "Access the simulation at http://localhost:8080"
python3 -m http.server 8080
