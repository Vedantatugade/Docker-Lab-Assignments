# Dockerfile
FROM python:3.11-slim

WORKDIR /app

# Install Flask
RUN pip install flask

# Copy requirements (optional) and install
# COPY requirements.txt .
# RUN pip install -r requirements.txt

# Expose port
EXPOSE 5000

# Run the app
CMD ["python", "app.py"]

