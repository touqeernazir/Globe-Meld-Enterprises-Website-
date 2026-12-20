import { useState, useEffect } from 'react';
import { RotateCcw, ArrowRight } from 'lucide-react';
import { ProductSpecField } from '../catalog/products';

interface EditableSpecTableProps {
  specs: ProductSpecField[];
  productName: string;
  onRequestQuoteWithSpecs: (customSpecs: Array<{ label: string; value: string }>) => void;
}

export function EditableSpecTable({
  specs,
  productName,
  onRequestQuoteWithSpecs,
}: EditableSpecTableProps) {
  const [rows, setRows] = useState<Array<{ label: string; value: string; placeholder?: string; note?: string }>>(
    () => specs.map((s) => ({ ...s }))
  );
  const [editing, setEditing] = useState(false);
  const [hasEdits, setHasEdits] = useState(false);

  useEffect(() => {
    setRows(specs.map((s) => ({ ...s })));
    setEditing(false);
    setHasEdits(false);
  }, [specs, productName]);

  const handleChange = (index: number, nextValue: string) => {
    setHasEdits(true);
    setRows((prev) => prev.map((r, i) => (i === index ? { ...r, value: nextValue } : r)));
  };

  const handleReset = () => {
    setRows(specs.map((s) => ({ ...s })));
    setHasEdits(false);
  };

  return (
    <div className="border border-[#E3E7EC] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3E7EC] bg-[#F5F7F9] px-5 py-4">
        <div>
          <h3 className="font-[Poppins] text-[16px] font-semibold text-[#102B46]">
            Technical Specifications
          </h3>
          <p className="mt-0.5 text-[12.5px] text-[#5A6572]">
            Values vary by crop, grade, and buyer contract. Adjust any row to match your target inquiry.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {hasEdits && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 border border-[#E3E7EC] bg-white px-3 py-1.5 text-[12.5px] font-medium text-[#5A6572] transition-colors hover:text-[#102B46]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setEditing((v) => !v)}
            className="border border-[#102B46] bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-[#102B46] transition-colors hover:bg-[#102B46] hover:text-white"
          >
            {editing ? 'Done Editing' : 'Customize Specs'}
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#E3E7EC] text-[12px] font-medium text-[#5A6572]">
              <th className="w-[40%] px-5 py-3">Parameter</th>
              <th className="px-5 py-3">Indicative / Target Specification</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E3E7EC] text-[14px]">
            {rows.map((row, idx) => (
              <tr key={row.label} className="align-top transition-colors hover:bg-[#F5F7F9]/60">
                <td className="px-5 py-3.5 font-medium text-[#102B46]">
                  {row.label}
                  {row.note && (
                    <span className="mt-0.5 block text-[12px] font-normal text-[#5A6572]">
                      {row.note}
                    </span>
                  )}
                </td>
                <td className="px-5 py-3.5 tabular-nums text-[#252B32]">
                  {editing ? (
                    <input
                      type="text"
                      value={row.value}
                      placeholder={row.placeholder || 'Enter target specification'}
                      onChange={(e) => handleChange(idx, e.target.value)}
                      aria-label={`Edit ${row.label} for ${productName}`}
                      className="w-full border border-[#CBD3DC] bg-white px-3 py-1.5 text-[13.5px] text-[#102B46] focus:border-[#102B46] focus:outline-none"
                    />
                  ) : (
                    <span>{row.value}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E3E7EC] bg-[#F5F7F9]/70 px-5 py-3.5">
        <p className="text-[12px] text-[#5A6572]">
          {hasEdits
            ? 'Custom specification edits will be attached to your quotation request.'
            : 'No fabricated lab results — exact values are confirmed per batch sample and COA.'}
        </p>
        <button
          type="button"
          onClick={() => onRequestQuoteWithSpecs(rows.map(({ label, value }) => ({ label, value })))}
          className="inline-flex items-center gap-1.5 bg-[#102B46] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#173D5B] whitespace-nowrap shrink-0"
        >
          <span>{hasEdits ? 'Quote with Custom Specs' : 'Request Quotation'}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
