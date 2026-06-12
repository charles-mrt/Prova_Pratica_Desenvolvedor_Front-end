# TechFlow — Prova Prática Front-end

Projeto desenvolvido para a prova técnica de **Inteligência Artificial: Front-end**.

## Como rodar

```bash
cd src
python app.py
```

Acesse: http://127.0.0.1:5000

---

## Parte 1 — Interface (HTML, CSS, JavaScript)

- Header com logo e menu de navegação responsivo
- Seção principal (hero) com título, parágrafo e imagem
- Formulário de contato (nome, e-mail, mensagem e botão de envio)
- Footer com links de redes sociais
- Layout responsivo e HTML semântico

## Parte 2 — API RESTful (Python + Flask)

- Aplicação Flask em `app.py`
- Consumo da [Random User API](https://randomuser.me/api/) em `api/services/random_user_service.py`
- Seção de usuários na página com **nome**, **e-mail** e **foto de perfil**

## Parte 3 — Design (opcional)

- Mockup no Figma: _([clique aqui](https://www.figma.com/proto/Ltnxjl35Vbj7yLTl2GlcEz/UI-techflow---inteligencia-artifical-frontend-IPM?node-id=3022-968&t=SGv1AfNrk0dx2Cts-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1))_

---

## Estrutura do projeto

```
src/
├── app.py                  # Flask
├── api/services/           # Integração com RandomUser API
├── templates/              # HTML (Jinja)
└── static/                 # CSS, JS e imagens
```

## Tecnologias

HTML · CSS · JavaScript · Python · Flask
