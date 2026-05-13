const Document = require("../models/Document");
const MatchResult = require("../models/MatchResult");

const performThreeWayMatch = async (poNumber) => {
  const documents = await Document.find({ poNumber });

  const po = documents.find((d) => d.documentType === "po");

  const grns = documents.filter((d) => d.documentType === "grn");

  const invoices = documents.filter(
    (d) => d.documentType === "invoice"
  );

  if (!po || grns.length === 0 || invoices.length === 0) {
    return await MatchResult.findOneAndUpdate(
      { poNumber },
      {
        poNumber,
        status: "insufficient_documents",
        reasons: ["missing_related_documents"],
      },
      {
        upsert: true,
        new: true,
      }
    );
  }

  const reasons = [];

  const poItems = {};

  po.parsedData.items.forEach((item) => {
    poItems[item.sku] = item.quantity;
  });

  const grnTotals = {};

  grns.forEach((grn) => {
    grn.parsedData.items.forEach((item) => {
      grnTotals[item.sku] =
        (grnTotals[item.sku] || 0) + item.receivedQuantity;
    });
  });

  invoices.forEach((invoice) => {
    invoice.parsedData.items.forEach((item) => {
      const poQty = poItems[item.sku] || 0;

      const grnQty = grnTotals[item.sku] || 0;

      if (item.quantity > poQty) {
        reasons.push("invoice_qty_exceeds_po_qty");
      }

      if (item.quantity > grnQty) {
        reasons.push("invoice_qty_exceeds_grn_qty");
      }
    });

    const invoiceDate = new Date(invoice.parsedData.invoiceDate);

    const poDate = new Date(po.parsedData.poDate);

    if (invoiceDate > poDate) {
      reasons.push("invoice_date_after_po_date");
    }
  });

  Object.keys(grnTotals).forEach((sku) => {
    if (grnTotals[sku] > (poItems[sku] || 0)) {
      reasons.push("grn_qty_exceeds_po_qty");
    }
  });

  const uniqueReasons = [...new Set(reasons)];

  let status = "matched";

  if (uniqueReasons.length > 0) {
    status = "mismatch";
  }

  return await MatchResult.findOneAndUpdate(
    { poNumber },
    {
      poNumber,
      status,
      reasons: uniqueReasons,
      summary: {
        totalGRNs: grns.length,
        totalInvoices: invoices.length,
      },
    },
    {
      upsert: true,
      new: true,
    }
  );
};

module.exports = performThreeWayMatch;