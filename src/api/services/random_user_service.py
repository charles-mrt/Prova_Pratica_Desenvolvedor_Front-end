import requests

# API pública Random User
RANDOMUSER_API_URL = "https://randomuser.me/api/"


def fetch_users():
    # Consulta a RandomUser API e retorna uma lista de usuários com 6 usuários.
    try:
        response = requests.get(
            RANDOMUSER_API_URL,
            params={"results": 6},  
            timeout=10,
        )
        response.raise_for_status()
        return response.json()["results"]


    # retorna lista vazia para não quebrar a renderização.
    except Exception as error:
        print(f"Erro API RandomUser: {error}")
        return []
