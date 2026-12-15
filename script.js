// UPDATED 5-HUB DATABASE
const hubData = {
  sapporo: {
    region: "Hokkaido",
    title: "Sapporo Hub",
    accommodation: {
      dates: "Jan 6 – Jan 10 (4 Nights)",
      desc: "Château Hiragishi in Hiragishi, Toyohira-ku — a quiet residential base on the Namboku subway line, a short drive from Sapporo Kokusai and Jozankei, and a straight run down to Rusutsu.",
      address: "平岸４条８丁目５−１ シャトーひらぎし, Sapporo, Hokkaido, Japan",
      info: [
        "Check-in: Jan 6, 2027",
        "Check-out: Jan 10, 2027",
        "Status: Booked (Booking.com)"
      ]
    },
    food: [
      {
        name: "Nijo Market (Kaisendon)",
        note: "Central Sapporo seafood market — uni, crab, and salmon roe bowls for breakfast before heading to the hill.",
        map: "https://maps.google.com/?q=Nijo+Market+Sapporo"
      },
      {
        name: "Ganso Ramen Yokocho, Susukino",
        note: "Narrow alley of tiny ramen counters — classic Sapporo miso ramen after a powder day.",
        map: "https://maps.google.com/?q=Ganso+Ramen+Yokocho+Sapporo"
      }
    ],
    onsens: [
      {
        day: "Jan 7 — Sapporo Kokusai",
        name: "Hoheikyo Onsen (Jozankei)",
        note: "About 20 min from the resort, on the way back. Huge open-air baths with free-flowing water, gender-separated. Known for its curry. ¥1,300 adults, 10:00–22:30.",
        map: "https://maps.google.com/?q=Hoheikyo+Onsen"
      },
      {
        day: "Jan 8 — Rusutsu",
        name: "Jozankei Onsen",
        note: "On the drive home via the Nakayama Pass route (confirm the road on the day). Many ryokan offer day bathing.",
        map: "https://maps.google.com/?q=Jozankei+Onsen"
      },
      {
        day: "Jan 9 — Asarigawa",
        name: "Asarigawa Onsen Hotel",
        note: "Day bathing 11:00–20:00 (last entry 19:30), a 4 min walk from the ski area.",
        map: "https://maps.google.com/?q=Asarigawa+Onsen+Hotel"
      }
    ],
    highlights: [
      {
        name: "Odori Park & Susukino",
        note: "Downtown Sapporo for winter lights and nightlife, a few stops north on the Namboku line from Hiragishi.",
        map: "https://maps.google.com/?q=Odori+Park+Sapporo"
      }
    ]
  },
  morioka: {
    region: "Iwate / Tohoku",
    title: "Morioka Central Hub",
    accommodation: {
      dates: "Jan 10 – Jan 14 (4 Nights)",
      desc: "Central Morioka base in Minami-Odori, near Morioka Castle Site Park and the Nakatsu River, with fast road access to Appi Kogen, Geto Kogen, and Shimokura.",
      address: "南大通１丁目２−７ 2F, Morioka, Iwate, Japan",
      info: [
        "Check-in: Jan 10, 2027",
        "Check-out: Jan 14, 2027",
        "Transit: Morioka Station is ~25 min walk or a short taxi ride",
        "Status: Booked (Booking.com)"
      ],
      entry: [
        {
          heading: "How to unlock (open) the door",
          steps: [
            "Touch the remote lock (black rectangle) on the front door → a number will be displayed and ready for input.",
            "Enter the front door password, then touch \"✓\" → if correct, the numbers flash green and the door unlocks. If incorrect, the numbers flash orange.",
            "\"X\" is the cancel button — use it if you make a mistake."
          ]
        },
        {
          heading: "How to lock (close) the door",
          steps: [
            "Touch the remote lock (black rectangle) on the front door → a number will be displayed and ready for input.",
            "Touch \"✓\" → the numbers flash green and the door locks."
          ]
        }
      ]
    },
    food: [
      {
        name: "Seiroukan (Morioka Reimen)",
        note: "Famous chewy cold noodles in rich beef broth—Morioka's signature dish.",
        map: "https://maps.google.com/?q=Seiroukan+Morioka"
      },
      {
        name: "Pyonpyonsha Station Branch",
        note: "Great Yakiniku & Reimen combo right at Morioka Station.",
        map: "https://maps.google.com/?q=Pyonpyonsha+Morioka"
      },
      {
        name: "Izakaya Sai",
        note: "The standout, about a minute's walk away. Highly rated by locals and visitors for seasonal small plates and good sake; staff are very welcoming even without a shared language. Book a night ahead — listed hours look limited (closed Sun, Mon and Wed), so check which of our nights it's open.",
        map: "https://maps.google.com/?q=Izakaya+Sai+Morioka"
      },
      {
        name: "Seizo (Morioka Bus Center)",
        note: "Izakaya upstairs in the Bus Center with a strong local sake selection. The Bus Center also has a small food hall — an easy option on a tired night.",
        map: "https://maps.google.com/?q=Morioka+Bus+Center"
      },
      {
        name: "Public & Bar Heim",
        note: "Small bar a few minutes' walk away, known for whisky and creative cocktails.",
        map: "https://maps.google.com/?q=Bar+Heim+Morioka"
      },
      {
        name: "ANCHOR (Hachimancho)",
        note: "Retro late-night bar in Hachimancho with a friendly owner.",
        map: "https://maps.google.com/?q=ANCHOR+Hachimancho+Morioka"
      },
      {
        name: "Kanto",
        note: "Cosy izakaya closer to Odori, focused on fish and sake.",
        map: "https://maps.google.com/?q=Kanto+Izakaya+Morioka"
      },
      {
        name: "Uomusubi",
        note: "Cosy izakaya closer to Odori, focused on fish and sake.",
        map: "https://maps.google.com/?q=Uomusubi+Morioka"
      },
      {
        name: "Hachimancho Bar District",
        note: "Morioka's old-school bar district, a few minutes' walk away: small counter bars, snack bars and izakaya in older buildings around Morioka Hachimangu shrine. Very much the small, traditional style we're after.",
        map: "https://maps.google.com/?q=Hachimancho+Morioka"
      },
      {
        name: "Odori & Saien",
        note: "The main dining and bar streets, about a 10–15 minute walk away.",
        map: "https://maps.google.com/?q=Odori+Morioka"
      }
    ],
    onsens: [
      {
        day: "Jan 11 (Mon) — Appi",
        name: "Appi Onsen Shirakaba no Yu",
        note: "At the resort. ¥1,400 including towel.",
        map: "https://maps.google.com/?q=Appi+Onsen+Shirakaba+no+Yu"
      },
      {
        day: "Jan 12 (Tue) — Geto Kogen",
        name: "Usagimori no Yu",
        note: "Slope-side with a big open-air bath. Strict tattoo policy.",
        map: "https://maps.google.com/?q=Geto+Kogen+Usagimori+no+Yu",
        warning: "A 2021 source says weekday day bathing is only 11:00–13:00 — check current hours."
      },
      {
        day: "Jan 13 (Wed) — Shimokura",
        name: "Tsunagi Onsen",
        note: "On the drive back to Morioka, overlooking Lake Gosho. Aishinkan has many baths.",
        map: "https://maps.google.com/?q=Tsunagi+Onsen+Aishinkan"
      },
      {
        day: "Optional",
        name: "Nyuto Onsen — Tsurunoyu",
        note: "Day bathing 10:30–15:00 (last entry 14:00), ¥1,000. Only works if we cut a ski day short.",
        map: "https://maps.google.com/?q=Tsurunoyu+Onsen",
        warning: "Sources disagree on the closing day (Tue vs Wed) — check before going."
      }
    ],
    highlights: [
      {
        name: "Morioka Castle Site Park (Iwayama)",
        note: "Historic castle ruins about 5–10 minutes' walk away, with panoramic winter views over the city and Mount Iwate.",
        map: "https://maps.google.com/?q=Morioka+Castle+Site+Park"
      },
      {
        name: "Konyacho & the Nakatsu River",
        note: "Old merchant streets along the Nakatsu River, close to the stay. A lovely walk in the snow.",
        map: "https://maps.google.com/?q=Konyacho+Morioka"
      }
    ]
  },
  zao: {
    region: "Yamagata / Tohoku",
    title: "Kaminoyama / Zao Hub",
    accommodation: {
      dates: "Jan 14 – Jan 16 (2 Nights)",
      desc: "Base in the Kaminoyama hot spring town at the foot of Mount Zao, about 30–40 minutes' drive from the Zao Onsen ski area.",
      address: "Kawasaki 3-8-34, Kaminoyama, Yamagata, Japan",
      info: [
        "Check-in: Jan 14, 2027",
        "Check-out: Jan 16, 2027",
        "Room: Private bathroom",
        "Payment: Pay on arrival",
        "Status: Booked (Booking.com)"
      ]
    },
    food: [
      {
        name: "Zao Jingisukan (Genghis Khan Lamb BBQ)",
        note: "Local grilled lamb on a convex iron griddle. Perfect after a cold day on the mountain.",
        map: "https://maps.google.com/?q=Zao+Onsen+Jingisukan"
      }
    ],
    highlights: [
      {
        name: "Zao Snow Monsters (Juhyo) & Ropeway",
        note: "Take the ropeway up to the summit to see the famous ice tree formations.",
        map: "https://maps.google.com/?q=Zao+Ropeway"
      },
      {
        name: "Dairotenburo Public Onsen",
        note: "Huge open-air outdoor bath surrounded by snow and pines.",
        map: "https://maps.google.com/?q=Zao+Dairotenburo"
      }
    ]
  },
  aizu: {
    region: "Fukushima / Tohoku",
    title: "Aizu-Wakamatsu Hub (for Nekoma)",
    accommodation: {
      dates: "Jan 16 – Jan 18 (2 Nights)",
      desc: "Aizu Nekura (會津寝蔵) — a converted kura (storehouse) in a traditional house, rented whole, in central Aizu-Wakamatsu. Two bedrooms, sleeps up to 8, with several parking spaces. The host also offers station pick-up.",
      address: "中央1丁目5番11号, 会津若松市, 福島県 965-0037 (1-5-11 Chuo, Aizu-Wakamatsu, Fukushima 965-0037)",
      info: [
        "Check-in: Sat Jan 16, 2027 (15:00)",
        "Check-out: Mon Jan 18, 2027 (10:00)",
        "Guests: 3",
        "Host: Saito (message via Airbnb)",
        "Paid: $250.18 AUD",
        "Status: Booked (Airbnb, HMT9PXXND8)"
      ],
      directions: [
        {
          heading: "By car",
          steps: [
            "For the car GPS, enter the phone number of the izakaya next door, Campana: 0242-22-7171. Japanese car navs can search by phone number, which is more reliable than the address.",
            "Address: 1-5-11 Chuo, Aizu-Wakamatsu, 〒965-0037. (The host wrote 965007, which is missing a digit.)",
            "From the Aizu-Wakamatsu IC, follow National Route 49 into Aizu-Wakamatsu city, heading toward Aizu-Wakamatsu Station.",
            "Head south on Chuo-dori (Chuo Street).",
            "Turn left at Kamio Dental Clinic (神尾歯科医院).",
            "The house is set back from the street, just before Izakaya Campana."
          ]
        },
        {
          heading: "From the station",
          steps: [
            "Head south on Chuo-dori in the left-hand lane and go past Kawachi (カワチ, a drugstore).",
            "Turn left at Kamio Dental Clinic (神尾歯科医院).",
            "The house is set back from the street, just before Izakaya Campana."
          ]
        },
        {
          heading: "車 (host's original)",
          steps: [
            "ナビは、隣の居酒屋カンパナの電話0242-22-7171",
            "〒965007会津若松市中央1-5-11",
            "会津若松インター、国道49号線から、会津若松市内、会津若松駅方面へ",
            "中央通り南下",
            "神尾歯科医院左折",
            "居酒屋カンパナ手前、奥"
          ]
        },
        {
          heading: "駅から (host's original)",
          steps: [
            "中央通り左側通行で、南下し、カワチを過ぎて、神尾歯科医院左折",
            "居酒屋カンパナ手前奥"
          ]
        }
      ]
    },
    food: [
      {
        name: "Kitakata Ramen Village",
        note: "Famous soy sauce broth ramen with thick, flat curly noodles—one of Japan's top three ramen styles.",
        map: "https://maps.google.com/?q=Kitakata+Ramen+Aizu"
      },
      {
        name: "Aizu Sauce Katsudon",
        note: "Crispy fried pork cutlet dipped in sweet/savory Worcestershire-style sauce over rice.",
        map: "https://maps.google.com/?q=Aizu+Sauce+Katsudon"
      }
    ],
    highlights: [
      {
        name: "Nekoma Mountain (Hoshino Resorts)",
        note: "Premier micro-climate powder bowl on the north face of Mount Bandai.",
        map: "https://maps.google.com/?q=Nekoma+Mountain"
      },
      {
        name: "Tsuruga Castle (Aizu-Wakamatsu)",
        note: "Famous samurai castle with red-tiled roof surrounded by snow gardens.",
        map: "https://maps.google.com/?q=Tsuruga+Castle"
      }
    ]
  },
  tokyo: {
    region: "Kanto / Tokyo",
    title: "Tokyo Finale: Ueno",
    accommodation: {
      dates: "Jan 18 – Jan 19 (1 Night)",
      desc: "Centurion Hotel & Spa Ueno Station: a city hotel with a spa, near Ueno Station. Keisei Ueno Station has the Skyliner straight to Narita for the flight home.",
      address: "Ueno 6-8-16, Taito-ku, Tokyo, Japan",
      info: [
        "Check-in: Mon Jan 18, 2027 (15:00 – 00:00)",
        "Check-out: Tue Jan 19, 2027 (until 11:00)",
        "Booking: 3 adults, 1 night, 1 room",
        "Airport Transit: Keisei Skyliner from Keisei Ueno to Narita (NRT)",
        "Status: Booked & Paid (Booking.com)"
      ]
    },
    food: [
      {
        name: "Omoide Yokocho (Memory Lane Shinjuku)",
        note: "Atmospheric narrow alleyway packed with tiny yakitori stalls and local izakayas.",
        map: "https://maps.google.com/?q=Omoide+Yokocho+Tokyo"
      },
      {
        name: "Tsukiji Outer Market",
        note: "Morning street food stop for fresh sashimi, tamagoyaki (egg omelets), and wagyu skewers.",
        map: "https://maps.google.com/?q=Tsukiji+Outer+Market"
      }
    ],
    highlights: [
      {
        name: "teamLab Planets Tokyo",
        note: "Immersive digital art museum where you walk through water and light installations.",
        map: "https://maps.google.com/?q=teamLab+Planets+Tokyo"
      },
      {
        name: "Shibuya Crossing & Shibuya Sky",
        note: "Iconic scramble intersection and open-air rooftop observatory over the Tokyo skyline.",
        map: "https://maps.google.com/?q=Shibuya+Sky"
      }
    ]
  }
};

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.snow-widget').forEach(widget => {
    const lat = widget.getAttribute('data-lat');
    const lon = widget.getAttribute('data-lon');

    if (!lat || !lon) return;

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,snowfall,freezing_level_height&timezone=Asia%2FTokyo`;

    fetch(url)
      .then(response => response.json())
      .then(data => {
        if (data.current) {
          widget.querySelector('.temp').textContent = Math.round(data.current.temperature_2m);
          widget.querySelector('.snow').textContent = data.current.snowfall || 0;
          widget.querySelector('.freezing').textContent = Math.round(data.current.freezing_level_height);
        }
      })
      .catch(err => console.error('Error fetching snow data:', err));
  });

  // Initialize Leaflet Map
const map = L.map('map').setView([39.5, 140.5], 6);

// Load Esri Dark Gray Canvas map tiles (no API key required)
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
  attribution: 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors',
  maxZoom: 16
}).addTo(map);

// Place name labels on top of the base tiles
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}', {
  maxZoom: 16
}).addTo(map);

// Define Base & Mountain Locations
const locations = [
  { name: 'Sapporo Base (Hiragishi)', coords: [43.0330, 141.3700], type: 'base', note: 'Leg 1: Jan 6 - Jan 10' },
  { name: 'Sapporo Kokusai', coords: [43.0722, 141.0805], type: 'resort', note: 'Day 2' },
  { name: 'Rusutsu Resort', coords: [42.7483, 140.9038], type: 'resort', note: 'Day 3' },
  { name: 'Asarigawaonsen', coords: [43.1558, 141.0372], type: 'resort', note: 'Day 4' },
  { name: 'Morioka Hub', coords: [39.6985, 141.1545], type: 'base', note: 'Leg 2: Jan 10 - Jan 14' },
  { name: 'Appi Kogen', coords: [39.9983, 140.9703], type: 'resort', note: 'Day 6' },
  { name: 'Geto Kogen', coords: [39.2106, 140.9103], type: 'resort', note: 'Day 7' },
  { name: 'Shimokura', coords: [39.9008, 140.9572], type: 'resort', note: 'Day 8' },
  { name: 'Kaminoyama Base (Zao)', coords: [38.1550, 140.2790], type: 'base', note: 'Leg 3: Jan 14 - Jan 16' },
  { name: 'Zao Onsen', coords: [38.1642, 140.3975], type: 'resort', note: 'Leg 3: Days 10 & 11' },
  { name: 'Aizu-Wakamatsu Base (Nekoma)', coords: [37.4930, 139.9300], type: 'base', note: 'Leg 3: Jan 16 - Jan 18' },
  { name: 'Nekoma Mountain', coords: [37.6047, 140.0211], type: 'resort', note: 'Leg 3: Day 12' },
  { name: 'ORIX Fukushima Stn West Exit (Car #2 drop-off)', coords: [37.7544, 140.4590], type: 'base', note: 'Jan 18 - return by 16:00' },
  { name: 'Centurion Hotel & Spa Ueno Station', coords: [35.7120, 139.7765], type: 'base', note: 'Leg 4: Jan 18 - Jan 19' }
];

// Add Markers
locations.forEach(loc => {
  const marker = L.circleMarker(loc.coords, {
    radius: loc.type === 'base' ? 8 : 6,
    fillColor: loc.type === 'base' ? '#3b82f6' : '#38bdf8',
    color: '#ffffff',
    weight: 2,
    opacity: 1,
    fillOpacity: 0.9
  }).addTo(map);

  marker.bindPopup(`<strong>${loc.name}</strong><br><span style="font-size:0.85rem; color:#9ca3af;">${loc.note}</span>`);
});

  // Draw Route Lines (Car Drives & Flights)
  const hokkaidoDrive = [[42.7752, 141.6923], [43.0330, 141.3700], [43.0722, 141.0805], [42.7483, 140.9038], [43.1558, 141.0372], [43.0330, 141.3700], [42.7752, 141.6923]];
  const hokkaidoFlight = [[42.7752, 141.6923], [39.4286, 141.1353]];
  const tohokuDrive = [[39.4286, 141.1353], [39.6985, 141.1545], [39.9983, 140.9703], [39.9008, 140.9572], [39.2106, 140.9103], [38.1550, 140.2790], [38.1642, 140.3975], [37.4930, 139.9300], [37.6047, 140.0211], [37.4930, 139.9300], [37.7544, 140.4590]];
  const onwardToTokyo = [[37.7544, 140.4590], [35.7138, 139.7772]];
  
  // Blue solid line for driving legs
  L.polyline(hokkaidoDrive, { color: '#3b82f6', weight: 3, opacity: 0.7 }).addTo(map);
  L.polyline(tohokuDrive, { color: '#3b82f6', weight: 3, opacity: 0.7 }).addTo(map);
  
  // Dashed line for the New Chitose to Hanamaki flight
  L.polyline(hokkaidoFlight, { color: '#f59e0b', weight: 3, dashArray: '6, 8', opacity: 0.9 }).addTo(map);

  // Dashed line for the onward trip from the Fukushima car drop-off to Tokyo
  L.polyline(onwardToTokyo, { color: '#f59e0b', weight: 3, dashArray: '6, 8', opacity: 0.9 }).addTo(map);
});


// ==========================================
// DRAWER & TAB CONTROL FUNCTIONS
// ==========================================

// Renders [{ heading, steps: [] }] blocks as headed ordered lists; hides the section when empty.
function renderStepBlocks(sectionId, containerId, blocks) {
  const section = document.getElementById(sectionId);
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  const list = blocks || [];
  section.hidden = list.length === 0;
  list.forEach(block => {
    const heading = document.createElement("p");
    heading.innerHTML = "<strong></strong>";
    heading.firstChild.textContent = block.heading;
    const ol = document.createElement("ol");
    block.steps.forEach(step => {
      const li = document.createElement("li");
      li.textContent = step;
      ol.appendChild(li);
    });
    container.append(heading, ol);
  });
}

function openHubDrawer(hubKey) {
  const data = hubData[hubKey];
  if (!data) return;

  // 1. Populate Drawer Header & Tag
  document.getElementById("drawer-region-tag").textContent = data.region;
  document.getElementById("drawer-title").textContent = data.title;

  // 2. Populate Accommodation Tab
  document.getElementById("drawer-dates").textContent = data.accommodation.dates;
  document.getElementById("drawer-acc-desc").textContent = data.accommodation.desc;
  document.getElementById("drawer-address").textContent = data.accommodation.address;

  const accList = document.getElementById("drawer-acc-list");
  accList.innerHTML = "";
  data.accommodation.info.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    accList.appendChild(li);
  });

  renderStepBlocks("drawer-entry-section", "drawer-entry", data.accommodation.entry);
  renderStepBlocks("drawer-directions-section", "drawer-directions", data.accommodation.directions);

  // 3. Populate Food & Drink Tab
  const foodContainer = document.getElementById("drawer-food-list");
  foodContainer.innerHTML = "";
  data.food.forEach(item => {
    foodContainer.innerHTML += `
      <div class="item-card">
        <h5>${item.name}</h5>
        <p>${item.note}</p>
        <a href="${item.map}" target="_blank" class="map-link">View on Google Maps ↗</a>
      </div>
    `;
  });

  // 4. Populate Culture & Highlights Tab
  const highlightsContainer = document.getElementById("drawer-highlights-list");
  highlightsContainer.innerHTML = "";
  const onsens = data.onsens || [];
  if (onsens.length) {
    highlightsContainer.innerHTML += `<h4 class="cards-subheading">♨️ Onsen by Ski Day</h4>`;
    onsens.forEach(item => {
      highlightsContainer.innerHTML += `
        <div class="item-card">
          <span class="onsen-day">${item.day}</span>
          <h5>${item.name}</h5>
          <p>${item.note}</p>
          ${item.warning ? `<p class="onsen-warning">⚠️ ${item.warning}</p>` : ""}
          <a href="${item.map}" target="_blank" class="map-link">View on Google Maps ↗</a>
        </div>
      `;
    });
    highlightsContainer.innerHTML += `<h4 class="cards-subheading">📍 Around Town</h4>`;
  }
  data.highlights.forEach(item => {
    highlightsContainer.innerHTML += `
      <div class="item-card">
        <h5>${item.name}</h5>
        <p>${item.note}</p>
        <a href="${item.map}" target="_blank" class="map-link">View on Google Maps ↗</a>
      </div>
    `;
  });

  // 5. Reset to Accommodation Tab on Open
  switchTab("accommodation");

  // 6. Show Drawer and Overlay
  document.getElementById("hub-drawer").classList.add("active");
  document.getElementById("drawer-overlay").classList.add("active");
  document.getElementById("hub-drawer").setAttribute("aria-hidden", "false");
}

function closeDrawer() {
  document.getElementById("hub-drawer").classList.remove("active");
  document.getElementById("drawer-overlay").classList.remove("active");
  document.getElementById("hub-drawer").setAttribute("aria-hidden", "true");
}

function switchTab(tabName) {
  // Hide all tab panels
  const panels = document.querySelectorAll(".tab-panel");
  panels.forEach(panel => panel.classList.remove("active"));

  // Deactivate all tab buttons
  const buttons = document.querySelectorAll(".tab-btn");
  buttons.forEach(btn => btn.classList.remove("active"));

  // Activate selected panel
  const activePanel = document.getElementById(`tab-${tabName}`);
  if (activePanel) {
    activePanel.classList.add("active");
  }

  // Highlight active button
  const activeButton = Array.from(buttons).find(btn =>
    btn.getAttribute("onclick") && btn.getAttribute("onclick").includes(tabName)
  );
  if (activeButton) {
    activeButton.classList.add("active");
  }
}

// Close drawer with Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeDrawer();
});
