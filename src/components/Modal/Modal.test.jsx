import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Modal from './Modal';

vi.mock('../../context/AuthContext', () => ({
    useAuth: () => ({ user: { email: 'test@example.com' } }),
}));

vi.mock('axios');

describe('Modal Component', () => {
    const handleClose = vi.fn();

    it('не рендериться, якщо isOpen={false}', () => {
        render(<Modal isOpen={false} onClose={handleClose} />);
        expect(screen.queryByText(/замовити консультацію/i)).not.toBeInTheDocument();
    });

    it('рендериться з правильною назвою послуги', () => {
        render(<Modal isOpen={true} onClose={handleClose} serviceName="Кримінал" />);

        expect(screen.getByText(/на послугу "Кримінал"/i)).toBeInTheDocument();
    });

    it('викликає onClose при кліку на фон (overlay)', async () => {
        const { container } = render(<Modal isOpen={true} onClose={handleClose} />);

        const overlay = container.firstChild;
        await userEvent.click(overlay);

        expect(handleClose).toHaveBeenCalled();
    });
});