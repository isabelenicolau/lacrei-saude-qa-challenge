# language: pt
Funcionalidade: Contatar profissional e agendar consulta
    Como pessoa paciente autenticada
    Quero confirmar meu número de celular na tela de agendamento
    Para prosseguir com o agendamento

    Contexto:
        Dado que estou autenticado na plataforma
        E acesso a tela "Contatar Profissional" de um profissional listado

    Cenário: Visualizar resumo do profissional na tela de agendamento
        Então devo visualizar os dados do profissional e o campo de número de celular
        E o botão "Confirmar" deve iniciar desabilitado

    Cenário: Validação de número de celular inválido
        Quando informo um número de celular incompleto "11999"
        E clico em "Enviar código"
        Então devo visualizar uma mensagem de validação de número de celular