import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import Button from './Button';

describe('Button Component', () => {
    it('рендерить кнопку з правильним текстом', () => {
        render(<Button>Замовити</Button>);
        expect(screen.getByText(/замовити/i)).toBeInTheDocument();
    });

    it('викликає функцію onClick при кліку', async () => {
        const handleClick = vi.fn();
        render(<Button onClick={handleClick}>Натисни</Button>);

        await userEvent.click(screen.getByText(/натисни/i));

        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('додає спеціальний клас (опціонально)', () => {
        // render(<Button className="test-class">Test</Button>);
    });
});