import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ServiceCard from './ServiceCard';

describe('ServiceCard Component', () => {
    const mockProps = {
        title: 'Тестова Послуга',
        description: 'Опис тестової послуги',
        onBook: vi.fn(),
    };

    it('рендерить заголовок та опис', () => {
        render(<ServiceCard {...mockProps} />);

        expect(screen.getByText('Тестова Послуга')).toBeInTheDocument();
        expect(screen.getByText('Опис тестової послуги')).toBeInTheDocument();
    });

    it('викликає onBook при кліку на кнопку', async () => {
        render(<ServiceCard {...mockProps} />);

        const button = screen.getByRole('button', { name: /записатися/i });
        await userEvent.click(button);

        expect(mockProps.onBook).toHaveBeenCalledTimes(1);
    });
});