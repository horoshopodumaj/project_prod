describe('Пользователь заходит на страницу со списом статей', () => {
    beforeEach(() => {
        cy.login().then(() => {
            cy.visit(`articles`);
        });
    });
    afterEach(() => {
        cy.getByTestId('ArticlesPage.search').clear();
    });
    it('Успешно загрузились статьи', () => {
        cy.getByTestId('ArticleList').should('exist');
        cy.getByTestId('ArticleListItem').should('have.length.greaterThan', 3);
    });
    it('На стабах (фикстурах)', () => {
        cy.intercept('GET', '**/articles?*', {
            fixture: 'articles.json',
        });
        cy.getByTestId('ArticleList').should('exist');
        cy.getByTestId('ArticleListItem').should('have.length.greaterThan', 3);
    });
    it('Поиск пустой', () => {
        cy.getByTestId('ArticleList').should('exist');
        cy.getByTestId('ArticlesPage.search').clear().type('ddgfgfg');
        cy.getByTestId('ArticleListEmpty').should('exist');
    });
    it('Поиск статьи', () => {
        cy.getByTestId('ArticleList').should('exist');
        cy.getByTestId('ArticlesPage.search').clear().type('ruby');
        cy.getByTestId('ArticleListItem').should('have.length', 1);
    });

    it.skip('Ошибочный тест', () => {
        cy.getByTestId('ArticleList').should('exist');
        cy.getByTestId('ArticleListItem').should('have.length.greaterThan', 3);
        cy.get('tioi').should('exist');
    });
});
