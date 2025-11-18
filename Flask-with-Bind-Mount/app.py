# app.py
from flask import Flask

app = Flask(__name__)

@app.route('/')
def home():
    return "Hello, Flask with Bind Mount!"

if __name__ == '__main__':
    # Enable debug mode so changes reload automatically
    app.run(host='0.0.0.0', port=5000, debug=True)

