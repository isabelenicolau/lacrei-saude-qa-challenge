# language: pt
Funcionalidade: Autenticação de paciente
    Como pessoa paciente cadastrada
    Quero fazer login na plataforma
    Para acessar a busca de profissionais e meu perfil

    Contexto:
        Dado que estou na página de login

    Cenário: Login com credenciais válidas
        Quando informo um e-mail e senha válidos
        E clico no botão "Entrar"
        Então devo ser redirecionado para a área logada

    Cenário: Login com credenciais inválidas
        Quando informo um e-mail ou senha inválidos
        E clico no botão "Entrar"
        Então devo visualizar uma mensagem de erro de autenticação
