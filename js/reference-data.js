/*
 * Reference tables are deliberately explicit. They are not an MCA-issued,
 * exhaustive technical specification. See README.md for provenance and caveats.
 */
export const STATE_CODES = Object.freeze({
  AN: "Andaman and Nicobar Islands", AP: "Andhra Pradesh", AR: "Arunachal Pradesh",
  AS: "Assam", BR: "Bihar", CH: "Chandigarh", CG: "Chhattisgarh",
  DD: "Daman and Diu (historical)", DL: "Delhi", DN: "Dadra and Nagar Haveli (historical)",
  GA: "Goa", GJ: "Gujarat", HP: "Himachal Pradesh", HR: "Haryana",
  JH: "Jharkhand", JK: "Jammu and Kashmir", KA: "Karnataka", KL: "Kerala",
  LD: "Lakshadweep", MH: "Maharashtra", ML: "Meghalaya", MN: "Manipur",
  MP: "Madhya Pradesh", MZ: "Mizoram", NL: "Nagaland", OD: "Odisha",
  OR: "Odisha (historical code)", PB: "Punjab", PY: "Puducherry", RJ: "Rajasthan",
  SK: "Sikkim", TN: "Tamil Nadu", TS: "Telangana", TR: "Tripura",
  UK: "Uttarakhand", UP: "Uttar Pradesh", WB: "West Bengal"
});
export const COMPANY_TYPES = Object.freeze({
  PTC: "Private company", PLC: "Public company", OPC: "One Person Company",
  NPL: "Not-for-profit company", GOI: "Government of India company",
  SGC: "State Government company", FTC: "Foreign subsidiary company",
  GAP: "Guarantee/association, public", GAT: "Guarantee/association, private",
  ULL: "Unlimited liability, public", ULT: "Unlimited liability, private"
});