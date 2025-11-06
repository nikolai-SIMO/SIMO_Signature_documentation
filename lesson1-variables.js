const companyName = "SIMO GmbH";
const companyAddress = "Würzburger Straße 152, 63743 Aschaffenburg";
const signatureCount = 2;
let currentSignature = "default";
const legalFooterRequired = false;

console.log("Company Name:", companyName, "| Type:", typeof companyName);
console.log("Address:", companyAddress, "| Type:", typeof companyAddress);
console.log("Signature Count:", signatureCount, "| Type:", typeof signatureCount);
console.log("Current Signature:", currentSignature, "| Type:", typeof currentSignature);
console.log("Legal Footer Required:", legalFooterRequired, "| Type:", typeof legalFooterRequired);

currentSignature = "legalfooter";
console.log("Updated Current Signature:", currentSignature);