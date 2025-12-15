import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AuthForm from './AutoForm';

describe('AuthForm Component', () => {
    it('дозволяє вводити дані і відправляти форму', async () => {
        const handleSubmit = vi.fn((e) => e.preventDefault());

        render(<AuthForm onSubmit={handleSubmit} />);

        const emailInput = screen.getByLabelText(/email/i);
        const passwordInput = screen.getByLabelText(/пароль/i);
        const submitBtn = screen.getByRole('button');

        await userEvent.type(emailInput, 'test@user.com');
        await userEvent.type(passwordInput, 'password123');

        expect(emailInput).toHaveValue('test@user.com');
        expect(passwordInput).toHaveValue('password123');

        await userEvent.click(submitBtn);

        expect(handleSubmit).toHaveBeenCalled();
    });
});