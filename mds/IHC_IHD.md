# Mapeamento de Conceitos IHC/IHD e Justificativas de Design
**Documento de Suporte à Tabela de Rastreabilidade**

---

## 1. Estratégias de Engenharia de IHC e Acessibilidade

### Redução de Carga Cognitiva (Foco: Dona Lurdes)
* **Decisão de Interface:** O fluxo de busca por pontos de descarte será estritamente linear (Passo 1: Onde você está? -> Passo 2: Onde levar). Não haverá menus suspensos aninhados ou mapas repletos de pop-ups flutuantes.
* **Fundamentação Teórica:** Usuários leigos e idosos perdem o senso de localização na interface quando expostos a múltiplas camadas de informação simultâneas (Heurística de Carga Cognitiva de Sweller / Princípios de Nielsen).

### Acessibilidade (WCAG)
* **Decisão de Interface:** Uso de fontes com tamanho mínimo de 18px nas telas principais, contraste de cor padrão AAA entre os textos e o fundo, e integração de uma API de Text-to-Speech (leitura de tela por voz) para os endereços dos ecopontos.
* **Fundamentação Teórica:** Atendimento aos requisitos legais e éticos de inclusão digital de idosos ou PcDs visuais leves, garantindo autonomia na interação.

---

## 2. Princípios de Interação Humano-Dados (IHD)

### Transparência e Explicabilidade dos Dados (Foco: Carlos e Mariana)
* **Decisão de Interface:** Os gráficos do Dashboard não usarão nomenclaturas químicas ou jargões estatísticos complexos (ex: em vez de exibir tabelas com "Poluentes: Pb, Cd, Hg em mg/kg", o sistema exibirá "Substâncias Tóxicas Evitadas: Equivalente a X baterias de carro").
* **Fundamentação Teórica:** A Interação Humano-Dados determina que para usuários leigos a utilidade do dado está associada à sua capacidade de interpretação imediata. Transformar métricas brutas em analogias do cotidiano gera engajamento e tomada de decisão consciente.

### Metáfora Visual de Indicadores
* **Decisão de Interface:** Uso de cores semafóricas (Verde = Seguro/Ponto Aberto, Vermelho = Perigo/Ponto Fechado ou Mistura Incorreta).
* **Fundamentação Teórica:** Utilização de modelos mentais universais pré-estabelecidos no mundo físico para acelerar a curva de aprendizado da interface.

---

## 3. Rascunho da Tabela de Rastreabilidade (Para a Apresentação Final)

| Componente/Decisão de Design | Persona Alvo | Conceito de IHC/IHD Aplicado | Justificativa Teórica |
| :--- | :--- | :--- | :--- |
| Busca por Comando de Voz | Dona Lurdes | Acessibilidade / Flexibilidade de Uso | Reduz a barreira do teclado digital para usuários da terceira idade com tremores ou dificuldades de visão. |
| Dashboard com Analogias (ex: Litros de água limpa) | Mariana | Interação Humano-Dados / Explicabilidade | Transforma dados estatísticos abstratos em impacto social/ambiental tangível para o usuário leigo. |
| Filtro de Horário "Aberto após as 16h" | Carlos | Usabilidade / Eficiência de Uso | Adequa o sistema ao contexto real e à rotina de tempo do usuário, evitando frustração (ir a um ponto fechado). |