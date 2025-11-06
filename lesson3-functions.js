// Task: Create Functions for signature operations

//Function 1: Get signature ID
function getSignatureById(signatures, id) {
    for (let i = 0; i < signatures.length; i++) {
        if (signatures[i].id === id) {
            return signatures[i];

        }
    }
    return null; // Return null if not found
}

//Function 2: Count active signatures
function countActiveSignatures(signatures) {
    let count = 0;
    for (let i = 0; i < signatures.length; i++) {
        if (signatures[i].isActive ===true) {
            count =count +1;
        }
    }
    return count;
}


// Function 3: Display signature info (no return value)
function displaySignatureInfo(signature) {
    console.log("ID:", signature.id);
    console.log("Title:", signature.title);
    console.log("Category:", signature.category);
    console.log("Active:", signature.isActive);
}

// Test data
const testSignatures = [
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
        category: "Personal",
        isActive: false
    }
];

//Test the function
console.log("--Testing Functions ---\n");

// Test Function 1
const foundSignature = getSignatureById(testSignatures, "legalfooter");
console.log("Found signature:", foundSignature.title);

// Test Function 2
const activeCount = countActiveSignatures(testSignatures);
console.log("\nActive signatures count:", activeCount);

// Test Function 3
console.log("\nDisplaying signature details:");
displaySignatureInfo(testSignatures[0]);

// Task 3b: Rewrite functions using arrow syntax

console.log("\n--- Arrow Function Examples ---\n!");

// Arrow function 1: Simple Transformation
const getSignatureTitle = (signature) => signature.title;

// Arrow function 2: Filter active signatures
const getActiveSignatures = (signatures) => {
    return signatures.filter(sig => sig.isActive);
};

// Arrow function 3: Format signature display (implicit return)
const formatSignature = (sig) => `${sig.id}: ${sig.title} (${sig.category})`;

// Test arrow functions
const testSig = testSignatures[0];
console.log("Title only:", getSignatureTitle(testSig));

const activeOnes = getActiveSignatures(testSignatures);
console.log("\nActive signatures:", activeOnes.length);

console.log("\nFormatted signatures:");
testSignatures.forEach(sig => console.log(formatSignature(sig)));
