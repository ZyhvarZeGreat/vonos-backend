import {
  applySaleJobStatusNotes,
  stripInternalSaleNoteLines,
} from './saleJobStatusNotes';

// Staff status notes are internal and must never reach customer-facing
// documents (receipts, invoices, public links).
describe('stripInternalSaleNoteLines', () => {
  it('drops the job status and the staff note log, keeps the rest', () => {
    const { notes } = applySaleJobStatusNotes({
      notes: 'Plate number: ABC-123\nCustomer asked for receipt by email',
      status: 'In progress',
      staffNote: 'Customer is difficult, check payment twice',
    });
    expect(notes).toContain('Customer is difficult');
    const shown = stripInternalSaleNoteLines(notes);
    expect(shown).toBe(
      'Plate number: ABC-123\nCustomer asked for receipt by email',
    );
    expect(shown).not.toMatch(/Job status|difficult/);
  });

  it('returns null when only internal lines exist', () => {
    expect(
      stripInternalSaleNoteLines('Job status: Received\nJob status log: [x] y'),
    ).toBeNull();
    expect(stripInternalSaleNoteLines(null)).toBeNull();
  });
});
