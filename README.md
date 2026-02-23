# Smart IoT Health Monitoring System

A complete IoT health monitoring system using ESP32, Flask, MySQL, and Chart.js for real-time data visualization.

## Tech Stack

- **ESP32**: Sends sensor data via HTTP POST
- **Python Flask**: Backend API server
- **MySQL**: Database for storing health data
- **HTML/CSS/Chart.js**: Frontend dashboard with real-time charts

## Project Structure

```
health_monitoring/
│
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── config.py             # Database and app configuration
├── esp32_example.ino     # ESP32 Arduino code example
├── database.sql          # MySQL database setup
├── templates/
│   └── dashboard.html    # Dashboard HTML template
└── static/
    ├── css/
    │   └── style.css     # Dashboard styles
    └── js/
        └── charts.js     # Chart.js implementation
```

## Prerequisites

1. **Python 3.8+** installed on Windows
2. **MySQL Server** installed and running
3. **VS Code** with Python extension
4. **Arduino IDE** (for ESP32 programming)
5. **ESP32 board** with sensors (optional for testing)

## Setup Instructions

### 1. Database Setup

1. Start MySQL Server
2. Open MySQL Command Line Client or MySQL Workbench
3. Run the SQL script to create database and table:

```sql
-- Copy and paste the contents of database.sql
```

Or from command line:

```bash
mysql -u root -p < database.sql
```

### 2. Python Environment Setup

1. Open the project in VS Code
2. Open integrated terminal (Ctrl + `)
3. Create virtual environment:

```bash
python -m venv venv
```

4. Activate virtual environment:

```bash
venv\Scripts\activate
```

5. Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Configuration

1. Edit `config.py` and update database credentials:

```python
DB_HOST = 'localhost'
DB_USER = 'root'  # Your MySQL username
DB_PASSWORD = 'your_password'  # Your MySQL password
DB_NAME = 'health_monitoring'
```

### 4. Run the Flask Application

```bash
python app.py
```

The server will start on `http://localhost:5000`

### 5. Access the Dashboard

Open your browser and go to: `http://localhost:5000/dashboard`

## ESP32 Setup (Optional)

1. Install Arduino IDE
2. Install ESP32 board support in Arduino IDE
3. Open `esp32_example.ino`
4. Update WiFi credentials and server IP:

```cpp
const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";
const char* serverUrl = "http://YOUR_SERVER_IP:5000/api/data";
```

5. Connect sensors to ESP32 pins (adjust pin numbers if needed)
6. Upload the code to ESP32
7. Monitor serial output for data transmission

## API Endpoints

- `POST /api/data`: Receive sensor data from ESP32
- `GET /api/data`: Retrieve last 50 records (JSON)
- `GET /dashboard`: Dashboard page with charts

## Testing Without ESP32

You can test the system by sending POST requests manually:

```bash
curl -X POST http://localhost:5000/api/data \
  -H "Content-Type: application/json" \
  -d '{"heart_rate": 72.5, "temperature": 36.8, "spo2": 98.2}'
```

## Troubleshooting

1. **Database connection error**: Check MySQL is running and credentials are correct
2. **Port 5000 already in use**: Change port in `app.py`
3. **ESP32 not connecting**: Check WiFi credentials and server IP
4. **Charts not updating**: Check browser console for JavaScript errors

## Security Notes

- This is a development setup. For production:
  - Use environment variables for sensitive data
  - Implement authentication
  - Use HTTPS
  - Validate input data more thoroughly
  - Add rate limiting

## License

This project is for educational purposes.