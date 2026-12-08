
let articleId = '';
describe('Пользователь заходит на страницу статьи', () => {
    beforeEach(()=> {
        cy.login()
        cy.createArticle().then((article)=> {
            articleId= article.id;
            cy.visit(`articles/${articleId}`);
        })
        
    })
    afterEach(()=> {
        cy.removeArticle(articleId)
    })
    it('Статья открылась', () => {
        cy.getByTestId('ArticleDetails.Info').should('exist')
    })
    it('Подгрузились рекомендации', () => {
        cy.getByTestId('ArticleRecommendationsList').should('exist')
    })
    it('И ставит оценку', () => {
        cy.getByTestId('ArticleDetails.Info').should('exist')
        cy.getByTestId('RatingCard').scrollIntoView()
        cy.setRate(5, 'feedback')
        cy.get(`[data-selected="true"]`).should('have.length', 5)
        
    })
})