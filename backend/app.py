from flask import Flask, jsonify, request
from flask_cors import CORS

try:
    import mysql.connector
except ImportError:  # pragma: no cover - optional dependency for local development
    mysql.connector = None

app = Flask(__name__)
CORS(app)

DB = None
USERS = [
    {"nombre": "Prueba", "correo": "prueba@smartgov.com", "password": "123456"},
]


def get_db():
    global DB

    if mysql.connector is None:
        return None

    try:
        if DB is None or not DB.is_connected():
            DB = mysql.connector.connect(
                host="localhost",
                user="root",
                password="",
                database="yau_smartgov",
            )
        return DB
    except Exception:
        return None


@app.route("/")
def home():
    return jsonify({"mensaje": "API funcionando", "fallback": mysql.connector is None})


@app.route("/registro", methods=["POST"])
def registro():
    data = request.get_json(silent=True) or {}

    nombre = (data.get("nombre") or "").strip()
    correo = (data.get("correo") or "").strip().lower()
    password = data.get("password") or ""

    if not nombre or not correo or not password:
        return jsonify({"success": False, "mensaje": "Completa todos los campos."}), 400

    conn = get_db()

    if conn is not None:
        cursor = conn.cursor()
        cursor.execute("SELECT 1 FROM usuarios WHERE correo=%s", (correo,))
        if cursor.fetchone():
            cursor.close()
            return jsonify({"success": False, "mensaje": "El correo ya está registrado."}), 400

        cursor.execute(
            "INSERT INTO usuarios(nombre, correo, password) VALUES(%s, %s, %s)",
            (nombre, correo, password),
        )
        conn.commit()
        cursor.close()
    else:
        if any(user["correo"] == correo for user in USERS):
            return jsonify({"success": False, "mensaje": "El correo ya está registrado."}), 400

        USERS.append({"nombre": nombre, "correo": correo, "password": password})

    return jsonify({"success": True, "mensaje": "Usuario registrado"})


@app.route("/login", methods=["POST"])
def login():
    data = request.get_json(silent=True) or {}

    correo = (data.get("correo") or "").strip().lower()
    password = data.get("password") or ""

    if not correo or not password:
        return jsonify({"success": False, "mensaje": "Correo y contraseña requeridos."}), 400

    conn = get_db()

    user = None

    if conn is not None:
        try:
            cursor = conn.cursor(dictionary=True)
            cursor.execute("SELECT nombre, correo, password FROM usuarios WHERE correo=%s LIMIT 1", (correo,))
            user = cursor.fetchone()
            cursor.close()
        except Exception:
            user = None

    if user is None:
        user = next((item for item in USERS if item["correo"] == correo), None)

    if user and user.get("password") == password:
        return jsonify(
            {
                "success": True,
                "mensaje": "Inicio de sesión exitoso",
                "usuario": {"nombre": user.get("nombre"), "correo": user.get("correo")},
            }
        )

    return jsonify({"success": False, "mensaje": "Correo o contraseña incorrectos."}), 401


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)