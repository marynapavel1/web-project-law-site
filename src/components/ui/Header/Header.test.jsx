import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Header from './Header';
import * as AuthContext from '../../../context/AuthContext';

vi.mock('../../../context/AuthContext', () => ({
    useAuth: vi.fn(),
}));

describe('Header Component', () => {
    it('показує кнопку "Вхід", коли користувач НЕ залогінений', () => {
        vi.mocked(AuthContext.useAuth).mockReturnValue({ user: null });

        render(
            <MemoryRouter>
                <Header onOpenModal={() => {}} />
            </MemoryRouter>
        );

        expect(screen.getByText(/вхід\/реєстрація/i)).toBeInTheDocument();
        expect(screen.queryByText(/профіль/i)).not.toBeInTheDocument();
    });

    it('показує кнопку "Профіль", коли користувач залогінений', () => {
        vi.mocked(AuthContext.useAuth).mockReturnValue({ user: { email: 'test' } });

        render(
            <MemoryRouter>
                <Header onOpenModal={() => {}} />
            </MemoryRouter>
        );

        expect(screen.getByText(/профіль/i)).toBeInTheDocument();
        expect(screen.queryByText(/вхід\/реєстрація/i)).not.toBeInTheDocument();
    });
});