import { Article } from "../../../src/entities/Article";
import { Comment } from "../../../src/entities/Comment";


const initialArticle = {
    "title": "TEST ARTICLE",
    "subtitle": "Что нового в JS за 2022 год?",
    "img": 
        "https://habrastorage.org/getpro/habr/post_images/"
        + "d49/8d3/817/d498d381796001c1acbb991bb52bc199.webp",
    "views": 5204,
    "createdAt": "26.02.2022",
    "userId": "1",
    "type": [
        "IT"
    ],
    "blocks": []
}

export const createArticle = (article?: Article)=> {
    cy.request({
        method: 'POST',
        url: `http://localhost:8000/articles`,
        headers: { Authorization: 'ihkj'},
        body: article ?? initialArticle
    
    }).then((resp)=> resp.body)
}

export const addComment = (text: string)=> {
    cy.getByTestId('AddCommentForm.Input').clear().type(text)
    cy.getByTestId('AddCommentForm.Button').click()
    cy.request({
        method: 'POST',
        url: `http://localhost:8000/comment`,
        headers: { Authorization: 'ihkj'},
        body: text
    
    }).then((resp)=> resp.body)
}

export const removeArticle = (articleId: string)=> {
    cy.request({
        method: 'DELETE',
        url: `http://localhost:8000/articles/${articleId}`,
        headers: { Authorization: 'ihkj'},
    })
}


declare global {
    // eslint-disable-next-line @typescript-eslint/no-namespace
    namespace Cypress {
        interface Chainable {
            createArticle(article?: Article): Chainable<Article>;
            removeArticle(articleId: string): Chainable<void>;
            addComment(text: string): Chainable<Comment>;
        }
    }
}