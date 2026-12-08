
export const updateProfile = (firstname: string, lastname: string) => { 
    cy.getByTestId("EditableProfileCardHeader.EditButton").click()
    cy.getByTestId("ProfileCard-firstname").clear().type(firstname)
    cy.getByTestId("ProfileCard-lastname").clear().type(lastname)
    cy.getByTestId("EditableProfileCardHeader.SaveButton").click()

}

export const resetProfile = (profileId: string)=> {
    cy.request({
        method: 'PUT',
        url: `http://localhost:8000/profile/${profileId}`,
        headers: { Authorization: 'ihkj'},
        body: {
            "id": "4",
            "first": "Пользователь",
            "lastname": "Тестовый",
            "age": 54,
            "currency": "RUB",
            "country": "Russia",
            "city": "Moscow",
            "username": "testuser",
            "avatar": "https://cdn-icons-png.flaticon.com/512/6596/6596121.png"
    
        }
    
    })
}


declare global {
    // eslint-disable-next-line @typescript-eslint/no-namespace
    namespace Cypress {
        interface Chainable {
            updateProfile(firstname: string, lastname: string): Chainable<void>;
            resetProfile(profileId: string): Chainable<void>;
        }
    }
}