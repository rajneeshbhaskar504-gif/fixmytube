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
// Jab user AI Local Video Cloner par click kare
function openLocalCloner() {
    document.getElementById('modalTitle').innerText = 'AI Local Video Cloner';
    document.getElementById('toolModal').style.display = 'flex';
    
    // Yahan hum text input ki jagah file upload input dikhayenge
    document.getElementById('resultBox').innerHTML = '';
    document.getElementById('videoUrlInput').style.display = 'none'; // text input chhupayein
    
    // Agar file input pehle se nahi hai toh banayein
    let fileInput = document.getElementById('localFileInput');
    if (!fileInput) {
        fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.id = 'localFileInput';
        fileInput.accept = 'video/*'; // Sirf video files ke liye
        fileInput.style.margin = '15px 0';
        document.getElementById('modalTitle').insertAdjacentElement('afterend', fileInput);
    } else {
        fileInput.style.display = 'block';
    }
}

// Local Video Process karne ke liye
function processToolAction() {
    const title = document.getElementById('modalTitle').innerText;
    const resultBox = document.getElementById('resultBox');

    if (title === 'AI Local Video Cloner') {
        const fileInput = document.getElementById('localFileInput');
        if (!fileInput || fileInput.files.length === 0) {
            resultBox.innerHTML = '<p style="color: red;">Pehle phone se koi video select karein!</p>';
            return;
        }
        
        const fileName = fileInput.files[0].name;
        resultBox.innerHTML = `<p style="color: blue;">Uploading & Cloning "${fileName}"...</p>`;

        setTimeout(() => {
            resultBox.innerHTML = `
                <div style="background: #e0f2f1; padding: 10px; border-radius: 5px;">
                    <p style="color: green; font-weight: bold;">✔ Local Video Cloned Successfully!</p>
                    <p style="font-size: 12px; margin-top: 5px;">File: ${fileName}</p>
                    <button style="margin-top: 8px; background: #00897b; color: white; border: none; padding: 5px 10px; border-radius: 3px;" onclick="alert('Cloned video downloaded to phone!')">Download Processed Video</button>
                </div>
            `;
        }, 2000);
    }
}
