// Create an object representing a SIMO email Signature

const defaultSignature ={
    id: "default",
    title: "Default Signature", 
    description: "Standart SIMO employee signature with contact details",
    category: "Standart",
    isActive: true
}

// Access and display properties using dot notion
console.log("Signature ID:", defaultSignature.id);
console.log("Signature Title:", defaultSignature.title);
console.log("Category:", defaultSignature.category);
console.log("Is Active:", defaultSignature.isActive);


// Access property using bracket notation
console.log("Description:", defaultSignature["description"]);


// Check the type of the entire object
console.log("Type of defaulSignature:", typeof defaultSignature);

const allSignatures = [
    {
        id: "default",
        title: "Default Signature",        
        category: "Standard",
        isActive: true
    },
    {
        id: "legalfooter",
        title: "Legal Footer",
        category: "Standard",
        isActive: true
    },
    {
        id: "custom",
        title: "Custom Signature",
        catergory: "Personal",
        isActive: false
    }
];

// Display array information
console.log("\n--- Array of Signatures---");
console.log("Total signatures:", allSignatures.length);


// Access Individual signatures
console.log("\nFirst signature:", allSignatures[0].title);
console.log("Second Signature:", allSignatures[1].title);
console.log("Third Signature:", allSignatures[2].title);


//Access specific properties
console.log("\nFirst signature ID:", allSignatures[0].id);
console.log("Is third signature avtive?", allSignatures[2].isActive);
