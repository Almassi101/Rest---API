// REST API Kaart – gemaakt door Ahmed

let kaart, markers = [];


const locaties = [
  "Roermond Bredeweg 235",
  "Roermond Kasteel Hillenraedtstraat 1",
  "Roermond Kerkeveldlaan 1",
  "Roermond Marathonlaan 4",
  "Venlo Groenveldsingel 40",
  "Venlo Hagerhofweg 15",
  "Venray Henri Dunantstraat 40",
  "Weert Drakesteyn 5"
];


async function toonKaart(array) {
    if (!kaart) {
        kaart = L.map('map').setView([51.2, 6.0], 9);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap contributors' }).addTo(kaart);
    }

    
    markers.forEach(m => kaart.removeLayer(m));
    markers = [];

    for (const locatie of array) {
        try {
            const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(locatie)}`);
            const data = await res.json();
            if (!data.length) continue;
            const { lat, lon } = data[0];
            markers.push(L.marker([lat, lon]).addTo(kaart).bindPopup(locatie));
        } catch (err) {
            console.error("Fout bij ophalen locatie:", locatie, err);
        }
    }

    if (markers.length) kaart.fitBounds(L.featureGroup(markers).getBounds());
}


async function zoek() {
    const term = document.getElementById('zoekInput').value.toLowerCase().trim();
    await toonKaart(term ? locaties.filter(l => l.toLowerCase().includes(term)) : locaties);
}


toonKaart(locaties);


document.getElementById('zoekBtn').onclick = zoek;
document.getElementById('zoekInput').onkeyup = e => { if (e.key === "Enter") zoek(); };
