import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Hero from './Hero';

describe('Hero Section', () => {
    it('рендерить заголовок і викликає модалку', async () => {
        const openModalMock = vi.fn();

        render(<Hero onOpenModal={openModalMock} />);

        expect(screen.getByText(/юридична допомога для вас/i)).toBeInTheDocument();

        const btn = screen.getByText('Записатися');
        await userEvent.click(btn);

        expect(openModalMock).toHaveBeenCalledTimes(1);
    });
});