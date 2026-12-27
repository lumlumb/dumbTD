from functools import lru_cache

from flask import Flask, Response

from game.page import build

app = Flask(__name__, static_folder="static", static_url_path="/static")
page = lru_cache(build)  # built once; a change to game/ or web/ shows after a restart


@app.get("/")
def index():
    return Response(build() if app.debug else page(), mimetype="text/html")


if __name__ == "__main__":
    app.run(debug=True)
