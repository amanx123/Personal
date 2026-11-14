"use client";

import { useState } from "react";
import { Download, Plus, Trash2 } from "lucide-react";

export function InvoiceGenerator() {
  const [invoice, setInvoice] = useState({
    invoiceNumber: "INV-001",
    date: new Date().toISOString().split("T")[0],
    from: "",
    to: "",
    items: [{ description: "", quantity: 1, price: 0 }],
  });

  const addItem = () => {
    setInvoice({
      ...invoice,
      items: [...invoice.items, { description: "", quantity: 1, price: 0 }],
    });
  };

  const removeItem = (index: number) => {
    const newItems = [...invoice.items];
    newItems.splice(index, 1);
    setInvoice({ ...invoice, items: newItems });
  };

  const updateItem = (index: number, field: string, value: any) => {
    const newItems = [...invoice.items];
    // @ts-ignore
    newItems[index][field] = value;
    setInvoice({ ...invoice, items: newItems });
  };

  const subtotal = invoice.items.reduce((sum, item) => sum + item.quantity * item.price, 0);

  const printInvoice = () => {
    window.print();
  };

  return (
    <div className="space-y-6 p-4 max-h-[70vh] overflow-y-auto">
      <div className="grid grid-cols-2 gap-4 border-b border-border pb-6">
        <div className="space-y-3">
          <label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">
            From
          </label>
          <textarea
            placeholder="Your name, address, email"
            value={invoice.from}
            onChange={(e) => setInvoice({ ...invoice, from: e.target.value })}
            className="w-full bg-secondary/30 border-none p-2 text-xs rounded min-h-[80px] focus:ring-1 focus:ring-foreground/20"
          />
        </div>
        <div className="space-y-3">
          <label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">
            Bill To
          </label>
          <textarea
            placeholder="Client name, address, email"
            value={invoice.to}
            onChange={(e) => setInvoice({ ...invoice, to: e.target.value })}
            className="w-full bg-secondary/30 border-none p-2 text-xs rounded min-h-[80px] focus:ring-1 focus:ring-foreground/20"
          />
        </div>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-12 gap-2 px-2 text-[10px] uppercase font-bold text-muted-foreground tracking-widest">
          <div className="col-span-6">Description</div>
          <div className="col-span-2 text-center">Qty</div>
          <div className="col-span-3 text-right">Price</div>
          <div className="col-span-1"></div>
        </div>
        
        {invoice.items.map((item, idx) => (
          <div key={idx} className="grid grid-cols-12 gap-2 items-center">
            <input
              type="text"
              placeholder="Service/Item"
              value={item.description}
              onChange={(e) => updateItem(idx, "description", e.target.value)}
              className="col-span-6 bg-secondary/30 border-none p-2 text-xs rounded"
            />
            <input
              type="number"
              value={item.quantity}
              onChange={(e) => updateItem(idx, "quantity", parseFloat(e.target.value))}
              className="col-span-2 bg-secondary/30 border-none p-2 text-xs rounded text-center"
            />
            <input
              type="number"
              value={item.price}
              onChange={(e) => updateItem(idx, "price", parseFloat(e.target.value))}
              className="col-span-3 bg-secondary/30 border-none p-2 text-xs rounded text-right"
            />
            <button
              onClick={() => removeItem(idx)}
              className="col-span-1 flex justify-center text-muted-foreground hover:text-red-500 transition-colors"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
        
        <button
          onClick={addItem}
          className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
        >
          <Plus size={12} /> Add Item
        </button>
      </div>

      <div className="pt-6 border-t border-border space-y-2">
        <div className="flex justify-between items-center px-2">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest">Total</span>
          <span className="text-lg font-bold tracking-tight">${subtotal.toLocaleString()}</span>
        </div>
        <button
          onClick={printInvoice}
          className="w-full py-3 bg-foreground text-background text-xs font-bold uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
        >
          <Download size={14} /> Download PDF / Print
        </button>
      </div>

      <style jsx global>{`
        @media print {
          body * { visibility: hidden; }
          .invoice-print-area, .invoice-print-area * { visibility: visible; }
          .invoice-print-area { position: absolute; left: 0; top: 0; width: 100%; }
        }
      `}</style>
    </div>
  );
}
