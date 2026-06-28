# Contexto Inicial e Definição do Problema (Lean UX)
**Tema:** Preservação Ambiental — Descarte Inteligente de Lixo Eletrônico
**Disciplina:** Interação Humano-Computador (IHC) e Interação Humano-Dados (IHD)

---

## 1. Definição do Problema e do Contexto

O avanço tecnológico acelerado gera um volume cada vez maior de Resíduos de Equipamentos Eletroeletrônicos (REEE). No entanto, a população geral (usuários leigos) enfrenta severas barreiras para realizar o descarte correto desses materiais. O problema central divide-se em três pilares interconectados sob a ótica de IHC/IHD:

1. **Invisibilidade dos Dados:** Dados sobre os riscos químicos do lixo eletrônico e a localização de ecopontos estão espalhados em editais governamentais ou PDFs técnicos inacessíveis ao cidadão comum.
2. **Carga Cognitiva Elevada:** Os processos atuais de busca exigem que o usuário entenda termos técnicos (ex: "resíduos de classe I", "logística reversa de baterias de íon-lítio") para descobrir onde descartar uma simples pilha.
3. **Falta de Feedback de Impacto:** O cidadão não vê o resultado prático do seu esforço de reciclagem, o que desestimula a mudança persistente de comportamento.

---

## 2. Visão Geral da Solução Proposta

Desenvolver uma plataforma digital interativa e responsiva focada na **Logística Reversa Facilitada de Lixo Eletrônico**. A solução atuará como uma camada de tradução entre bancos de dados ambientais complexos e a rotina do usuário leigo.

### Matriz de Objetivos da Interface:
* **Traduzir:** Transformar métricas brutas de poluição em analogias visuais cotidianas (IHD).
* **Localizar:** Simplificar a busca por pontos de coleta através de caminhos lineares e comandos inclusivos (IHC).
* **Engajar:** Mostrar graficamente o impacto positivo acumulado pela comunidade de forma transparente.

---

## 3. Declaração de Hipóteses (Lean UX)

Com base no comportamento das nossas personas (Dona Lurdes, Carlos e Mariana), formulamos as seguintes hipóteses de negócio e design que guiarão o desenvolvimento do nosso protótipo:

* **Hipótese 1 (Acessibilidade/Inclusão):**  
  *Acreditamos que* simplificar a identificação de lixo eletrônico através de um catálogo 100% visual e busca por comando de voz *fará com que* usuários idosos ou com baixa literacia digital (como a Dona Lurdes) parem de descartar pilhas e baterias no lixo orgânico da cozinha. *Saberemos que isso foi bem-sucedido quando* o teste de usabilidade demonstrar que esse perfil consegue localizar um ponto de descarte em menos de 3 cliques sem ajuda externa.

* **Hipótese 2 (Eficiência/Contexto):**  
  *Acreditamos que* disponibilizar filtros de busca preditivos baseados na rotina do usuário (ex: "pontos abertos após o horário comercial") *fará com que* jovens profissionais atrefegados (como o Carlos) realizem o descarte correto em vez de misturar eletrônicos com recicláveis comuns por falta de tempo.

* **Hipótese 3 (Transparência/IHD):**  
  *Acreditamos que* expor dados estatísticos de reciclagem da cidade por meio de analogias de impacto ambiental (ex: "X quilos reciclados = Y litros de água poupados") *fará com que* usuários engajados (como a Mariana) sintam-se motivados a atuar como agentes multiplicadores do sistema na comunidade.

---

## 4. Requisitos Teóricos Obrigatórios Aplicados (IHC/IHD)

Para que a solução atenda aos critérios de avaliação, a interface implementará nativamente:
* **Princípio da Correspondência com o Mundo Real:** Uso de termos do cotidiano do usuário leigo, abolindo jargões técnicos da engenharia ambiental ou da computação.
* **Redução de Carga Cognitiva:** Design minimalista focado em uma tarefa por vez, evitando sobrecarga de informações textuais na tela.
* **Explicabilidade dos Dados:** Dashboards projetados sob a teoria de Interação Humano-Dados, onde o dado bruto é lapidado para gerar compreensão imediata e apoiar a tomada de decisão.