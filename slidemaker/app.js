// DİQQƏT: API_KEY yalnız bir dəfə yazılmalıdır!
const API_KEY = "AIzaSyCs4ZD8OKTS3p0JEY2FyK1jf4t5lTBoFSw"; 
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;

async function createPresentation() {
    const promptValue = document.getElementById('prompt').value;
    const style = document.getElementById('styleSelector').value;
    const canvas = document.getElementById('canvas');
    const btn = document.getElementById('magicBtn');

    if (!promptValue) {
        alert("Zəhmət olmasa mövzu daxil edin!");
        return;
    }

    btn.innerText = "AI Sənəti Yaradır...";
    btn.disabled = true;

    const aiInstruction = `Sən professional dizayner və təqdimatçısan. '${promptValue}' mövzusunda 4 slayddan ibarət Azərbaycan dilində məzmun hazırla. Cavabı YALNIZ bu JSON formatında qaytar: [{"title": "...", "content": "..."}]`;

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{ parts: [{ text: aiInstruction }] }]
            })
        });

        const data = await response.json();
        
        if (data.candidates && data.candidates[0].content.parts[0].text) {
            let aiText = data.candidates[0].content.parts[0].text;
            
            // JSON-u mətndən ayırmaq üçün təmizlik
            const start = aiText.indexOf('[');
            const end = aiText.lastIndexOf(']') + 1;
            const cleanJson = aiText.substring(start, end);
            const slides = JSON.parse(cleanJson);

            renderSlides(slides, style);
        } else {
            throw new Error("AI cavab vermədi.");
        }

    } catch (error) {
        console.error("Xəta:", error);
        alert("Bağlantı kəsildi. VPN yoxlayın və ya konsola baxın.");
    } finally {
        btn.innerText = "Sənəti Yarat ✨";
        btn.disabled = false;
    }
}

function renderSlides(slides, style) {
    const canvas = document.getElementById('canvas');
    canvas.innerHTML = ""; // Köhnə slaydları təmizlə

    slides.forEach((s, i) => {
        const card = document.createElement('div');
        // Seçilən stili (cyberpunk, glassmorphism və s.) klass kimi əlavə edirik[cite: 1]
        card.className = `slide-card ${style}`;
        card.style.animationDelay = `${i * 0.2}s`;
        card.innerHTML = `
            <div class="slide-number">SLAYD 0${i + 1}</div>
            <h2>${s.title}</h2>
            <p>${s.content}</p>
        `;
        canvas.appendChild(card);
    });
}