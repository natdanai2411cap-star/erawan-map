document.addEventListener("DOMContentLoaded", () => {
    // ภาษาปัจจุบัน (ค่าเริ่มต้น: ไทย 'th')
    let currentLang = localStorage.getItem("erawan_lang") || "th";
    let currentCategory = "all";
    let searchQuery = "";
    let activeLocationId = null;

    // 1. ตั้งค่าแผนที่หลัก
    const map = L.map("map").setView([MAP_CENTER.lat, MAP_CENTER.lng], MAP_CENTER.zoom);

    // 2. กำหนด Layer แผนที่ (แผนที่ถนน และ ภาพถ่ายดาวเทียม)
    const streetLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors'
    });

    const satelliteLayer = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
        maxZoom: 19,
        attribution: 'Tiles &copy; Esri'
    });

    streetLayer.addTo(map);

    // 3. วาดเส้นทางเดินเท้าน้ำตก 7 ชั้น (Polyline)
    const routeLine = L.polyline(trekkingRouteCoords, {
        color: "#0d9488",
        weight: 4,
        opacity: 0.85,
        dashArray: "8, 8"
    }).addTo(map);
    routeLine.bindPopup(UI_TEXT[currentLang].routePopup);

    // 4. ฟังก์ชันสร้างไอคอนหมุดแยกสีตามหมวดหมู่
    function createCustomIcon(category) {
        const colors = {
            waterfall: "#0284c7", // สีฟ้า
            facility: "#16a34a",  // สีเขียว
            trail: "#d97706"      // สีส้ม
        };
        const color = colors[category] || "#0284c7";

        return L.divIcon({
            className: "custom-pin",
            html: `<div style="
                background-color: ${color};
                width: 24px;
                height: 24px;
                border-radius: 50% 50% 50% 0;
                transform: rotate(-45deg);
                border: 3px solid #ffffff;
                box-shadow: 0 2px 6px rgba(0,0,0,0.35);
            "></div>`,
            iconSize: [24, 24],
            iconAnchor: [12, 24],
            popupAnchor: [0, -24]
        });
    }

    const markersMap = {};
    const markerGroup = L.layerGroup().addTo(map);

    // 5. จัดการ Modal แสดงรูปภาพขนาดใหญ่
    const imageModal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImg");
    const modalTitle = document.getElementById("modalTitle");
    const modalDesc = document.getElementById("modalDesc");

    window.openImageModal = function(locId) {
        const loc = erawanLocations.find(item => item.id === locId);
        if (!loc) return;
        const info = loc[currentLang];
        modalImg.src = loc.image;
        modalImg.alt = info.name;
        modalTitle.textContent = info.name;
        modalDesc.textContent = info.description;
        imageModal.classList.add("open");
        imageModal.setAttribute("aria-hidden", "false");
    };

    function closeImageModal() {
        imageModal.classList.remove("open");
        imageModal.setAttribute("aria-hidden", "true");
    }

    document.getElementById("closeModalBtn").addEventListener("click", closeImageModal);
    document.getElementById("modalBackdrop").addEventListener("click", closeImageModal);
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeImageModal();
    });

    // 6. ฟังก์ชันสร้างเนื้อหาใน Popup บนแผนที่ (แสดงรูปภาพน้ำตก + รายละเอียด + ปุ่มดูภาพใหญ่)
    function createPopupContent(loc) {
        const t = UI_TEXT[currentLang];
        const info = loc[currentLang];
        const highlightsHtml = info.highlights
            .map(item => `<span class="badge">${item}</span>`)
            .join("");

        return `
            <div class="map-popup">
                <div class="popup-img-wrap" onclick="openImageModal('${loc.id}')" title="${t.viewFullPhoto}">
                    <img src="${loc.image}" alt="${info.name}" class="popup-img" loading="lazy">
                    <span class="popup-img-zoom">${t.viewFullPhoto}</span>
                </div>
                <span class="popup-cat cat-${loc.category}">${info.categoryLabel}</span>
                <h3>${info.name}</h3>
                <p class="popup-meta">${t.distanceLabel}: ${info.distanceFromStart} | ${t.elevationLabel}: ${info.elevation}</p>
                <p class="popup-desc">${info.description}</p>
                <div class="popup-badges">${highlightsHtml}</div>
                <a href="${loc.googleMapsUrl}" target="_blank" rel="noopener noreferrer" class="gmaps-btn">
                    ${t.openGoogleMaps}
                </a>
            </div>
        `;
    }

    // 7. อัปเดตข้อความ UI ทั้งหมดเมื่อเปลี่ยนภาษา
    function updateUILanguage() {
        const t = UI_TEXT[currentLang];
        document.documentElement.lang = currentLang;
        document.title = t.pageTitle;
        document.getElementById("headerTitle").textContent = t.headerTitle;
        document.getElementById("headerSubtitle").textContent = t.headerSubtitle;
        document.getElementById("searchInput").placeholder = t.searchPlaceholder;
        document.getElementById("filterAll").textContent = t.filterAll;
        document.getElementById("filterWaterfall").textContent = t.filterWaterfall;
        document.getElementById("filterFacility").textContent = t.filterFacility;
        document.getElementById("filterTrail").textContent = t.filterTrail;
        document.getElementById("btnStreet").textContent = t.btnStreet;
        document.getElementById("btnSatellite").textContent = t.btnSatellite;

        routeLine.setPopupContent(t.routePopup);

        document.getElementById("btnLangTh").classList.toggle("active", currentLang === "th");
        document.getElementById("btnLangEn").classList.toggle("active", currentLang === "en");
    }

    // 8. ฟังก์ชันแสดงรายการใน Sidebar และปักหมุดบนแผนที่
    const locationListEl = document.getElementById("locationList");

    function renderLocations() {
        const t = UI_TEXT[currentLang];
        locationListEl.innerHTML = "";
        markerGroup.clearLayers();

        const filtered = erawanLocations.filter(loc => {
            const matchCategory = currentCategory === "all" || loc.category === currentCategory;
            const q = searchQuery.toLowerCase();
            const matchSearch =
                loc.th.name.toLowerCase().includes(q) ||
                loc.th.description.toLowerCase().includes(q) ||
                loc.en.name.toLowerCase().includes(q) ||
                loc.en.description.toLowerCase().includes(q);
            return matchCategory && matchSearch;
        });

        if (filtered.length === 0) {
            locationListEl.innerHTML = `<p class="empty-msg">${t.emptyMsg}</p>`;
            return;
        }

        filtered.forEach(loc => {
            const info = loc[currentLang];

            // สร้าง Marker บนแผนที่
            const marker = L.marker([loc.lat, loc.lng], {
                icon: createCustomIcon(loc.category)
            }).bindPopup(createPopupContent(loc), { maxWidth: 300 });

            markerGroup.addLayer(marker);
            markersMap[loc.id] = marker;

            if (activeLocationId === loc.id) {
                marker.openPopup();
            }

            // สร้างการ์ดใน Sidebar พร้อมรูปภาพขนาดย่อ
            const card = document.createElement("div");
            card.className = "location-card" + (activeLocationId === loc.id ? " active" : "");
            card.innerHTML = `
                <img src="${loc.image}" alt="${info.name}" class="card-thumb" loading="lazy">
                <div class="card-body">
                    <div class="card-header">
                        <span class="card-tag tag-${loc.category}">${info.categoryLabel}</span>
                        <span class="card-dist">${info.distanceFromStart}</span>
                    </div>
                    <h3 class="card-title">${info.name}</h3>
                    <p class="card-desc">${info.description}</p>
                </div>
            `;

            // เมื่อคลิกการ์ด ให้เลื่อนแผนที่ไปยังจุดนั้นและเปิด Popup พร้อมรูปภาพ
            card.addEventListener("click", () => {
                activeLocationId = loc.id;
                document.querySelectorAll(".location-card").forEach(c => c.classList.remove("active"));
                card.classList.add("active");

                map.flyTo([loc.lat, loc.lng], 17, { duration: 1.0 });
                marker.openPopup();
            });

            marker.on("click", () => {
                activeLocationId = loc.id;
                document.querySelectorAll(".location-card").forEach(c => c.classList.remove("active"));
                card.classList.add("active");
            });

            locationListEl.appendChild(card);
        });
    }

    // 9. ปุ่มสลับภาษา TH / EN
    document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const selectedLang = btn.dataset.lang;
            if (selectedLang !== currentLang) {
                currentLang = selectedLang;
                localStorage.setItem("erawan_lang", currentLang);
                updateUILanguage();
                renderLocations();
            }
        });
    });

    // 10. การทำงานของปุ่มกรองหมวดหมู่
    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentCategory = btn.dataset.category;
            renderLocations();
        });
    });

    // 11. การทำงานของช่องค้นหา
    document.getElementById("searchInput").addEventListener("input", (e) => {
        searchQuery = e.target.value.trim();
        renderLocations();
    });

    // 12. ปุ่มสลับ Layer แผนที่ถนน / ดาวเทียม
    const btnStreet = document.getElementById("btnStreet");
    const btnSatellite = document.getElementById("btnSatellite");

    btnStreet.addEventListener("click", () => {
        if (!map.hasLayer(streetLayer)) {
            map.removeLayer(satelliteLayer);
            streetLayer.addTo(map);
            btnStreet.classList.add("active");
            btnSatellite.classList.remove("active");
        }
    });

    btnSatellite.addEventListener("click", () => {
        if (!map.hasLayer(satelliteLayer)) {
            map.removeLayer(streetLayer);
            satelliteLayer.addTo(map);
            btnSatellite.classList.add("active");
            btnStreet.classList.remove("active");
        }
    });

    // เรียกแสดงผลครั้งแรก
    updateUILanguage();
    renderLocations();
});
