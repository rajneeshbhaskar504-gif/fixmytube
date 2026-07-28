function openTool(toolName) {
    document.getElementById('modalTitle').innerText = toolName;
    document.getElementById('toolModal').style.display = 'flex';
    document.getElementById('resultBox').innerHTML = '';
    document.getElementById('videoUrlInput').value = '';
}

function closeTool() {
    document.getElementById('toolModal').style.display = 'none';
}

function processVideo() {
    const url = document.getElementById('videoUrlInput').value;
    const resultBox = document.getElementById('resultBox');

    if (!url) {
        resultBox.innerHTML = '<p style="color: red;">Pehle koi link toh daaliye!</p>';
        return;
    }

    resultBox.innerHTML = '<p style="color: blue;">Processing video with AI... Please wait...</p>';

    setTimeout(() => {
        resultBox.innerHTML = `
            <div style="background: #e0f2f1; padding: 10px; border-radius: 5px;">
                <p style="color: green; font-weight: bold;">✔ Video Successfully Cloned/Processed!</p>
                <p style="font-size: 12px; word-break: break-all;">Link: ${url}</p>
                <button style="margin-top: 5px; background: #00897b; color: white; border: none; padding: 5px 10px; border-radius: 3px;" onclick="alert('Download started!')">Download Cloned Video</button>
            </div>
        `;
    }, 2000);
}
