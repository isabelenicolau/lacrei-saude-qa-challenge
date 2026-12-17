# language: pt
Funcionalidade: Busca de profissional de saúde
    Como pessoa paciente autenticada
    Quero buscar profissionais por especialidade
    Para visualizar perfis e iniciar o agendamento

    Contexto:
        Dado que estou autenticado na plataforma
    
    Cenário: Buscar profissional por especialidade com sucesso
        Quando pesquiso pela especialidade "Psicologia"
        Então devo visualizar a lista de profissionais disponíveis
        E deve exibir o nome do profissional
        E o botão "Agendar consulta"

    Cenário: Buscar com campo vazio profissionais disponíveis
        Quando realizo a busca com o campo vazio
        Então devo visualizar a lista de profissionais disponíveis
    
    Cenário: Busca sem resultados encontrados
        Quando pesquiso por um termo inexistente "EspecialidadeInexistente"
        Então devo visualizar um feedback informando que nenhum profissional foi encontrado

        