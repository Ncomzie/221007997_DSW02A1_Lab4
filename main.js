function compareTexts() {
    const expectedLines = document.getElementById("expected").value.trim();
    const actualLines = document.getElementById("actual").value.trim();
    const result = document.getElementById("result");
    result.innerHTML = "";

    
    if (expectedLines === "" && actualLines === "") {
        result.innerHTML = "<li>Please enter text in both areas.</li>";
        return;
    }

    const expectedText = expectedLines.split("\n");
    const actualText = actualLines.split("\n");

    let lineDifferences = 0;
    let totalLines = Math.max(expectedText.length, actualText.length);

    
    let differencesList = document.createElement("ol");
    differencesList.id = "differences";

    
    for (let i = 0; i < totalLines; i++) {
        const line1 = expectedText[i] || "";
        const line2 = actualText[i] || "";

        if (line1 !== line2) {
            lineDifferences++;

            let listItem = document.createElement("li");
            listItem.textContent = `Line ${i + 1}: Expected "${line1}" but got "${line2}"`;
            differencesList.appendChild(listItem);
        }
    }

    
    if (expectedText.length !== actualText.length) {
        let lengthItem = document.createElement("li");
        lengthItem.textContent = `Number of lines differs. Expected: ${expectedText.length}, Actual: ${actualText.length}`;
        differencesList.appendChild(lengthItem);
    }

    
    if (lineDifferences > 0 || expectedText.length !== actualText.length) {
        differencesList.className = "change";

        let message = document.createElement("p");
        message.textContent = "Texts are different";
        message.className = "change";

        result.appendChild(message);
        result.appendChild(differencesList);
    } else {
        let noDiffItem = document.createElement("li");
        noDiffItem.textContent = "No differences found";
        result.className = "nochange";
        result.appendChild(noDiffItem);
    }
}

function clearFields() {
    document.getElementById("expected").value = "";
    document.getElementById("actual").value = "";
    document.getElementById("result").innerHTML = "";
    document.getElementById("result").className = "";
}

document.getElementById("compare-btn").addEventListener("click", compareTexts);
document.getElementById("clear-btn").addEventListener("click", clearFields);