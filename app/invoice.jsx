"use client";

import { useState, useRef } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Trash2, Mail, Plus } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import Image from "next/image";
import logo from "@/app/assets/images/IMG-20250203-WA0032.jpg";

export default function InvoiceForm() {
  const invoiceRef = useRef();

  const initialInvoices = [
    {
      id: 1,
      invoiceNumber: "INV001",
      description: "Website Development",
      paymentStatus: "Pending",
      paymentMethod: "Credit Card",
      amount: "250.00",
    },
    {
      id: 2,
      invoiceNumber: "INV002",
      description: "SEO Services",
      paymentStatus: "Paid",
      paymentMethod: "Bank Transfer",
      amount: "150.00",
    },
  ];

  const [invoices, setInvoices] = useState(initialInvoices);
  const [taxRate, setTaxRate] = useState(0);
  const [discountRate, setDiscountRate] = useState(0);
  const [note, setNote] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState("INV-001");
  const [pendingDate, setPendingDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [clientName, setClientName] = useState("");
  const [clientAddress, setClientAddress] = useState("");
  const [clientEmail, setClientEmail] = useState("");

  const subtotal = invoices.reduce(
    (sum, invoice) => sum + parseFloat(invoice.amount || 0),
    0
  );
  const taxAmount = (subtotal * taxRate) / 100;
  const discountAmount = (subtotal * discountRate) / 100;
  const total = subtotal + taxAmount - discountAmount;

  const handleChange = (id, field, value) => {
    setInvoices(
      invoices.map((invoice) =>
        invoice.id === id ? { ...invoice, [field]: value } : invoice
      )
    );
  };

  const handleDeleteItem = (id) => {
    setInvoices(invoices.filter((invoice) => invoice.id !== id));
  };

  const handleAddItem = () => {
    const newId =
      invoices.length > 0 ? Math.max(...invoices.map((i) => i.id)) + 1 : 1;
    const newItem = {
      id: newId,
      invoiceNumber: `INV00${newId}`,
      description: "",
      paymentStatus: "Pending",
      paymentMethod: "Credit Card",
      amount: "0.00",
    };
    setInvoices([...invoices, newItem]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!clientName || !clientEmail || invoices.length === 0) {
      alert("Please fill in all required fields and add at least one item");
      return;
    }
    alert("Invoice saved successfully!");
  };

  const handleDownloadAndEmail = async () => {
    const element = invoiceRef.current;
    const canvas = await html2canvas(element);
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF();
    pdf.addImage(imgData, "PNG", 0, 0);
    pdf.save(`invoice_${invoiceNumber}.pdf`);

    const subject = `Invoice ${invoiceNumber} from The Dark Tech Solutions`;
    const body = `Dear ${clientName},\n\nPlease find attached invoice #${invoiceNumber} dated ${pendingDate}.\n\nTotal Amount: $${total.toFixed(
      2
    )}\n\nThank you for your business!\n\nThe Dark Tech Solutions`;

    const mailtoLink = `mailto:${clientEmail},info@darktechsol.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div ref={invoiceRef} className="max-w-6xl mx-auto">
        <Card className="bg-white border border-gray-200 shadow-sm">
          {/* Main Header with Logo */}
          <CardHeader className="p-0 bg-white border-b border-gray-100">
            <div className="container mx-auto px-6 py-8 md:py-10">
              <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-12">
                {/* Text Section (Left) */}
                <div className="text-center md:text-left flex-1 space-y-4">
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-black to-green-700 tracking-tight leading-tight">
                    DARK TECH SOLUTIONS
                  </h1>
                  <p className="text-lg md:text-xl text-gray-500 font-medium uppercase tracking-wider">
                    (SOFTWARE HOUSE | IT SOLUTIONS)
                  </p>
                </div>

                {/* Logo Section (Right) */}
                <div className="hidden md:block w-72 h-40 relative bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
                  <Image
                    src={logo}
                    alt="Company Logo"
                    fill
                    className="object-contain p-4"
                    priority
                  />
                </div>
              </div>
            </div>
          </CardHeader>

          <CardContent className="py-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Invoice Header with Logo */}
              <div className="flex flex-col md:flex-row gap-6 items-center">
                <div className="flex flex-col md:flex-row gap-4 flex-1 w-full">
                  <div className="grid w-full gap-2">
                    <Label
                      htmlFor="invoiceNumber"
                      className="text-gray-700 font-medium"
                    >
                      Invoice #
                    </Label>
                    <Input
                      type="text"
                      id="invoiceNumber"
                      value={invoiceNumber}
                      onChange={(e) => setInvoiceNumber(e.target.value)}
                      required
                      className="bg-white border-gray-300 focus:border-blue-500"
                    />
                  </div>
                  <div className="grid w-full gap-2">
                    <Label
                      htmlFor="pendingDate"
                      className="text-gray-700 font-medium"
                    >
                      Date
                    </Label>
                    <Input
                      type="date"
                      id="pendingDate"
                      value={pendingDate}
                      onChange={(e) => setPendingDate(e.target.value)}
                      required
                      className="bg-white border-gray-300 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Rest of your form components remain exactly the same */}
              {/* Company & Client Info */}
              <div className="flex flex-col md:flex-row gap-6">
                <div className="grid w-full gap-3 bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <h3 className="font-semibold text-gray-900 text-md border-b border-gray-200 pb-2">
                    From
                  </h3>
                  <Input
                    value="The Dark Tech Solutions"
                    readOnly
                    className="bg-white"
                  />
                  <Textarea
                    value="Building no.13, Dark Tech Solutions, Puli top khana, choudhry Mall, near to Dr. Zahid medical Clinic, Cantt, Sialkot, 51310"
                    readOnly
                    className="bg-white"
                  />
                  <Input
                    value="info@darktechsol.com"
                    readOnly
                    className="bg-white"
                  />
                  <Input
                    placeholder="darktech@example.com"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    className="bg-white"
                  />
                </div>

                <div className="grid w-full gap-3 bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <Label className="font-semibold text-gray-900 text-md border-b border-gray-200 pb-2">
                    Bill to
                  </Label>
                  <Input
                    placeholder="Client name"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="bg-white"
                  />
                  <Textarea
                    placeholder="Client Address"
                    value={clientAddress}
                    onChange={(e) => setClientAddress(e.target.value)}
                    className="bg-white"
                  />
                  <Input
                    placeholder="clientmail1@example.com"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    className="bg-white"
                  />
                  <Input
                    placeholder="clientmail2@example.com"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    className="bg-white"
                  />
                </div>
              </div>

              {/* Items Table */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">Items</h2>
                  <Button
                    type="button"
                    onClick={handleAddItem}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                    size="sm"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Item
                  </Button>
                </div>
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader className="bg-gray-100">
                      <TableRow>
                        <TableHead className="w-[120px]">Item #</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead className="w-[140px]">Status</TableHead>
                        <TableHead className="w-[160px]">Method</TableHead>
                        <TableHead className="w-[120px] text-right">
                          Amount
                        </TableHead>
                        <TableHead className="w-[60px]">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {invoices.map((row) => (
                        <TableRow
                          key={row.id}
                          className="border-b border-gray-200 hover:bg-gray-50"
                        >
                          <TableCell>
                            <Input
                              value={row.invoiceNumber}
                              onChange={(e) =>
                                handleChange(
                                  row.id,
                                  "invoiceNumber",
                                  e.target.value
                                )
                              }
                              className="bg-white border-gray-300"
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              value={row.description}
                              onChange={(e) =>
                                handleChange(
                                  row.id,
                                  "description",
                                  e.target.value
                                )
                              }
                              placeholder="Item description"
                              className="bg-white border-gray-300"
                            />
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <select
                                value={row.paymentStatus}
                                onChange={(e) =>
                                  handleChange(
                                    row.id,
                                    "paymentStatus",
                                    e.target.value
                                  )
                                }
                                className="bg-white border-gray-300 text-gray-800 text-sm rounded-md w-22 p-1"
                              >
                                <option value="Pending">Pending</option>
                                <option value="Paid">Paid</option>
                              </select>
                              <Badge
                                variant={
                                  row.paymentStatus === "Paid"
                                    ? "default"
                                    : "secondary"
                                }
                                className="whitespace-nowrap"
                              >
                                {row.paymentStatus}
                              </Badge>
                            </div>
                          </TableCell>
                          <TableCell>
                            <select
                              value={row.paymentMethod}
                              onChange={(e) =>
                                handleChange(
                                  row.id,
                                  "paymentMethod",
                                  e.target.value
                                )
                              }
                              className="bg-white border-gray-300 text-gray-800 text-sm rounded-md w-full"
                            >
                              <option value="Pay Cash">Pay Cash</option>
                              <option value="Credit Card">Credit Card</option>
                              <option value="Bank Transfer">
                                Bank Transfer
                              </option>
                            </select>
                          </TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              value={row.amount}
                              onChange={(e) =>
                                handleChange(row.id, "amount", e.target.value)
                              }
                              className="bg-white border-gray-300 text-right"
                            />
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDeleteItem(row.id)}
                              className="text-red-600 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>

              {/* Totals */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="note" className="text-gray-700">
                    Notes
                  </Label>
                  <Textarea
                    id="note"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Thank you for your business..."
                    className="bg-white h-32"
                  />
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <div className="flex justify-between py-2">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-medium">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-600">Tax ({taxRate}%):</span>
                    <span className="font-medium">${taxAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-600">
                      Discount ({discountRate}%):
                    </span>
                    <span className="font-medium">
                      -${discountAmount.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between font-semibold text-lg border-t border-gray-200 mt-3 pt-3">
                    <span className="text-gray-900">Total:</span>
                    <span className="text-blue-600">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-4 pt-6">
                <Button
                  type="submit"
                  variant="outline"
                  className="border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  Save Draft
                </Button>
                <Button
                  onClick={handleDownloadAndEmail}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Mail className="h-4 w-4 mr-2" /> Download & Email
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
