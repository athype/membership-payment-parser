const fs = require("node:fs");
const path = require("path");

const inputFilePath = path.join(__dirname, "tikkie_data2025.csv");
const outputFilePath = path.join(__dirname, "parsed_results.csv");

function parseCsv() {
    try {
        const fileContent = fs.readFileSync(inputFilePath, "utf-8");

        const lines = fileContent.trim().split("\n");
        const headers = lines[0].split(",");
        const dataRows = lines.slice(1);

        const referenceIndex = headers.indexOf("Reference");
        const totalTimesPaidIndex = headers.indexOf("Total times paid");

        const parsedData = dataRows
            .map(row => row.split(","))
            .filter(row => row[totalTimesPaidIndex] === "1")
            .map(row => {
                const reference = row[referenceIndex];
                return reference.startsWith("inv") ? reference.substring(3) : reference;
            });

        fs.writeFileSync(outputFilePath, "PaidReference\n" + parsedData.join("\n"), "utf-8");

        console.log(`Processing complete. Found ${parsedData.length} matching records.`);
        console.log(`Results saved to ${outputFilePath}`);
    } catch (error) {
        console.error("Error processing CSV file:", error);
    }
}

parseCsv();