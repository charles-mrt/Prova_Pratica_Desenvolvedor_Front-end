from flask import Flask, render_template

from api.services.random_user_service import fetch_users

# Instância principal da aplicação Flask
app = Flask(__name__)


@app.route("/")
def home():
    # Busca usuários da API externa e repassa ao template da página inicial
    return render_template("index.html", users=fetch_users())


# Usei essa forma de execução (python app.py) porque tive um problema para rodar o Flask
if __name__ == "__main__":
    app.run(debug=True)