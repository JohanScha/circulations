let lat = 48.6826;
let lon = 6.1621;

async function position() {
    try {
        const reponse = await fetch('https://ipapi.co/json/');
        const geo = await reponse.json();
        if (geo.city == 'Nancy') {
            lat = geo.latitude;
            lon = geo.longitude;
            document.getElementById('position').innerHTML = 'Position : Nancy';
        } else {
            document.getElementById('position').innerHTML = 'Vous êtes à ' + geo.city + ', on prend l\'IUT Charlemagne';
        }
    } catch (e) {
        document.getElementById('position').innerHTML = 'Géolocalisation impossible, on prend l\'IUT Charlemagne';
    }
}

async function meteo() {
    const url = 'https://www.infoclimat.fr/public-api/gfs/json?_ll=' + lat + ',' + lon + '&_auth=ARsDFFIsBCZRfFtsD3lSe1Q8ADUPeVRzBHgFZgtuAH1UMQNgUTNcPlU5VClSfVZkUn8AYVxmVW0Eb1I2WylSLgFgA25SNwRuUT1bPw83UnlUeAB9DzFUcwR4BWMLYwBhVCkDb1EzXCBVOFQoUmNWZlJnAH9cfFVsBGRSPVs1UjEBZwNkUjIEYVE6WyYPIFJjVGUAZg9mVD4EbwVhCzMAMFQzA2JRMlw5VThUKFJiVmtSZQBpXGtVbwRlUjVbKVIuARsDFFIsBCZRfFtsD3lSe1QyAD4PZA%3D%3D&_c=19f3aa7d766b6ba91191c8be71dd1ab2';
    document.getElementById('lienMeteo').href = url;
    document.getElementById('lienMeteo').innerHTML = url;
    try {
        const reponse = await fetch(url);
        const data = await reponse.json();
        for (const date in data) {
            const d = new Date(date.replace(' ', 'T') + 'Z');
            if (date.startsWith('20') && d > new Date()) {
                const p = data[date];
                let texte = d.toLocaleString() + ' : ' + Math.round(p.temperature['2m'] - 273.15) + ' °C';
                if (p.pluie > 0.5) {
                    texte += ' 🌧️';
                }
                if (p.vent_moyen['10m'] > 30) {
                    texte += ' 💨';
                }
                document.getElementById('meteo').innerHTML = texte;
                return;
            }
        }
    } catch (e) {
        document.getElementById('meteo').innerHTML = 'Météo indisponible';
    }
}

async function air() {
    try {
        const reponse = await fetch(document.getElementById('lienAir').href);
        const data = await reponse.json();
        const icones = { 'Bon': '🟢', 'Moyen': '🟡', 'Dégradé': '🟠', 'Mauvais': '🔴', 'Très mauvais': '🟣', 'Extrêmement mauvais': '⚫' };
        for (const f of data.features) {
            const a = f.attributes;
            if (new Date(a.date_ech).toDateString() == new Date().toDateString()) {
                document.getElementById('air').innerHTML = (icones[a.lib_qual] || '⚪') + ' ' + a.lib_qual + ' (' + new Date(a.date_ech).toLocaleDateString() + ')';
            }
        }
    } catch (e) {
        document.getElementById('air').innerHTML = 'Qualité de l\'air indisponible';
    }
}

async function velos(carte) {
    try {
        const rep1 = await fetch(document.getElementById('lienStations').href);
        const stations = await rep1.json();
        const rep2 = await fetch(document.getElementById('lienStatus').href);
        const status = await rep2.json();
        document.getElementById('velos').innerHTML = 'Mis à jour le ' + new Date(status.last_updated * 1000).toLocaleString();
        for (const s of stations.data.stations) {
            const etat = status.data.stations.find(x => x.station_id == s.station_id);
            L.marker([s.lat, s.lon]).addTo(carte).bindPopup(s.name + '<br>Vélos : ' + etat.num_bikes_available + '<br>Places : ' + etat.num_docks_available);
        }
    } catch (e) {
        document.getElementById('velos').innerHTML = 'Vélos indisponibles';
    }
}

async function demarrer() {
    await position();
    const carte = L.map('carte').setView([lat, lon], 14);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(carte);
    L.circle([lat, lon], { radius: 50, color: 'red' }).addTo(carte).bindPopup('Vous êtes ici');
    meteo();
    air();
    velos(carte);
}

demarrer();
