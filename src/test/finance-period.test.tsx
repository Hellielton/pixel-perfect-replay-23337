import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FinancePeriodProvider, useFinancePeriod } from '@/hooks/finance-period';

function Page({ name }: { name: string }) {
  const { month, setMonth } = useFinancePeriod();
  return <input aria-label={name} value={month} onChange={event => setMonth(event.target.value)} />;
}

describe('Período financeiro compartilhado', () => {
  it('mantém o mês ao trocar entre as quatro páginas', () => {
    const { rerender } = render(<FinancePeriodProvider><Page key="dashboard" name="dashboard" /></FinancePeriodProvider>);
    fireEvent.change(screen.getByLabelText('dashboard'), { target: { value: '2026-12' } });
    for (const name of ['transactions', 'planning', 'reports', 'dashboard']) {
      rerender(<FinancePeriodProvider><Page key={name} name={name} /></FinancePeriodProvider>);
      expect(screen.getByLabelText(name)).toHaveValue('2026-12');
    }
  });
});