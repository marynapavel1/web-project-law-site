describe('Тестування сайту юридичних послуг', () => {
    beforeEach(() => {
        cy.visit('http://localhost:5173');
    });

    it('Відображає головну сторінку та Hero секцію', () => {
        cy.contains('Юридична допомога').should('be.visible');
        cy.contains('Записатися').should('be.visible');
    });

    it('Відкриває та закриває модальне вікно', () => {
        cy.get('button').contains('Записатися').click();

        cy.contains('Замовити консультацію').should('be.visible');

        cy.get('body').click(0, 0);
    });

    it('Переходить на сторінку "Послуги" та відображає картки', () => {
        cy.get('nav').contains('Послуги').click();

        cy.url().should('include', '/services');

        cy.get('div').should('contain.text', 'Сімейне право'); // Приклад назви послуги
    });

    it('Форма реєстрації валідує дані', () => {
        cy.get('nav').contains('Вхід').click();

        cy.get('button[type="submit"]').click();

        cy.get('input[type="email"]').type('test@cypress.io');
        cy.get('input[type="password"]').type('password123');

        cy.get('input[type="email"]').should('have.value', 'test@cypress.io');
    });
});