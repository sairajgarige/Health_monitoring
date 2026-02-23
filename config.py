# config.py
# Configuration file for database and other settings

import os

# Database configuration
DB_HOST = os.getenv('DB_HOST', 'localhost')
DB_USER = os.getenv('DB_USER', 'root')
DB_PASSWORD = os.getenv('DB_PASSWORD', 'your_password')
DB_NAME = os.getenv('DB_NAME', 'health_monitoring')

# Flask configuration
SECRET_KEY = os.getenv('SECRET_KEY', 'your_secret_key')
DEBUG = os.getenv('DEBUG', True)