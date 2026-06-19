describe('TODOMvc App', () => {
  it('Verifica se app está abrindo', () => {
    cy.visit('')
  })

  it('Insere uma tarefa', () => {
    cy.visit(''); 

    cy.get('[data-cy=todo-input]')
      .type('Engenharia de Software{enter}');

    cy.get('[data-cy=todos-list]')
      .children()
      .should('have.length', 1) 
      .first()
      .should('have.text', 'Engenharia de Software'); 
  });

  it('Insere e deleta uma tarefa', () => {
    cy.visit('');

    cy.get('[data-cy=todo-input]')
      .type('Engenharia de Software{enter}');

    cy.get('[data-cy=todos-list]')
      .children()
      .should('have.length', 1);

    cy.get('[data-cy=todos-list] > li [data-cy=remove-todo-btn]')
      .invoke('show')
      .click();

    cy.get('[data-cy=todos-list]')
      .children()
      .should('have.length', 0);
  });

  it('Filtra tarefas completas e ativas', () => {
    cy.visit(''); 

    cy.get('[data-cy=todo-input]')
      .type('Atividade de ES{enter}')
      .type('Artigo de ES{enter}');

    cy.get('[data-cy=todos-list] > li [data-cy=toggle-todo-checkbox]')
      .first()
      .click();

    cy.get('[data-cy=filter-active-link')
      .click();
    cy.get('[data-cy=todos-list]')
      .children()
      .should('have.length', 1)
      .first()
      .should('have.text', 'Artigo de ES');

    cy.get('[data-cy=filter-completed-link')
      .click();
    cy.get('[data-cy=todos-list]')
      .children()
      .should('have.length', 1)
      .first()
      .should('have.text', 'Atividade de ES');

    cy.get('[data-cy=filter-all-link')
      .click();
    cy.get('[data-cy=todos-list]')
      .children()
      .should('have.length', 2);
  });

  // Caso de Teste 5: Verificar se é possível inserir múltiplas tarefas e a contagem da lista é atualizada corretamente.
it('Insere múltiplas tarefas', () => {
  cy.visit('');

  cy.get('[data-cy=todo-input]')
    .type('Tarefa 1{enter}')
    .type('Tarefa 2{enter}')
    .type('Tarefa 3{enter}');

  cy.get('[data-cy=todos-list]')
    .children()
    .should('have.length', 3);
});

// Caso de Teste 6: Verificar se é possível marcar todas as tarefas como concluídas e se o filtro "Completed" exibe todas elas.
it('Marca todas as tarefas como concluídas', () => {
  cy.visit('');

  cy.get('[data-cy=todo-input]')
    .type('Atividade de ES{enter}')
    .type('Artigo de ES{enter}');

  cy.get('[data-cy=todos-list] > li [data-cy=toggle-todo-checkbox]')
    .first()
    .click();

  cy.get('[data-cy=todos-list] > li [data-cy=toggle-todo-checkbox]')
    .last()
    .click();

  cy.get('[data-cy=filter-completed-link')
    .click();

  cy.get('[data-cy=todos-list]')
    .children()
    .should('have.length', 2);
});

// Caso de Teste 7: Verificar se ao deletar uma tarefa específica entre várias, as demais permanecem na lista.
it('Deleta uma tarefa específica entre várias', () => {
  cy.visit('');

  cy.get('[data-cy=todo-input]')
    .type('Tarefa A{enter}')
    .type('Tarefa B{enter}')
    .type('Tarefa C{enter}');

  cy.get('[data-cy=todos-list] > li [data-cy=remove-todo-btn]')
    .first()
    .invoke('show')
    .click();

  cy.get('[data-cy=todos-list]')
    .children()
    .should('have.length', 2);

  cy.get('[data-cy=todos-list]')
    .children()
    .first()
    .should('have.text', 'Tarefa B');
});

  
});