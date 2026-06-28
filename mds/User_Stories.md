# Especificação de Requisitos e Histórias de Usuário (SPEC-Driven)
**Tema:** Preservação Ambiental — Descarte de Lixo Eletrônico
**Contexto:** Solução interativa para apresentação de dados de descarte a usuários leigos.

---

## 1. Persona 1: Dona Lurdes Aparecida (70 anos)
* **Perfil:** Aposentada, baixíssima literacia digital, costuma misturar resíduos eletrônicos com lixo comum por falta de instrução clara.

### US01 — Busca Simplificada de Pontos de Coleta
* **Como** uma cidadã idosa com dificuldades em usar a internet,
* **Quero** encontrar o ponto de coleta de lixo eletrônico mais próximo usando apenas o meu bairro ou um comando de voz simples,
* **Para que** eu não precise navegar por páginas complexas de texto.
* **Critérios de Aceite:**
    * O sistema deve possuir um campo de busca proeminente aceitando apenas o nome do bairro.
    * Deve haver um botão de microfone (Acessibilidade) para entrada por voz.
    * O resultado deve exibir o endereço de forma textual simples e estática, sem exigir interações complexas com mapas em pinos pequenos.

### US02 — Catálogo Visual de Resíduos
* **Como** uma pessoa que não sabe distinguir os tipos de resíduos perigosos,
* **Quero** ver ilustrações ou fotos claras de objetos do dia a dia (pilhas, carregadores, eletrodomésticos),
* **Para que** eu entenda visualmente o que não devo jogar no lixo comum.
* **Critérios de Aceite:**
    * Exibição de um menu em grade (Grid) contendo ícones realistas/fotos dos eletrônicos mais comuns.
    * Linguagem 100% leiga (ex: usar "Bateria de celular" em vez de "Íon de Lítio").

---

## 2. Persona 2: Carlos Almeida (26 anos)
* **Perfil:** Designer, rotina corporativa rígida (8h às 16h), separa o lixo básico, mas comete o erro de enviar eletrônicos junto com recicláveis comuns.

### US03 — Filtro por Horário de Funcionamento
* **Como** um jovem que trabalha em horário comercial,
* **Quero** visualizar um mapa ou cronograma com os horários de funcionamento dos locais de coleta,
* **Para que** eu possa planejar o descarte correto logo após o término do meu expediente às 16h.
* **Critérios de Aceite:**
    * O mapa interativo deve conter um filtro "Aberto agora" ou "Aberto após as 16h".
    * A interface deve destacar visualmente o horário de fechamento do ecoponto.

### US04 — Alerta de Contaminação Cruzada
* **Como** alguém que já separa o lixo de forma cuidadosa,
* **Quero** entender de forma rápida a diferença de destinação entre o plástico/vidro comum e o lixo eletrônico,
* **Para que** eu pare de misturá-los.
* **Critérios de Aceite:**
    * Seção informativa curta comparando o ciclo de vida do plástico vs. eletrônico.
    * Uso de elementos visuais de contraste para enfatizar o perigo de misturar os materiais.

---

## 3. Persona 3: Mariana Silva (16 anos)
* **Perfil:** Estudante de ciências biológicas, altamente engajada, gerencia a reciclagem detalhada de uma casa com 5 pessoas.

### US05 — Dashboard de Impacto Ecológico (IHD)
* **Como** uma estudante engajada em biologia e preservação ambiental,
* **Quero** acessar um dashboard interativo com gráficos transparentes sobre o volume de resíduos eletrônicos coletados e reciclados na minha cidade,
* **Para que** eu possa acompanhar o impacto ecológico positivo das ações da comunidade.
* **Critérios de Aceite:**
    * A tela deve puxar dados reais/simulados da região em gráficos de barras de fácil interpretação.
    * Deve incluir um indicador de conversão (ex: "X kg de lixo reciclado = Y litros de água poupados").

### US06 — Compartilhamento de Guias de Conscientização
* **Como** a pessoa responsável por gerenciar o lixo em uma casa grande,
* **Quero** gerar informativos rápidos ou dicas compartilháveis sobre a reciclagem correta de eletrônicos,
* **Para que** eu possa conscientizar meus familiares e amigos da escola.
* **Critérios de Aceite:**
    * Botão "Compartilhar dica" que copia um texto limpo ou gera um link rápido para WhatsApp/redes sociais.