const capitalData = {
    georgia: {
        name: "Tbilisi",
        image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/65/bf/b9/caption.jpg?w=1200&h=-1&s=1",
        description: "Tbilisi, the capital of Georgia, is a vibrant city nestled along the Mtkvari River. Founded in the 5th century, it's known for its diverse architecture, cobblestone streets, and warm sulfur baths that gave the city its name ('Tbili' means warm).",
        landmarks: [
            "Narikala Fortress - Ancient citadel overlooking the city",
            "Holy Trinity Cathedral (Sameba) - Largest Orthodox cathedral in the Caucasus",
            "Old Town (Abanotubani) - Historic sulfur bath district",
            "Bridge of Peace - Modern glass pedestrian bridge",
            "Rustaveli Avenue - Main thoroughfare with theaters and museums"
        ]
    },
    armenia: {
        name: "Yerevan",
        image: "https://www.wanderlustmagazine.com/wp-content/uploads/2023/11/cropped-shutterstock_1450464164-scaled.jpg",
        description: "Yerevan, one of the world's oldest continuously inhabited cities, serves as Armenia's capital. Known as the 'Pink City' due to its rose-colored volcanic stone buildings, it offers stunning views of Mount Ararat and a rich cultural heritage spanning nearly 3,000 years.",
        landmarks: [
            "Republic Square - Grand central plaza with musical fountains ",
            "Cascade Complex - Massive limestone stairway with art galleries",
            "Matenadaran - Ancient manuscript repository",
            "Armenian Genocide Memorial - Tsitsernakaberd memorial complex",
            "Vernissage Market - Open-air arts and crafts market"
        ]
    },
    azerbaijan: {
        name: "Baku",
        image: "https://www.azal.az/_next/static/media/Background_d3887632a5.png",
        description: "Baku, the capital of Azerbaijan, is a stunning blend of ancient history and modern architecture on the Caspian Sea coast. The city seamlessly combines its UNESCO-listed medieval old town with futuristic skyscrapers like the iconic Flame Towers.",
        landmarks: [
            "Flame Towers - Iconic trio of skyscrapers",
            "Old City (Icherisheher) - UNESCO World Heritage walled city",
            "Maiden Tower - Ancient stone tower and symbol of Baku",
            "Heydar Aliyev Center - Zaha Hadid's architectural masterpiece",
            "Baku Boulevard - Scenic waterfront promenade"
        ]
    },
    russia: {
        name: "Pyatigorsk (North Caucasus)",
        image: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Pyatigorsk._View_from_Mashuk_mountain_PA140042_2405.jpg",
        description: "Pyatigorsk is a major city in Russia's North Caucasus region, famous for its mineral springs and stunning mountain views. Named after Mount Beshtau ('Five Mountains'), it has been a popular spa resort since the 19th century and is associated with the poet Mikhail Lermontov.",
        landmarks: [
            "Mount Mashuk - Iconic mountain with cable car",
            "Proval Lake - Underground karst lake in a cave",
            "Lermontov Gallery - Historic concert hall and gallery",
            "Eagle Sculpture - Symbol of the Caucasian Mineral Waters",
            "Diana's Grotto - Historic grotto in Tsvetnik Park"
        ]
    },
    abkhazia: {
        name: "Sukhumi",
        image: "https://cdn.restgeo.com/static/image/detail/abhaziya/dostoprimechatelnosti-suhuma/thumbnail/728x485/naberezhnaya.jpg",
        description: "Sukhumi, the capital of Abkhazia, is a historic Black Sea port city with a subtropical climate. Founded by Greek colonists as Dioscurias, it features palm-lined boulevards, Soviet-era architecture, and remnants of its ancient past along the scenic waterfront.",
        landmarks: [
            "Sukhumi Botanical Garden - One of the oldest in the Caucasus",
            "Besleti Bridge - Medieval stone arch bridge",
            "Sukhumi Lighthouse - Historic 19th-century lighthouse",
            "Abkhazian State Museum - Regional history and archaeology",
            "Sukhumi Embankment - Scenic seaside promenade"
        ]
    },
    "south-ossetia": {
        name: "Tskhinvali",
        image: "https://civil.ge/wp-content/uploads/2022/01/tskhinvali.png",
        description: "Tskhinvali is the capital of South Ossetia, situated in the Greater Caucasus mountains. The city has ancient roots dating back to the Bronze Age and serves as the political and cultural center of the region, surrounded by dramatic mountain landscapes.",
        landmarks: [
            "Tskhinvali Synagogue - Historic Jewish heritage site",
            "South Ossetia State Museum - Regional cultural exhibits",
            "Freedom Square - Central city square",
            "Monument to the Victims of the Georgian Aggression",
            "Surrounding Caucasus Mountains - Scenic natural beauty"
        ]
    }
};

const panel = document.getElementById('capitalPanel');
const overlay = document.getElementById('panelOverlay');
const closeBtn = document.getElementById('panelClose');
const panelTitle = document.getElementById('panelTitle');
const capitalImage = document.getElementById('capitalImage');
const capitalInfo = document.getElementById('capitalInfo');

document.querySelectorAll('.flag-image').forEach(flagImage => {
    flagImage.addEventListener('click', () => {
        const country = flagImage.dataset.country;
        const data = capitalData[country];

        console.log("data", data)
        
        if (data) {
            panelTitle.textContent = data.name;
            capitalImage.innerHTML = `<img src="${data.image}" alt="${data.name}" onerror="this.src='https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80'">`;
            
            let landmarksList = data.landmarks.map(l => `<li>${l}</li>`).join('');
            
            capitalInfo.innerHTML = `
                <h4>About ${data.name}</h4>
                <p>${data.description}</p>
                <div class="landmarks">
                    <h5>Main Landmarks & Symbols</h5>
                    <ul>${landmarksList}</ul>
                </div>
            `;
            
            panel.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

function closePanel() {
    panel.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

closeBtn.addEventListener('click', closePanel);
overlay.addEventListener('click', closePanel);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closePanel();
    }
});
