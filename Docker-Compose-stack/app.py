from flask import Flask
import redis
import os

app = Flask(__name__)

# Connect to Redis
redis_host = os.getenv("REDIS_HOST", "redis-server")
redis_port = int(os.getenv("REDIS_PORT", 6379))
r = redis.Redis(host=redis_host, port=redis_port, decode_responses=True)

@app.route('/')
def counter():
    try:
        count = r.incr('counter')  # increment counter in Redis
        return f"Page visited {count} times."
    except Exception as e:
        return f"Error connecting to Redis: {e}"

if __name__ == "__main__":
    # Enable debug mode for hot reload if needed
    app.run(host='0.0.0.0', port=5000, debug=True)

