# language: pt
Funcionalidade: Cadastro de paciente
  Como pessoa paciente
  Quero me cadastrar na plataforma Lacrei Saúde
  Para buscar e agendar consultas com profissionais de saúde

  Contexto:
    Dado que estou na página de cadastro

  Cenário: Cadastro completo com sucesso
    Quando preencho os dados obrigatórios de cadastro com um e-mail único
    E aceito os termos de uso 
    E política de privacidade
    E clico no botão cadastrar
    Então o cadastro deve ser concluído com sucesso

  Cenário: Tentativa de cadastro com senha fora do padrão
    Quando preencho os dados de cadastro com uma senha fraca
    Então devo visualizar uma mensagem indicando os requisitos de senha