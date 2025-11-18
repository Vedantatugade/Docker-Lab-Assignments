# Dockerfile
FROM python:3.11-slim

WORKDIR /app

# Install dependencies
RUN pip install flask redis

# Copy application code
COPY app.py .

# Expose Flask port
EXPOSE 5000

# Run the Flask app
CMD ["python", "app.py"]

