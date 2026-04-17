import { fetchImageAsBase64, formatDateTime } from "./helpers";
import PS_Logo_1 from "../assets/images/PS_Logo_1.jpg";
export const generateIncentiveHtml = async (
  profileData,
  raiseBillValues,
  selectedClient,
) => {
  const { invoiceNumber, invoiceDate, total, half } = raiseBillValues;

  // const logoSrc = profileData?.logo_url
  //   ? await fetchImageAsBase64(profileData.logo_url)
  //   : null;
  const logoSrc = await fetchImageAsBase64(PS_Logo_1);

  const signatureSrc = profileData?.digital_signature_url
    ? await fetchImageAsBase64(profileData.digital_signature_url)
    : null;

  const logoHtml = logoSrc
    ? `<img src="${logoSrc}" style="max-height:60px;max-width:160px;object-fit:contain;" />`
    : "";

  const signatureHtml = signatureSrc
    ? `<img src="${signatureSrc}" style="max-height:60px;display:block;margin-left:auto;" />`
    : `<div style="height:60px;border-bottom:1px solid #ccc;width:150px;margin-left:auto;"></div>`;

  const cpName = profileData?.member_name || "Name";
  const cpRegAddress = profileData?.bank_address || "-";
  const cpContact = profileData?.member_mobile_no || "-";
  const cpEmail = profileData?.member_email || "-";
  const cpRera = profileData?.rera_number || "-";
  const cpGstin = profileData?.gst_number || "-";
  const cpCin = profileData?.cin_number || "N/A";
  const cpPan = profileData?.pan_number || "-";
  const invNo = invoiceNumber || "-";
  const invDate = invoiceDate || "-";

  const billedToName = selectedClient?.client_name || "-";
  const billedToGstin = "N/A";
  const billedToPan = "N/A";

  const tConsid = selectedClient?.agreement_value
    ? `₹ ${Number(selectedClient.agreement_value).toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
    : "-";
  const bkgDate = formatDateTime(selectedClient?.booking_date);

  const brokerageStr = total.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const cAmnt =
    half > 0 ? half.toLocaleString("en-IN", { minimumFractionDigits: 2 }) : "-";
  const sAmnt =
    half > 0 ? half.toLocaleString("en-IN", { minimumFractionDigits: 2 }) : "-";
  const grandTotal = (total + (half > 0 ? half * 2 : 0)).toLocaleString(
    "en-IN",
    { minimumFractionDigits: 2, maximumFractionDigits: 2 },
  );

  const sharedStyle = `
    font-family:Arial,sans-serif;
    font-size:11px;
    color:#000;
    line-height:1.5;
  `;

  return `
<div id="pdf-root" style="width:794px;background:#fff;">

  <!-- ══════════════════════ PAGE 1 — Invoice ══════════════════════ -->
  <div style="${sharedStyle}padding:50px 50px;min-height:1123px;box-sizing:border-box;">

    <!-- Title -->
    <h1 style="font-size:16px;font-weight:bold;text-align:center;text-decoration:underline;margin:0 0 24px 0;">
      TAX INVOICE
    </h1>

     ${logoHtml ? '<div style="margin-bottom:8px;">' + logoHtml + "</div>" : ""}

    <!-- CP Info + Invoice Info -->
    <div style="display:flex;justify-content:space-between;margin-bottom:18px;">

      <!-- Left: CP details -->
      <div style="width:54%;">
        <div style="font-size:13px;font-weight:bold;margin-bottom:6px;">${cpName}</div>
        <div style="display:flex;margin-bottom:3px;"><span style="font-weight:bold;min-width:130px;">Registered Address:</span><span>${cpRegAddress}</span></div>
        <div style="display:flex;margin-bottom:3px;"><span style="font-weight:bold;min-width:130px;">City:</span><span>Kolkata</span></div>
        <div style="display:flex;margin-bottom:3px;"><span style="font-weight:bold;min-width:130px;">State:</span><span>West Bengal</span></div>
        <div style="display:flex;margin-bottom:3px;"><span style="font-weight:bold;min-width:130px;">Contact No.:</span><span>${cpContact}</span></div>
        <div style="display:flex;margin-bottom:3px;"><span style="font-weight:bold;min-width:130px;">Email Id:</span><span>${cpEmail}</span></div>
        <div style="display:flex;margin-bottom:3px;"><span style="font-weight:bold;min-width:130px;">HSN/SAC:</span><span>997212</span></div>
      </div>

      <!-- Right: Invoice meta -->
      <div style="width:43%;">
        <div style="display:flex;margin-bottom:3px;"><span style="font-weight:bold;min-width:145px;">RERA ID:</span><span>${cpRera}</span></div>
        <div style="display:flex;margin-bottom:3px;"><span style="font-weight:bold;min-width:145px;">GSTIN (if applicable):</span><span>${cpGstin}</span></div>
        <div style="display:flex;margin-bottom:3px;"><span style="font-weight:bold;min-width:145px;">CIN (if applicable):</span><span>${cpCin}</span></div>
        <div style="display:flex;margin-bottom:3px;"><span style="font-weight:bold;min-width:145px;">PAN No.:</span><span>${cpPan}</span></div>
        <div style="display:flex;margin-bottom:3px;"><span style="font-weight:bold;min-width:145px;">Invoice No.:</span><span>${invNo}</span></div>
        <div style="display:flex;margin-bottom:3px;"><span style="font-weight:bold;min-width:145px;">Invoice Date:</span><span>${invDate}</span></div>
      </div>
    </div>

    <!-- Billed To -->
    <div style="font-weight:bold;font-size:11.5px;border-bottom:1px solid #000;padding-bottom:10px;margin:0 0 8px 0;">Billed To:</div>
    <div style="display:flex;justify-content:space-between;margin-bottom:18px;">
      <div style="width:54%;">
        <div>To</div>
        <div style="font-weight:bold;font-size:12px;margin:2px 0;">${billedToName}</div>
        <div>-</div>
      </div>
      <div style="width:43%;">
        <div style="display:flex;margin-bottom:3px;"><span style="font-weight:bold;min-width:80px;">GSTIN:</span><span>${billedToGstin}</span></div>
        <div style="display:flex;margin-bottom:3px;"><span style="font-weight:bold;min-width:80px;">PAN No.:</span><span>${billedToPan}</span></div>
      </div>
    </div>

    <!-- Project & Sale Details -->
    <div style="font-weight:bold;font-size:11.5px;border-bottom:1px solid #000;padding-bottom:10px;margin:0 0 8px 0;">Project &amp; Sale Details:</div>
    <table style="width:100%;border-collapse:collapse;margin-bottom:14px;">
      <tr>
        <th style="border:1px solid #000;padding:6px 8px;background:#f2f2f2;text-align:center;width:55%;">Particulars of Booking</th>
        <th style="border:1px solid #000;padding:6px 8px;background:#f2f2f2;text-align:center;width:45%;">Details</th>
      </tr>
      <tr><td style="border:1px solid #000;padding:6px 8px;">Project Name</td><td style="border:1px solid #000;padding:6px 8px;">${selectedClient?.project_name || "-"}</td></tr>
      <tr><td style="border:1px solid #000;padding:6px 8px;">Unit No.</td><td style="border:1px solid #000;padding:6px 8px;">${selectedClient?.unit_name || "-"}</td></tr>
      <tr><td style="border:1px solid #000;padding:6px 8px;">Customer's Name</td><td style="border:1px solid #000;padding:6px 8px;">${selectedClient?.client_name || "-"}</td></tr>
      <tr><td style="border:1px solid #000;padding:6px 8px;">Total Consideration (₹)</td><td style="border:1px solid #000;padding:6px 8px;">${tConsid}</td></tr>
      <tr><td style="border:1px solid #000;padding:6px 8px;">Booking Date</td><td style="border:1px solid #000;padding:6px 8px;">${bkgDate}</td></tr>
      <tr><td style="border:1px solid #000;padding:6px 8px;">Agreement Registration Date</td><td style="border:1px solid #000;padding:6px 8px;">-</td></tr>
      <tr><td style="border:1px solid #000;padding:6px 8px;">Brokerage %</td><td style="border:1px solid #000;padding:6px 8px;">-</td></tr>
      <tr><td style="border:1px solid #000;padding:6px 8px;">Brokerage Amount</td><td style="border:1px solid #000;padding:6px 8px;">${brokerageStr}</td></tr>
    </table>

    <!-- Invoice Amount Break-up -->
    <div style="font-weight:bold;font-size:11.5px;border-bottom:1px solid #000;padding-bottom:10px;margin:0 0 8px 0;">Invoice Amount Break-up:</div>
    <table style="width:100%;border-collapse:collapse;margin-bottom:14px;">
      <tr>
        <th style="border:1px solid #000;padding:6px 8px;background:#f2f2f2;text-align:center;width:55%;">Description</th>
        <th style="border:1px solid #000;padding:6px 8px;background:#f2f2f2;text-align:right;width:45%;">Amount (₹)</th>
      </tr>
      <tr><td style="border:1px solid #000;padding:6px 8px;">Brokerage</td><td style="border:1px solid #000;padding:6px 8px;text-align:right;">${brokerageStr}</td></tr>
      <tr><td style="border:1px solid #000;padding:6px 8px;">CGST @ 9%</td><td style="border:1px solid #000;padding:6px 8px;text-align:right;">${cAmnt}</td></tr>
      <tr><td style="border:1px solid #000;padding:6px 8px;">SGST @ 9%</td><td style="border:1px solid #000;padding:6px 8px;text-align:right;">${sAmnt}</td></tr>
      <tr><td style="border:1px solid #000;padding:6px 8px;">IGST @ 18% (if applicable)</td><td style="border:1px solid #000;padding:6px 8px;text-align:right;">-</td></tr>
      <tr>
        <td style="border:1px solid #000;padding:6px 8px;font-weight:bold;">Total Invoice Value (₹)</td>
        <td style="border:1px solid #000;padding:6px 8px;text-align:right;font-weight:bold;font-size:12px;">₹ ${grandTotal}</td>
      </tr>
    </table>

    <!-- Bank Details -->
    <div style="font-weight:bold;font-size:11.5px;border-bottom:1px solid #000;padding-bottom:10px;margin:0 0 8px 0;">Bank Details for Payment:</div>
    <div style="display:flex;margin-bottom:3px;"><span style="font-weight:bold;min-width:120px;">Bank Name:</span><span>${profileData?.bank_name || "-"}</span></div>
    <div style="display:flex;margin-bottom:3px;"><span style="font-weight:bold;min-width:120px;">Branch:</span><span>${profileData?.bank_address || "-"}</span></div>
    <div style="display:flex;margin-bottom:3px;"><span style="font-weight:bold;min-width:120px;">Account No.:</span><span>${profileData?.bank_account_no || "-"}</span></div>
    <div style="display:flex;margin-bottom:3px;"><span style="font-weight:bold;min-width:120px;">Account Name:</span><span>${profileData?.member_name || "-"}</span></div>
    <div style="display:flex;margin-bottom:3px;"><span style="font-weight:bold;min-width:120px;">IFSC Code:</span><span>${profileData?.ifsc_code || "-"}</span></div>

    <!-- Declaration -->
    <div style="font-weight:bold;font-size:11.5px;border-bottom:1px solid #000;padding-bottom:10px;margin:16px 0 8px 0;">Declaration</div>
    <div style="font-size:10.5px;font-style:italic;margin-bottom:30px;text-align:justify;">
      I/ We hereby declare that the above mentioned information is true and correct and the amount charged in this invoice is in accordance with the agreed brokerage terms.
    </div>

    <!-- Signatory -->
   <div style="display:flex;justify-content:space-between;">
    ${logoHtml ? '<div style="margin-bottom:8px;">' + logoHtml + "</div>" : ""}
    <div style="text-align:right;font-weight:bold;margin-top:10px;">
      <div>For, ${cpName}</div>
      <div style="margin-top:10px;">${signatureHtml}</div>
      <div>Authorized Signatory</div>
    </div>
   </div>

  </div>
</div>
  `;
};

export const generateBrokerageHtml = async (
  profileData,
  raiseBillValues,
  selectedClient,
) => {
  const { billType, invoiceNumber, invoiceDate, percent, total, half } =
    raiseBillValues;

  // const logoSrc = profileData?.logo_url
  //   ? await fetchImageAsBase64(profileData.logo_url)
  //   : null;

  const logoSrc = await fetchImageAsBase64(PS_Logo_1);

  const signatureSrc = profileData?.digital_signature_url
    ? await fetchImageAsBase64(profileData.digital_signature_url)
    : null;

  const logoHtml = logoSrc
    ? `<img src="${logoSrc}" style="max-height:60px;max-width:160px;object-fit:contain;" />`
    : "";

  const signatureHtml = signatureSrc
    ? `<img src="${signatureSrc}" style="max-height:60px;display:block;margin-left:auto;" />`
    : `<div style="height:60px;border-bottom:1px solid #ccc;width:150px;margin-left:auto;"></div>`;

  const cpName = profileData?.member_name || "Name of Channel Partner";
  const cpAddress = profileData?.bank_address || "-";
  const cpContact = profileData?.member_mobile_no || "-";
  const cpEmail = profileData?.member_email || "-";
  const cpRera = profileData?.rera_number || "-";
  const cpGstin = profileData?.gst_number || "-";
  const cpCin = profileData?.cin_number || "N/A";
  const cpPan = profileData?.pan_number || "-";
  const invNo = invoiceNumber || "-";
  const invDate = invoiceDate || "-";

  const billedToName = "PS Group Realty Pvt. Ltd";
  const billedToAddress = "1002, E.M. Bypass, Kolkata 700105";
  const billedToGstin = "19AABCP5390E1ZC";
  const billedToPan = "AABCP5390E";

  const tConsid = selectedClient?.agreement_value
    ? `₹ ${Number(selectedClient.agreement_value).toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
    : "-";
  const bkgDate = formatDateTime(selectedClient?.booking_date);
  const brokeragePercent = percent ? `${percent}%` : "-";
  const brokerageStr = total.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const cAmnt =
    half > 0
      ? half.toLocaleString("en-IN", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })
      : "-";
  const sAmnt =
    half > 0
      ? half.toLocaleString("en-IN", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })
      : "-";
  const iAmnt =
    total > 0
      ? total.toLocaleString("en-IN", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })
      : "-";
  const grandTotal = total.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const titleText =
    billType?.toLowerCase() === "additional brokerage"
      ? "ADDITIONAL BROKERAGE INVOICE"
      : "TAX INVOICE";

  const sharedStyle = `font-family:Arial,sans-serif;font-size:11px;color:#000;line-height:1.5;`;
  const sectionTitle = `font-weight:bold;font-size:11.5px;border-bottom:1px solid #000;padding-bottom:3px;margin:16px 0 8px 0;`;
  const rowStyle = `display:flex;margin-bottom:3px;`;
  const labelStyle = `font-weight:bold;min-width:130px;`;
  const tdStyle = `border:1px solid #000;padding:6px 8px;`;
  const thStyle = `border:1px solid #000;padding:6px 8px;background:#f2f2f2;font-weight:bold;text-align:center;`;

  return `
<div id="pdf-root" style="width:794px;background:#fff;">

  <!-- ══════════════════════ PAGE 1 — Invoice ══════════════════════ -->
  <div style="${sharedStyle}padding:50px;min-height:1123px;box-sizing:border-box;">

    <!-- Title -->
    <h1 style="font-size:16px;font-weight:bold;text-align:center;text-decoration:underline;margin:0 0 24px 0;">
      ${titleText}
    </h1>
  ${logoHtml ? '<div style="margin-bottom:8px;">' + logoHtml + "</div>" : ""}
    <!-- CP Info + Invoice Info -->
    <div style="display:flex;justify-content:space-between;margin-bottom:18px;">

      <!-- Left: Logo + CP details -->
      <div style="width:54%;">
      
        <div style="font-size:13px;font-weight:bold;margin-bottom:6px;">${cpName}</div>
        <div style="${rowStyle}"><span style="${labelStyle}">Registered Address:</span><span>${cpAddress}</span></div>
        <div style="${rowStyle}"><span style="${labelStyle}">City:</span><span>Kolkata</span></div>
        <div style="${rowStyle}"><span style="${labelStyle}">State:</span><span>West Bengal</span></div>
        <div style="${rowStyle}"><span style="${labelStyle}">Contact No.:</span><span>${cpContact}</span></div>
        <div style="${rowStyle}"><span style="${labelStyle}">Email ID:</span><span>${cpEmail}</span></div>
        <div style="${rowStyle}"><span style="${labelStyle}">HSN/SAC:</span><span>997212</span></div>
      </div>

      <!-- Right: Invoice meta -->
      <div style="width:43%;">
        <div style="${rowStyle}"><span style="${labelStyle}">RERA ID:</span><span>${cpRera}</span></div>
        <div style="${rowStyle}"><span style="${labelStyle}">GSTIN (if applicable):</span><span>${cpGstin}</span></div>
        <div style="${rowStyle}"><span style="${labelStyle}">CIN (if applicable):</span><span>${cpCin}</span></div>
        <div style="${rowStyle}"><span style="${labelStyle}">PAN No.:</span><span>${cpPan}</span></div>
        <div style="${rowStyle}"><span style="${labelStyle}">Invoice No.:</span><span>${invNo}</span></div>
        <div style="${rowStyle}"><span style="${labelStyle}">Invoice Date:</span><span>${invDate}</span></div>
      </div>
    </div>

    <!-- Billed To -->
    <div style="${sectionTitle}">Billed To:</div>
    <div style="display:flex;justify-content:space-between;margin-bottom:18px;">
      <div style="width:54%;">
        <div style="font-weight:bold;font-size:12px;margin-bottom:2px;">${billedToName}</div>
        <div>${billedToAddress}</div>
      </div>
      <div style="width:43%;">
        <div style="${rowStyle}"><span style="${labelStyle}">GSTIN:</span><span>${billedToGstin}</span></div>
        <div style="${rowStyle}"><span style="${labelStyle}">PAN No.:</span><span>${billedToPan}</span></div>
      </div>
    </div>

    <!-- Project & Sale Details -->
    <div style="${sectionTitle}">Project &amp; Sale Details:</div>
    <table style="width:100%;border-collapse:collapse;margin-bottom:14px;">
      <tr>
        <th style="${thStyle}width:55%;">Particulars of Booking</th>
        <th style="${thStyle}width:45%;">Details</th>
      </tr>
      <tr><td style="${tdStyle}">Project Name</td><td style="${tdStyle}">${selectedClient?.project_name || "-"}</td></tr>
      <tr><td style="${tdStyle}">Unit No.</td><td style="${tdStyle}">${selectedClient?.unit_name || "-"}</td></tr>
      <tr><td style="${tdStyle}">Customer's Name</td><td style="${tdStyle}">${selectedClient?.client_name || "-"}</td></tr>
      <tr><td style="${tdStyle}">Total Consideration (₹)</td><td style="${tdStyle}">${tConsid}</td></tr>
      <tr><td style="${tdStyle}">Booking Date</td><td style="${tdStyle}">${bkgDate}</td></tr>
      <tr><td style="${tdStyle}">Agreement Registration Date</td><td style="${tdStyle}">-</td></tr>
      <tr><td style="${tdStyle}">Brokerage %</td><td style="${tdStyle}">${brokeragePercent}</td></tr>
      <tr><td style="${tdStyle}">Brokerage Amount</td><td style="${tdStyle}">${brokerageStr}</td></tr>
    </table>

    <!-- Invoice Amount Break-up -->
    <div style="${sectionTitle}">Invoice Amount Break-up:</div>
    <table style="width:100%;border-collapse:collapse;margin-bottom:14px;">
      <tr>
        <th style="${thStyle}width:55%;">Description</th>
        <th style="${thStyle}width:45%;text-align:right;">Amount (₹)</th>
      </tr>
      <tr><td style="${tdStyle}">Brokerage Amount</td><td style="${tdStyle}text-align:right;">${brokerageStr}</td></tr>
      <tr><td style="${tdStyle}">CGST @ 9%</td><td style="${tdStyle}text-align:right;">${cAmnt}</td></tr>
      <tr><td style="${tdStyle}">SGST @ 9%</td><td style="${tdStyle}text-align:right;">${sAmnt}</td></tr>
      <tr><td style="${tdStyle}">IGST @ 18% (if applicable)</td><td style="${tdStyle}text-align:right;">${iAmnt}</td></tr>
      <tr>
        <td style="${tdStyle}font-weight:bold;">Total Invoice Value (₹)</td>
        <td style="${tdStyle}text-align:right;font-weight:bold;font-size:12px;">₹ ${grandTotal}</td>
      </tr>
    </table>

    <!-- Bank Details -->
    <div style="${sectionTitle}">Bank Details for Payment:</div>
    <div style="${rowStyle}"><span style="${labelStyle}">Bank Name:</span><span>${profileData?.bank_name || "-"}</span></div>
    <div style="${rowStyle}"><span style="${labelStyle}">Account Name:</span><span>${profileData?.member_name || "-"}</span></div>
    <div style="${rowStyle}"><span style="${labelStyle}">Account No.:</span><span>${profileData?.bank_account_no || "-"}</span></div>
    <div style="${rowStyle}"><span style="${labelStyle}">IFSC Code:</span><span>${profileData?.ifsc_code || "-"}</span></div>
    <div style="${rowStyle}"><span style="${labelStyle}">Branch:</span><span>${profileData?.bank_address || "-"}</span></div>

    <!-- Declaration -->
    <div style="font-size:10.5px;font-style:italic;margin:20px 0 30px 0;text-align:justify;">
      I/We hereby declare that the above mentioned information is true and correct and the amount charged in this invoice is in accordance with the agreed brokerage terms.
    </div>

    <!-- Signatory -->
    <div style="display:flex;justify-content:space-between;">
    ${logoHtml ? '<div style="margin-bottom:8px;">' + logoHtml + "</div>" : ""}
    <div style="text-align:right;font-weight:bold;margin-top:10px;">
      <div>For, ${cpName}</div>
      <div style="margin-top:10px;">${signatureHtml}</div>
      <div>Authorized Signatory</div>
    </div>
    </div>

  </div>
</div>
  `;
};

export function generateChannelPartnerHTML({
  values,
  occupation,
  associatedOther,
  bankType,
  images,
}) {
  const {
    logoBase64,
    familyLogoBase64,
    photoBase64,
    signatureBase64,
    visitingCardBase64,
    cpAgreementImg1,
  } = images;
  const { sameAddress } = values;
  // ── helpers ────────────────────────────────────────────────────
  const cb = (condition) =>
    condition
      ? `<span style="color:#10B981;font-size:16px;">☑</span>`
      : `<span style="color:#ccc;font-size:16px;">☐</span>`;

  const fullName = [values.firstName, values.middleName, values.lastName]
    .filter(Boolean)
    .join(" ");

  const corrAddr = sameAddress
    ? `${values.regAddr1}, ${values.regCity}, ${values.regState} - ${values.regPin}`
    : `${values.corrAddr1}, ${values.corrCity}, ${values.corrState} - ${values.corrPin}`;

  // ── bank rows data ──────────────────────────────────────────────
  const bankRows = [
    ["Name of the Beneficiary", values.beneficiaryName],
    ["Communication Address", values.commAddress],
    ["Registered Address", values.bankRegAddress],
    ["Email Address", values.bankEmail],
    ["Bank Name & Branch Address", `${values.bankName}, ${values.bankAddress}`],
    ["Bank Account No.", values.bankAccountNo],
    ["IFSC Code", values.ifsc],
    ["MICR Code", values.micr || "—"],
    ["Bank Account Type", bankType],
  ];

  const bankTableRows = bankRows
    .map(
      ([label, val]) => `
        <tr>
          <td style="border:1px solid #000;padding:10px 12px;font-weight:bold;font-size:12px;width:38%;background:#f9f9f9;">${label}</td>
          <td style="border:1px solid #000;padding:10px 12px;font-size:13px;">${val}</td>
        </tr>`,
    )
    .join("");

  const footer = `
    <div style="margin-top:40px;border-top:1px solid #ccc;padding-top:8px;text-align:center;font-size:10px;color:#888;">
      Head Office: 1002 E.M. Bypass, Kolkata 700105 | Phone: 91 33 6767 6767 | www.psgroup.in
    </div>`;

  const pageHeader = `
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #1E4DB7;padding-bottom:12px;margin-bottom:24px;">
      <div style="font-size:20px;font-weight:bold;color:#1E4DB7;">Channel Partner Details</div>
      <img src="${logoBase64}" style="height:36px;object-fit:contain;" />
    </div>`;

  // ── HTML ────────────────────────────────────────────────────────
  return `
<div id="pdf-root" style="font-family:Helvetica,Arial,sans-serif;color:#000;font-size:13px;line-height:1.6;width:794px;background:#fff;">

  <!-- ═══════════════════════════════ COVER PAGE ═══════════════════════════════ -->
  <div style="height:1123px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;background:#fff;">
    <div style="font-size:36px;font-weight:bold;margin-bottom:30px;color:#1E4DB7;">
      Channel Partner<br/>Registration Form
    </div>
    <img src="${familyLogoBase64}" style="width:250px;margin-bottom:50px;" />
  </div>

  <!-- ═══════════════════════════════ PAGE 2 — Details ════════════════════════ -->
  <div style="padding:50px;min-height:1123px;box-sizing:border-box;page-break-before:always;">
    ${pageHeader}

    <!-- RERA + Photo -->
    <div style="display:flex;gap:20px;margin-bottom:20px;">
      <div style="flex:1;">
        <div style="margin-bottom:14px;">
          <div style="font-weight:bold;font-size:11px;color:#555;margin-bottom:3px;">RERA / WBHIRA ID</div>
          <div style="border-bottom:1px dashed #000;padding-bottom:4px;font-size:14px;">${values.reraId}</div>
        </div>
        <div style="margin-bottom:14px;">
          <div style="font-weight:bold;font-size:11px;color:#555;margin-bottom:3px;">ORGANIZATION NAME</div>
          <div style="border-bottom:1px dashed #000;padding-bottom:4px;font-size:14px;">${values.orgName || "—"}</div>
        </div>
      </div>
      <div style="width:110px;height:130px;border:1px solid #ccc;display:flex;align-items:center;justify-content:center;font-size:11px;color:#999;text-align:center;overflow:hidden;">
        ${
          photoBase64
            ? `<img src="${photoBase64}" style="width:100%;height:100%;object-fit:cover;" />`
            : `Affix<br/>Photograph<br/>Here`
        }
      </div>
    </div>

    <!-- NAME -->
    <div style="margin-bottom:16px;">
      <div style="font-weight:bold;font-size:11px;color:#555;margin-bottom:6px;">NAME</div>
      <div style="display:flex;gap:16px;">
        <div style="flex:1;text-align:center;">
          <div style="border-bottom:1px dashed #000;padding-bottom:4px;font-size:14px;">${values.firstName}</div>
          <div style="font-size:10px;color:#888;margin-top:3px;">(First Name)</div>
        </div>
        <div style="flex:1;text-align:center;">
          <div style="border-bottom:1px dashed #000;padding-bottom:4px;font-size:14px;">${values.middleName || ""}</div>
          <div style="font-size:10px;color:#888;margin-top:3px;">(Middle Name)</div>
        </div>
        <div style="flex:1;text-align:center;">
          <div style="border-bottom:1px dashed #000;padding-bottom:4px;font-size:14px;">${values.lastName}</div>
          <div style="font-size:10px;color:#888;margin-top:3px;">(Last Name)</div>
        </div>
      </div>
    </div>

    <!-- TYPE -->
    <div style="margin-bottom:16px;">
      <div style="font-weight:bold;font-size:11px;color:#555;margin-bottom:6px;">TYPE</div>
      <div style="display:flex;gap:24px;font-size:14px;align-items:center;">
        <span>${cb(values.orgType === "Individual")} Individual</span>
        <span>${cb(values.orgType === "Proprietorship")} Proprietorship</span>
        <span>${cb(values.orgType === "Partnership")} Partnership</span>
        <span>${cb(values.orgType === "Limited Company")} Limited Company</span>
      </div>
    </div>

    <!-- PAN + AADHAAR -->
    <div style="display:flex;gap:20px;margin-bottom:16px;">
      <div style="flex:1;">
        <div style="font-weight:bold;font-size:11px;color:#555;margin-bottom:3px;">PAN CARD NO.</div>
        <div style="border-bottom:1px dashed #000;padding-bottom:4px;font-size:14px;font-family:monospace;">${values.pan}</div>
      </div>
      <div style="flex:1;">
        <div style="font-weight:bold;font-size:11px;color:#555;margin-bottom:3px;">AADHAAR CARD NO.</div>
        <div style="border-bottom:1px dashed #000;padding-bottom:4px;font-size:14px;font-family:monospace;">${values.aadhaar}</div>
      </div>
    </div>

    <!-- GSTIN -->
    <div style="margin-bottom:16px;width:50%;">
      <div style="font-weight:bold;font-size:11px;color:#555;margin-bottom:3px;">GSTIN NO. (15 DIGIT)</div>
      <div style="border-bottom:1px dashed #000;padding-bottom:4px;font-size:14px;">${values.gstin || "—"}</div>
    </div>

    <!-- Associated + Occupation -->
    <div style="margin-bottom:16px;">
      <span style="font-weight:bold;font-size:12px;">Associated with any other Real Estate Company?</span>
      <span style="margin-left:16px;">${cb(associatedOther === "Yes")} Yes &nbsp;&nbsp; ${cb(associatedOther === "No")} No</span>
    </div>
    <div style="margin-bottom:20px;">
      <span style="font-weight:bold;font-size:12px;">Primary Occupation:</span>
      <span style="margin-left:16px;">${cb(occupation === "Real Estate Broker")} Real Estate Broker &nbsp;&nbsp; ${cb(occupation === "Others")} Others</span>
    </div>

    <!-- Contact section heading -->
    <div style="font-weight:bold;font-size:15px;color:#1E4DB7;border-bottom:1px solid #1E4DB7;padding-bottom:5px;margin-bottom:14px;margin-top:24px;">
      Contact Details
    </div>

    <!-- Registered Address -->
    <div style="margin-bottom:12px;">
      <div style="font-weight:bold;font-size:11px;color:#555;margin-bottom:3px;">REGISTERED ADDRESS</div>
      <div style="border-bottom:1px dashed #000;padding-bottom:4px;font-size:14px;">${values.regAddr1}</div>
    </div>
    <div style="display:flex;gap:16px;margin-bottom:12px;">
      <div style="flex:1;"><div style="font-weight:bold;font-size:11px;color:#555;margin-bottom:3px;">CITY</div><div style="border-bottom:1px dashed #000;padding-bottom:4px;font-size:14px;">${values.regCity}</div></div>
      <div style="flex:1;"><div style="font-weight:bold;font-size:11px;color:#555;margin-bottom:3px;">STATE</div><div style="border-bottom:1px dashed #000;padding-bottom:4px;font-size:14px;">${values.regState}</div></div>
      <div style="flex:1;"><div style="font-weight:bold;font-size:11px;color:#555;margin-bottom:3px;">PIN CODE</div><div style="border-bottom:1px dashed #000;padding-bottom:4px;font-size:14px;">${values.regPin}</div></div>
    </div>

    <!-- Email + Webpage -->
    <div style="display:flex;gap:16px;margin-bottom:12px;">
      <div style="flex:1;"><div style="font-weight:bold;font-size:11px;color:#555;margin-bottom:3px;">EMAIL</div><div style="border-bottom:1px dashed #000;padding-bottom:4px;font-size:14px;">${values.email}</div></div>
      <div style="flex:1;"><div style="font-weight:bold;font-size:11px;color:#555;margin-bottom:3px;">WEBPAGE</div><div style="border-bottom:1px dashed #000;padding-bottom:4px;font-size:14px;">${values.webpage || "—"}</div></div>
    </div>

    <!-- Office + Mobile -->
    <div style="display:flex;gap:16px;margin-bottom:12px;">
      <div style="flex:1;"><div style="font-weight:bold;font-size:11px;color:#555;margin-bottom:3px;">OFFICE PH.</div><div style="border-bottom:1px dashed #000;padding-bottom:4px;font-size:14px;">${values.officePh || "—"}</div></div>
      <div style="flex:1;"><div style="font-weight:bold;font-size:11px;color:#555;margin-bottom:3px;">MOBILE</div><div style="border-bottom:1px dashed #000;padding-bottom:4px;font-size:14px;">${values.mobile}</div></div>
    </div>

    <!-- Correspondence Address -->
    <div style="margin-bottom:12px;">
      <div style="font-weight:bold;font-size:11px;color:#555;margin-bottom:3px;">
        CORRESPONDENCE ADDRESS ${sameAddress ? "(SAME AS REGISTERED)" : ""}
      </div>
      <div style="border-bottom:1px dashed #000;padding-bottom:4px;font-size:14px;">${corrAddr}</div>
      <div style="display:flex;gap:16px;margin-top:12px;">
        <div style="flex:1;"><div style="font-weight:bold;font-size:11px;color:#555;margin-bottom:3px;">CITY</div><div style="border-bottom:1px dashed #000;padding-bottom:4px;font-size:14px;">${sameAddress ? values.regCity : values.corrCity}</div></div>
        <div style="flex:1;"><div style="font-weight:bold;font-size:11px;color:#555;margin-bottom:3px;">STATE</div><div style="border-bottom:1px dashed #000;padding-bottom:4px;font-size:14px;">${sameAddress ? values.regState : values.corrState}</div></div>
        <div style="flex:1;"><div style="font-weight:bold;font-size:11px;color:#555;margin-bottom:3px;">PIN CODE</div><div style="border-bottom:1px dashed #000;padding-bottom:4px;font-size:14px;">${sameAddress ? values.regPin : values.corrPin}</div></div>
      </div>
    </div>

    ${footer}
  </div>

  <!-- ═══════════════════════════════ PAGE 3 — Bank ════════════════════════════ -->
  <div style="padding:50px;min-height:1123px;box-sizing:border-box;page-break-before:always;">
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #1E4DB7;padding-bottom:12px;margin-bottom:24px;">
      <div style="visibility:hidden;">spacer</div>
      <img src="${logoBase64}" style="height:36px;object-fit:contain;" />
    </div>

    <div style="font-weight:bold;font-size:15px;color:#1E4DB7;border-bottom:1px solid #1E4DB7;padding-bottom:5px;margin-bottom:16px;">
      E-payment Registration Details
    </div>

    <table style="width:100%;border-collapse:collapse;margin-bottom:30px;">
      ${bankTableRows}
    </table>

    <!-- Signature + Visiting Card -->
    <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:50px;">
      <div style="width:45%;text-align:center;">
        <div style="border-bottom:1px solid #000;height:60px;display:flex;align-items:center;justify-content:center;margin-bottom:8px;">
          ${
            signatureBase64
              ? `<img src="${signatureBase64}" style="max-height:55px;max-width:100%;object-fit:contain;" />`
              : `Sign Here`
          }
        </div>
        <div style="font-weight:bold;font-size:12px;">Channel Partner Signature</div>
        <div style="font-size:12px;margin-top:4px;">Name: ${fullName}</div>
      </div>
      <div style="width:200px;height:110px;border:1px solid #ccc;display:flex;align-items:center;justify-content:center;font-size:11px;color:#999;text-align:center;background:#f8f9fa;overflow:hidden;">
        ${
          visitingCardBase64
            ? `<img src="${visitingCardBase64}" style="width:200px;height:110px;object-fit:contain;" />`
            : `Attach Visiting Card`
        }
      </div>
    </div>

    <div style="margin-top:60px;border-top:1px solid #ccc;padding-top:8px;text-align:center;font-size:10px;color:#888;">
      Head Office: 1002 E.M. Bypass, Kolkata 700105 | Phone: 91 33 6767 6767 | www.psgroup.in
    </div>
  </div>

   <!-- ═══════════════════════════════ PAGE 4 — Agreement ══════════════════════ -->
  <div style="padding:50px 60px;min-height:1123px;box-sizing:border-box;page-break-before:always;font-family:Arial,sans-serif;font-size:11.5px;line-height:1.65;color:#000;">
 
    <!-- Logo top-right -->
    <div style="display:flex;justify-content:flex-end;margin-bottom:24px;">
      <img src="${logoBase64}" style="height:40px;object-fit:contain;" />
    </div>
 
    <!-- Title -->
    <div style="text-align:center;margin-bottom:32px;">
      <div style="font-size:17px;font-weight:bold;color:#1E4DB7;letter-spacing:0.3px;line-height:1.4;">
        CHANNEL PARTNER ENLISTMENT AND AGREEMENT<br/>WITH PS GROUP REALTY PRIVATE LIMITED
      </div>
    </div>
 
    <!-- PS Group para -->
    <p style="margin-bottom:16px;text-align:justify;">
      <strong>PS GROUP REALTY PRIVATE LIMITED</strong> (PAN-AABCP5390E), a company within the meaning of the Companies Act, 1956, as extended by the Companies Act, 2013, having its registered office at 1002, EM Bypass, Front Block, Police Station &#8211; Pragati Maidan, Post office &#8211; Dhapa, Kolkata &#8211; 700105, herein after referred to as "the Company" (which expression shall unless excluded by or repugnant to the context be deemed to mean and include its successors-in-interest and/or assigns)
    </p>
 
    <!-- AND -->
    <p style="margin-bottom:10px;font-weight:bold;">AND</p>
 
    <!-- Channel Partner filled data -->
    <p style="margin-bottom:16px;text-align:justify;">
      <span style="display:inline-block;min-width:150px;border-bottom:1px solid #000;padding-bottom:1px;">${values.orgName || fullName}</span>, a company incorporated within the meaning and purport of the Companies Act,1956 having its registered office at
      <span style="display:inline-block;min-width:170px;border-bottom:1px solid #000;padding-bottom:1px;">${values.regAddr1}, ${values.regCity}</span>,&nbsp;Kolkata &#8211;&nbsp;<span style="display:inline-block;min-width:38px;border-bottom:1px solid #000;padding-bottom:1px;">${values.regPin}</span>,
      represented by Mr.<span style="display:inline-block;min-width:150px;border-bottom:1px solid #000;padding-bottom:1px;">${fullName}</span> hereinafter referred to as "the Channel Partner"
      (which expression shall unless excluded by or repugnant to the contrary shall mean and include its successors-in-office/business and assigns).
    </p>
 
    <!-- Whereas clauses -->
    <p style="margin-bottom:5px;text-align:justify;">A. Whereas the Company is engaged in the business of marketing and development of real estate projects at various cities.</p>
    <p style="margin-bottom:5px;text-align:justify;">B. Whereas the Channel Partner has been carrying on business of advisory and consultancy services of real estate marketing.</p>
    <p style="margin-bottom:14px;text-align:justify;">C. Whereas the Company desires to take the leads from the Channel Partner and the Channel Partner has agreed to provide the leads to the Company subject to the terms and the conditions mentioned herein.</p>
 
    <!-- NOW THIS AGREEMENT -->
    <p style="margin-bottom:3px;font-weight:bold;">NOW THIS AGREEMENT WITNESSETH AND RECORD AS FOLLOWS:</p>
    <p style="margin-bottom:3px;font-weight:bold;">I. Services to be provided by Channel Partner to the Company:</p>
    <p style="margin-bottom:5px;text-align:justify;">a. Market only such projects that are identified, communicated in writing/email by the Company,</p>
    <p style="margin-bottom:5px;text-align:justify;">b. Familiarize itself with the detail of the Company, project or property including pricing, competitor mapping, amenities, proximity, and any other information required for the purpose of sourcing customers and their requirements.</p>
    <p style="margin-bottom:5px;text-align:justify;">c. Identify customers interested in specific properties as per their requirements and as per project availability from the Company. Conduct due-diligence of the Prospective Clients.</p>
    <p style="margin-bottom:5px;text-align:justify;">d. Make its best endeavours to sale various units/flat/apartments in the Project</p>
    <p style="margin-bottom:5px;text-align:justify;">e. No lead of the channel partner will be locked until or unless face to face meeting is done via client meeting, site visit or virtual meet with the company sales team in the presence of the CP. Email, WhatsApp, SMS or call correspondence done for the above lead will not be considered or entertained. Virtual meeting request will be strictly entertained from the channel partner for any outstation client.</p>
    <p style="margin-bottom:5px;text-align:justify;">f. During the face to face meeting the client need to fill the site registration form. During every visit be it first visit or revisits the channel partner need to ensure that such form is filled up in totality by the client.</p>
     <p style="margin-bottom:5px;">g. Lead lock-in period will be 30 days from the signing of the Site Registration Form and it would keep on increasing with the last face to face, at the sole discretion of the PS Sales team. Provide market information, pricing, client feedback and data every weekly/fortnightly/monthly.</p>
 
    <p style="margin-bottom:5px;">h. Follow up with customer to collect the dues.</p>
 
    <p style="margin-bottom:14px;">i. Represent the Company as an authorised Channel Partner and not a part of the company in all its dealings with prospective customers.</p>
 <p style="margin-bottom:5px;">j. The Channel Partner shall not misrepresent or mislead the customers with any offers or cash backs in any manner whatsoever. In case it is found that the channel partner or members of the channel partner is involved in such activities, the company has every right to cancel or suspend the channel partner registration on an immediate basis and also impose a penalty at the discretion of the developer. Moreover, the member from the channel partner house should also refrain from introducing him/her as a part of the developer house neither on calls or face to face meet. Any such activities if found will lead to suspension of the channel partner&#8217;s registration for a minimum of 3 months.</p>
  </div>
  <!-- ═══════════════════════════════ PAGE 5 — Agreement cont. ════════════════ -->
  <div style="padding:50px 60px;min-height:1123px;box-sizing:border-box;page-break-before:always;font-family:Arial,sans-serif;font-size:11.5px;line-height:1.65;color:#000;text-align:justify;">
 
    <p style="margin-bottom:5px;">k. At the time of booking the channel partner must ensure that the entire booking form is duly filled and the prospective client has signed &amp; submitted necessary documents which is a part of the booking formalities and the same has been handed over to the company sales team.</p>
 
    <p style="margin-bottom:5px;">The channel partner must ensure that the booking form must bear their name and signature &amp; it is duly stamped before handing over to the company sales team.</p>
 
    <p style="margin-bottom:14px;">l. The Channel Partner represents that it shall not collect any amount in excess of the Sale Price, taxes, deposits, duties and charges from the Customer and shall promptly remit all such sums to the designated account of the Company in the manner directed by the Company in writing from time to time.</p>
 
    <p style="margin-bottom:3px;font-weight:bold;">II. The Company shall provide to:</p>
    <p style="margin-bottom:5px;">a. The Channel partner with necessary product information/form/brochures and guidelines for marketing the project.</p>
    <p style="margin-bottom:5px;">b. Marketing kit will be provided to the channel partners which will have necessary collaterals for them to run campaigns on online &amp; offline platforms. Before going live on any platform the channel partner house needs to take an email approval from the developer house regarding such campaign. The price range shown in any platforms should match to the price showcased in the developer&#8217;s website.</p>
    <p style="margin-bottom:14px;">c. The channel partner team members will be provided with necessary sales training &amp; product training during the on-boarding process and during any new project launch</p>
 
    <p style="margin-bottom:3px;font-weight:bold;">III. Commercial Terms:</p>
    <p style="margin-bottom:8px;">In consideration of the services provided by the Channel Partner, the Company shall pay the Commission to the Channel Partner in the following manners: -</p>
 
    <div style="display:flex;gap:12px;margin-bottom:8px;">
      <span style="min-width:24px;font-weight:normal;">a.</span>
      <p style="margin:0;">Brokerage / Consultation fees will be paid on the total consideration (Unit + Car Parking) value and the same is payable by the Developer once the buyer has cleared the entire 10% amount on account of booking and has completed the registration of Agreement for Sale.</p>
    </div>
 
    <div style="display:flex;gap:12px;margin-bottom:8px;">
      <span style="min-width:24px;font-weight:normal;">b.</span>
      <p style="margin:0;">For all commercial Lease/Leave &amp; License/Conducting transactions company shall pay commission to the channel partner as per Company policy upon the execution and registration of the agreement as per company policy.</p>
    </div>

     <div style="display:flex;gap:12px;margin-bottom:6px;">
      <span style="min-width:16px;">c.</span>
      <p style="margin:0;">All payments to the Channel Partner shall be made in Indian Currency after deduction of applicable taxes. The payments shall at all times be subject to applicable policies, laws, orders, and regulations.</p>
    </div>
 
    <div style="display:flex;gap:12px;margin-bottom:6px;">
      <span style="min-width:16px;">d.</span>
      <p style="margin:0;">Before raising any invoices, the channel partner must confirm the status of the registry on email and post confirmation email from the company the channel partner is eligible to raise the invoices.</p>
    </div>
 
    <div style="display:flex;gap:12px;margin-bottom:6px;">
      <span style="min-width:16px;">e.</span>
      <p style="margin:0;">The Channel Partner shall raise an invoice once 10% of the Total Consideration Value is received by the company from the customer and the agreement for sale has been duly executed. Each invoice shall be delivered to the address of the company, as specified by the Company, by courier or by hand delivery. Payment will not be released for any alternate payee or mismatch between Organisation name and Cheque favouring/Beneficiary name on invoice which was provided at the time of CCP registration for individual, Proprietor, Company or Partnership Firm.</p>
    </div>

      <div style="display:flex;gap:12px;margin-bottom:6px;">
      <span style="min-width:16px;">f.</span>
      <p style="margin:0;">Subject to the fulfilment of Clause herein, the Commission will be released within 30-45 working days from the date of the receipt of such bill in original. All payments shall be made subject to deduction of tax at source.</p>
    </div>
 
  <p style="margin-bottom:6px;">g) In the event that the booking of the unit is cancelled/terminated, the Channel Partner shall forthwith within 30 days of such cancellation/termination, refund the Commission received from the Company for the sale of the unit. In the event that the Channel Partner does not refund the Commission to the Company, the Company shall, without prejudice to its right and remedies, be entitled to adjust/deduct the refundable commission from any other Commissions payable to the Channel Partner by the Company in the case of any other future prospective Customer/project whichever is earlier.</p>
 
    <p style="margin-bottom:6px;">h) The Channel Partner name must be mentioned in the Site Registration Form &amp; the booking Form. In case of over-writing, tempering or white-ink in the booking source space of the Application Form, it will not be considered valid for payment of commission. No claim for commission/fee would be entertained, in the event of the &#8216;Lead Source&#8217; name being not mentioned in both Enquiry Form and Booking Form. Subsequent insertion of the &#8216;Lead Source&#8217; name in either or both of them will not be entertained.</p>
    <p style="margin-bottom:14px;">i) In case more than one Channel Partner claims the sale of a unit, the Channel Partner&#8217;s name as specified in the booking form and site registration form only will be considered. At the sole discretion of the Company, if the Channel Partner is an existing Customer and has over-dues in instalments, the commission pay-out shall be adjusted against those over-dues.</p>
  </div>
  <!-- ═══════════════════════════════ PAGE 6 ══════════════════════════════════ -->
  <div style="padding:50px 60px;min-height:1123px;box-sizing:border-box;page-break-before:always;font-family:Arial,sans-serif;font-size:11.5px;line-height:1.65;color:#000;text-align:justify;">
 
    <p style="margin-bottom:6px;font-weight:bold;">CP Conflict Policy</p>
 
    <p style="margin-bottom:8px;"><strong>Channel Partner v/s Channel Partner:</strong> In case a prospective customer who has visited a particular project through a Channel Partner comes for a re-visit with another Channel Partner in the same project, if converted within the lock-in period the credit will go to the Channel Partner with whom the customer did a face to face meeting with the PS sales person in the 1st place. The lock-in will only be applicable to the project in discussion &amp; in case the same client visits any other project with a different Channel Partner, the lock-in of the 1st project will not be applicable in any other project.</p>
 
    <p style="margin-bottom:8px;"><strong>Channel Partner v/s Direct:</strong> In case a customer who has come first through a Channel Partner in a particular project, visits directly later in any other project within the lock-in period, the credit will go to the Channel Partner in case of any conversion.</p>
 
    <p style="margin-bottom:8px;"><strong>Direct v/s Channel Partner:</strong> In case a customer who has first visited directly in a particular project, visits through a Channel Partner in any different project, the Channel Partner will get the credit only for the project where he has arranged for the first meeting with PS Group sales representative in case of conversion.</p>
  <p style="margin-bottom:8px;"><strong>Direct v/s Channel Partner:</strong> In case a customer who has enquired about any project via digital platform / outdoor but does his/her first face to face with a PS Group sales representative through any channel partner then such lead will be granted to Channel Partner.</p>
 
    <p style="margin-bottom:8px;"><strong>Lock-in Period</strong> Please be advised that the lock-in period for all clients who have participated in face-to-face meetings with a PS Group sales representative, concerning any PS Group project, is strictly 30 days. This lock-in period begins on the date of your last meeting with the PS Group sales representative and the lead will remain active in the system as long as the client is in regular communication with the sales representative.</p>
 
    <p style="margin-bottom:6px;">&#8226; To continue the lead beyond the 30 days&#8217; period, the Channel Partner must re-arrange a face-to-face meeting within the stipulated time frame, which will renew the lock-in for the next 30 days. It is to be noted that no-email communication for renewal will be entertained unless a face-to-face meeting is arranged by Channel Partner.</p>
    <p style="margin-bottom:14px;">&#8226; Once the closed/lost message is generated from the system, the client will be open for re-visit through any other source and the Channel Partner will have no claim on the lead/client. It is the responsibility of the Channel Partner to ensure that the Company/Individual email ID is updated regularly. This is essential for the effective delivery of automated triggered communications.</p>

 <p style="margin-bottom:4px;font-weight:bold;">V. Process of Registration with the Company:</p>
 
    <p style="margin-bottom:6px;">The initiation of registration of the Channel Partner, would be the enlistment certificate/number from the Real Estate (Regulation and Development) Act, 2016.</p>
 
    <p style="margin-bottom:6px;">Channel Partner will be registered with the Company with only one CP id against one PAN card. In case the Channel Partner is a company, they will need to submit a copy of the PAN card, Names and Contact number of all the Directors of the company, details of Shareholders, Certificate of Incorporation, Articles of Association and Memorandum of Association, Board Resolution in favour of the authorized signatory authorizing him/her to sign the CCP registration form. In case of the Channel Partner is a Partnership Firm, they will need to submit a copy of the PAN card of Partnership firm, copies of the PAN cards of all the Partners, Partnership Deed, Registration Certificate of the firm Partner resolution authorizing the partner to sign the CCP registration form.</p>
 
    <p style="margin-bottom:14px;">The Channel Partner need to submit this enlistment form / agreement duly filled and signed along with necessary KYC documents as mentioned above to the company.</p>
<p style="margin-bottom:4px;font-weight:bold;">VI. Representation &amp; Warranties:</p>
    <p style="margin-bottom:6px;">The Channel Partner hereby warrants to the Company that:</p>
 
    <p style="margin-bottom:6px;">a. It is duly organized and validly existing under the laws of India and has all requisite power and authority to carry on it business.</p>
 
    <p style="margin-bottom:6px;">b. It shall exercise due care and shall comply with all legal and statutory requirements for performance of its obligation recorded herein; including registering itself as an Agent under The West Bengal Real Estate Regulatory Authority (WBRERA) is established under section 20 (1) of the Real Estate (Regulation and Development) Act, 2016 (Act No. 16 of 2016) and renewing it from time to time. The copy of the registration certificate or renewal thereof, is to be submitted to the Company prior to marketing the projects of the Company.</p>
 
    <p style="margin-bottom:6px;">c. The Channel Partner should abide by expected ethical practices by not offering/sharing part of his/her commission offered by the Company with the Customer or by way of incentive or in any other form to sales/marketing staff of the Company.</p>


  </div>
 
  <!-- ═══════════════════════════════ PAGE 7 ══════════════════════════════════ -->
  <div style="padding:50px 60px;min-height:1123px;box-sizing:border-box;page-break-before:always;font-family:Arial,sans-serif;font-size:11.5px;line-height:1.65;color:#000;text-align:justify;">
 
    <p style="margin-bottom:6px;">d. The Channel Partner is aware and agrees that as per Company&#8217;s Policy, a background verification of the Channel Partner through third party agencies and/or company employees will be conducted by the company to verify and confirm the personal, educational, work experience and information provided by the Channel Partner for the purpose of registration with the Company by way of a CP Enlistment Form / Agreement. In the event it is brought to the notice of the Company that any of the information provided by the Channel Partner is false, misleading, incomplete or incorrect, the Company, without prejudice to its other rights and remedies, be entitled to cancel the registration of the Channel Partner and all amounts due shall stand forfeited.</p>
 
    <p style="margin-bottom:6px;">e. The Channel Partner is not authorized to give any statement and/or send any written communication regarding the Company or any its Partner associates in any medium without prior written permission of the Company. In the event any such instance brought to the notice of the Company, the Company, without prejudice to the rights and remedies of the Company, reserves the right to suspend/cancel the registration of the said Channel Partner. This will also result in forfeiture of all outstanding payments due (including commissions &amp; other receivables from the Company) in addition to strict legal action by the Company.</p>
 
    <div style="display:flex;gap:12px;margin-bottom:6px;">
      <span style="min-width:16px;">g.</span>
      <p style="margin:0;">The Channel Partner is aware that as per the company&#8217;s policies, brokerage shall not be payable for transactions where the Channel Partner himself (individual and Sole Proprietor), Partners (Partnership Firm), Directors/Shareholders (Company) or their family members and/or immediate relatives of the Channel Partners have applied for/purchased a unit/s in the projects of the Company (or group companies) and accordingly the terms of payment of brokerage shall not be applicable to such transactions. In the event it is brought to the notice of the Company that brokerage has been claimed against the transactions, the company, without prejudice to is right and remedies, shall be entitled to set-off, recover, withhold, adjust or reclaim any such payments due or paid to the Channel Partner under any other transactions. The Channel Partner agrees not to raise any objection or make any claims with regard to such adjustment/set off and the claims, if any, in this regard shall be deemed to have been waived by the Channel Partner.</p>
    </div>

     <p style="margin-bottom:4px;font-weight:bold;">VI. Non-Disclosure Agreement and Brand Guidelines:</p>
 
    <p style="margin-bottom:6px;">g. The Channel Partner is aware any communication (including but not limited to print advertisement, Web, Outdoor or E-mail) carrying the Company or any project appellation or logo before publishing has to be approved by the Company or its designated associate via email.</p>
 
    <p style="margin-bottom:6px;">h. The Channel Partner is aware, any rendered view of the properties or amenities belonging to or not belonging to Company Project cannot be used by the Channel Partners unless approved by Company or its designated associate via email.</p>
 
    <p style="margin-bottom:6px;">i. The Channel Partner is aware that the brochures/ or any part thereof or any controlled circulation material shared for training or indicative purposes shall not be circulated to an external member without prior written/email approval by a Company or its designated associate.</p>
 
    <p style="margin-bottom:6px;">j. The Channel Partner is aware SMS and Email communication directly or indirectly mentioning the Project cannot be circulated either in mass or individually to any third party without explicit approval/written consent from the company or its designated associate.</p>
  <p style="margin-bottom:6px;">k. The Channel Partner is aware that the Company corporate logos cannot be used in the communication for individual projects. Only respective project logos can be used which needs to be approved by Company or its designated associate via email.</p>
 
    <p style="margin-bottom:6px;">m. The scope of agency service is fully detailed in this letter and anything done by Channel Partner beyond the scope provided in this Letter is not binding on the Company.</p>
 
    <p style="margin-bottom:6px;">n. In case of any contradiction of the above activities by the Channel Partner, the Promoter would be liable to take legal recourse and the Channel Partner would be liable for a payment of 2% Project (specific for the case) cost for the same.</p>
 
    <p style="margin-bottom:6px;">p. Rendered view of the properties or amenities belonging to or not belonging to Company Project cannot be used by the channel partners unless approved by Company designated associate.</p>
 
    <p style="margin-bottom:6px;">q. No part of the brochures or any controlled circulation material shared for training or indicative purposes shall be circulated to an external member without prior written/email approval by a Company designated associate.</p>
 
    <p style="margin-bottom:6px;">r. No SMS and Email communication directly or indirectly mentioning the Project can be circulated either in mass or individually to any third party without explicit approval/consent from the Company designated associate. Content for said approved SMS/Email cannot be changed post approval.</p>

    <p style="margin-bottom:6px;">s. Usage of any of the partners involved with the Company in any project in any written, printed, electronic or any other form of communication is strictly prohibited, unless explicitly approved in writing by a Company designated associate.</p>
    <p style="margin-bottom:14px;">t. Company corporate logos cannot be used in the communication for individual projects. Only respective project logos can be used which needs to be approved by Company designated associates.</p>
    <p style="margin-bottom:6px;">&#8226; Channel Partners can only use marketing collaterals shared by PS Group.</p>


  </div>
 
  <!-- ═══════════════════════════════ PAGE 8 ══════════════════════════════════ -->
  <div style="padding:50px 60px;min-height:1123px;box-sizing:border-box;page-break-before:always;font-family:Arial,sans-serif;font-size:11.5px;line-height:1.65;color:#000;text-align:justify;">
 
 
    <p style="margin-bottom:4px;">&#8226; All marketing collaterals &amp; social media post must include the following:</p>
    <div style="margin-left:24px;margin-bottom:8px;">
      <p style="margin-bottom:2px;">WBHIRA / RERA ID of the project</p>
      <p style="margin-bottom:2px;">WBHIRA / RERA website link</p>
      <p style="margin-bottom:2px;">WBHIRA / RERA ID of the channel partner</p>
    </div>
 
    <p style="margin-bottom:6px;">&#8226; Branding / Logo Usage in Social Media: No Social Media channel can be created in the name of PS Group and Project Name. Use the PS Group logo which is given in the official channel partner kit.</p>
 
    <p style="margin-bottom:6px;">&#8226; In case any channel partner is participating in any kinds of events &amp; promotions and displaying any project information prior written approval is necessary from the developer side.</p>
 
    <p style="margin-bottom:6px;">&#8226; Channel Partner can purchase domain in their name. Domain should not include brand name (PS Group) or project name (Vaanya). Like: vaanya-newtown.com, vaanya.online, vaanyapsgrouprealty.in, psvaanya.arfl.in</p>
  <p style="margin-bottom:8px;">psvaanya.arfl.in (as shown in the reference image below)</p>

  <div style="position:relative;margin-bottom:12px;">
  <p style="margin:0;">&#8226; or can use any other domain name apart from</p>
  <div style="position:absolute;top:85%;left:0;width:100%;height:1px;background:#000;transform:translateY(-50%);pointer-events:none;"></div>
</div>
   
 
    <!-- Reference image -->
    <div style="margin-bottom:16px;">
      <img src="${cpAgreementImg1}" style="width:100%;object-fit:contain;" />
    </div>
  <p style="margin-bottom:6px;">&#8226; Channel partners are allowed to create project landing page wherein the Channel partner logo will come first and thereafter project logo/name in the top left corner as shown in the above image.</p>
 
    <p style="margin-bottom:6px;">&#8226; Channel Partner name and logo should come at the top of the page and should be clearly mentioned. "Authorized Channel Partner" should be mentioned above beneath the logo of the channel partner.</p>

  </div>

 
 
  <!-- ═══════════════════════════════ PAGE 9 ══════════════════════════════════ -->
  <div style="padding:50px 60px;min-height:1123px;box-sizing:border-box;page-break-before:always;font-family:Arial,sans-serif;font-size:11.5px;line-height:1.65;color:#000;text-align:justify;">
 
    <!-- Disclaimer box -->
    <div style="background:#1a1a1a;color:#fff;padding:12px 16px;margin-bottom:16px;border-radius:4px;font-size:10.5px;text-align:center;">
      <strong>Disclaimer</strong> This website is not an official site and it belongs to the authorized channel partner for information purpose only.<br/>
      PROJECT RERA No: WBRERA/P/NOR/2023/000089<br/>
      <strong>Disclaimer &amp; Privacy Policy</strong>
    </div>
 
    <p style="margin-bottom:6px;">The channel partner must include Disclaimer stating that "This website is not an official site and it belongs to the authorized channel partner for information purpose only."</p>
 
    <p style="margin-bottom:6px;">Violation of Company copyright will attract stringent legal action. No usage of the Company logo, images from Company marketing material, images or logos of partners involved in the project is allowed on the partner&#8217;s website without prior written approval from the Company designated associate.</p>
 
    <p style="margin-bottom:6px;">v. All approvals have to be accorded in written or through email and no oral approvals will be solicited or accepted.</p>
 
    <p style="margin-bottom:6px;">w. The materials shared by the Company are internal documents which are solely our property and cannot be shared with any external party.</p>
 
    <p style="margin-bottom:6px;">x. No part of the final form design made for the Company or any correspondence with the Company cannot be shared by the vendor/partner and would be the sole property of the Company.</p>
 
    <p style="margin-bottom:6px;">y. The project for which the vendor/partner is working with the Company would be kept strictly confidential and limited to internal members only.</p>
 
    <p style="margin-bottom:20px;">z. Any violation of the above mentioned guidelines shall constitute a serious breach of trust, and shall lead to cancellation of commercial contract, forfeiture of all outstanding payments due (including commissions and other receivables from the Company) in addition to strict legal action by the Company and the partner companies.</p>
 
    <p style="margin-bottom:4px;font-weight:bold;">VI. CANCELLATION OF BOOKINGS</p>
 
    <p style="margin-bottom:14px;">That in case of cancellation of the booking by the Customer for whatsoever reason, no Commission will be paid to the Channel Partner. If the cancellation is made after registration of the agreement and or making 10% payment of the Total Consideration, then the Commission Charges, if already paid for that sale shall be immediately refunded by the Channel Partner upon a request made by the Company. The Channel Partner, may, by a written request to the Company seek to adjust such Commission Charges to be debited into the account of the Channel Partner and adjusted against future transactions within the prevalent financial year. The Company shall have the sole discretion to accept or reject such requests.</p>
 
    <p style="margin-bottom:4px;font-weight:bold;">VIII. Jurisdiction:</p>
    <p style="margin-bottom:14px;">This Agreement will be governed as per the Laws of India. Any dispute shall be subject to exclusive jurisdiction of the courts of Kolkata.</p>
 
    <p style="margin-bottom:4px;font-weight:bold;">IX. Indemnity:</p>
    <p style="margin-bottom:6px;">The Channel Partner shall indemnify, defend and hold harmless the Company and its officers, directors, employees, representatives and agents against any third party claim, demand, suit, action or other proceeding brought against the Company and/or them and all the damages, awards, settlements, liabilities, losses, costs and expenses to the extent that such claims, suit, action, or other proceedings is based on or arises from any deficiency in services by the Channel Partner as per Scope of Services as detailed herein or any other breach or on account of act of omission or commission done or permitted to be done by the Channel Partner or any its representatives.</p>
 
  </div>
 
  <!-- ═══════════════════════════════ PAGE 10 ══════════════════════════════════ -->
  <div style="padding:50px 60px;min-height:1123px;box-sizing:border-box;page-break-before:always;font-family:Arial,sans-serif;font-size:11.5px;line-height:1.65;color:#000;text-align:justify;">
 
    <p style="margin-bottom:14px;">Notwithstanding anything contained herein or any other documents executed or to be executed between the parties, all indemnities shall survive the expiry or termination of this form and the Channel Partner shall continue to be liable under the indemnities and agrees and undertakes to pay &amp; make good aforesaid claims, liabilities, damages, losses etc. upon demand being made by the Company.</p>
 
    <p style="margin-bottom:4px;font-weight:bold;">X. Assignment and Sub-Contracting</p>
    <p style="margin-bottom:14px;">The Channel Partner shall itself perform its obligation herein and shall not assign, transfer or sub-contract any of its rights and obligations recorded herein except with prior written permission of the Company.</p>
 
    <p style="margin-bottom:4px;font-weight:bold;">XI. Principal to Principal Agreement</p>
    <p style="margin-bottom:14px;">It is agreed to between both the parties that this arrangement is on a principal-to-principal basis and does not create any employer-employee or principal-agent relationship between the Company and the Channel Partner.</p>
 
    <p style="margin-bottom:30px;">IN WITNESS WHEREOF the parties hereto have caused this Agreement to be executed on the day year first above written.</p>
 
    <p style="margin-bottom:12px;font-size:14px;font-weight:bold;">PS GROUP REALTY LIMITED</p>
 
    <img src="${familyLogoBase64}" style="height:70px;object-fit:contain;" />
 
  </div>

</div>`;
}
