function openTool(toolName) {
    document.getElementById('modalTitle').innerText = toolName;
    document.getElementById('toolModal').style.display = 'flex';
    document.getElementById('resultBox').innerHTML = '';
    document.getElementById('videoUrlInput').value = '';
}

function closeTool() {
    document.getElementById('toolModal').style.display = 'none';
}

function processToolAction() {
    const inputVal = document.getElementById('videoUrlInput').value;
    const resultBox = document.getElementById('resultBox');
    const toolName = document.getElementById('modalTitle').innerText;

    if (!inputVal) {
        resultBox.innerHTML = '<p style="color: red;">Pehle kuch input toh daaliye!</p>';
        return;
    }

    resultBox.innerHTML = `<p style="color: blue;">Processing ${toolName}... Please wait...</p>`;

    setTimeout(() => {
        resultBox.innerHTML = `
            <div style="background: #e0f2f1; padding: 10px; border-radius: 5px;">
                <p style="color: green; font-weight: bold;">✔ ${toolName} Completed Successfully!</p>
                <p style="font-size: 12px; word-break: break-all; margin-top: 5px;">Input: ${inputVal}</p>
                <div style="margin-top: 8px; font-size: 12px; background: #fff; padding: 5px; border: 1px solid #ccc; text-align: left;">
                    <b>Sample Result:</b><br>
                    - Status: Generated / Extracted<br>
                    - Data: Success Output Ready
                </div>
            </div>
        `;
    }, 1500);
}
