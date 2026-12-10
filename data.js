// พิกัดศูนย์กลางของอุทยานแห่งชาติเอราวัณ (อ้างอิง Google Maps)
const MAP_CENTER = {
    lat: 14.3665,
    lng: 99.1436,
    zoom: 15
};

// ข้อความ UI รองรับ 2 ภาษา (ไทย / อังกฤษ)
const UI_TEXT = {
    th: {
        pageTitle: "แผนที่อุทยานแห่งชาติเอราวัณ (Erawan National Park Map)",
        headerTitle: "น้ำตกเอราวัณ",
        headerSubtitle: "อุทยานแห่งชาติเอราวัณ จ.กาญจนบุรี",
        searchPlaceholder: "ค้นหาชั้นน้ำตก, จุดบริการ, ลานกางเต็นท์...",
        filterAll: "ทั้งหมด",
        filterWaterfall: "น้ำตก 7 ชั้น",
        filterFacility: "จุดบริการ/ที่พัก",
        filterTrail: "เส้นทาง/จุดชมวิว",
        btnStreet: "แผนที่ถนน",
        btnSatellite: "ดาวเทียม",
        distanceLabel: "ระยะทาง",
        elevationLabel: "ความสูง",
        openGoogleMaps: "เปิดนำทางใน Google Maps ↗",
        viewFullPhoto: "คลิกดูภาพขนาดใหญ่ 🔍",
        emptyMsg: "ไม่พบสถานที่ที่ค้นหา",
        routePopup: "<b>เส้นทางเดินศึกษาธรรมชาติน้ำตกเอราวัณ</b><br>ระยะทางรวมประมาณ 2.1 กม."
    },
    en: {
        pageTitle: "Erawan National Park Interactive Map",
        headerTitle: "Erawan Waterfall",
        headerSubtitle: "Erawan National Park, Kanchanaburi",
        searchPlaceholder: "Search waterfall tiers, facilities, campground...",
        filterAll: "All",
        filterWaterfall: "7-Tier Waterfall",
        filterFacility: "Facilities / Stay",
        filterTrail: "Trails / Viewpoints",
        btnStreet: "Street Map",
        btnSatellite: "Satellite",
        distanceLabel: "Distance",
        elevationLabel: "Elevation",
        openGoogleMaps: "Open in Google Maps ↗",
        viewFullPhoto: "Click to enlarge photo 🔍",
        emptyMsg: "No matching locations found",
        routePopup: "<b>Erawan Waterfall Nature Trail</b><br>Total distance approx. 2.1 km"
    }
};

// รายการพิกัดสถานที่ทั้งหมดภายในอุทยานแห่งชาติเอราวัณ (พร้อมรูปภาพและ 2 ภาษา)
// หมายเหตุ: สามารถเปลี่ยนค่า image เป็นไฟล์รูปภาพจริงของคุณในโฟลเดอร์ images/ ได้ เช่น "images/tier-1.jpg"
const erawanLocations = [
    {
        id: "visitor-center",
        category: "facility",
        lat: 14.374813,
        lng: 99.144797,
        image: "images/visitor-center.jpg",
        googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=14.374813,99.144797",
        th: {
            name: "ศูนย์บริการนักท่องเที่ยว (Visitor Center)",
            categoryLabel: "จุดบริการ",
            elevation: "150 ม.",
            distanceFromStart: "0 ม.",
            description: "จุดเริ่มต้นเส้นทางเดินศึกษาธรรมชาติ มีบริการข้อมูลท่องเที่ยว ร้านค้าสวัสดิการ ห้องน้ำ และจุดจอดรถกอล์ฟบริการรับ-ส่งไปยังน้ำตกชั้นที่ 1",
            highlights: ["จุดจอดรถหลัก", "ร้านอาหารและเครื่องดื่ม", "จุดเช่าชูชีพ"]
        },
        en: {
            name: "Visitor Center",
            categoryLabel: "Facility",
            elevation: "150 m",
            distanceFromStart: "0 m",
            description: "Starting point of the nature trail featuring tourist information, welfare shops, restrooms, and golf cart shuttle service to Tier 1.",
            highlights: ["Main Parking", "Food & Drinks", "Life Jacket Rental"]
        }
    },
    {
        id: "campground",
        category: "facility",
        lat: 14.374413,
        lng: 99.145453,
        image: "images/campground.jpg",
        googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=14.374413,99.145453",
        th: {
            name: "ที่ทำการอุทยานฯ และลานกางเต็นท์",
            categoryLabel: "ที่พัก/กางเต็นท์",
            elevation: "145 ม.",
            distanceFromStart: "150 ม. (จากศูนย์บริการ)",
            description: "พื้นที่ทำการอุทยานฯ และลานกางเต็นท์ริมแม่น้ำแควใหญ่ บรรยากาศร่มรื่น มีจุดเช่าเต็นท์และอุปกรณ์พักแรม",
            highlights: ["ริมแม่น้ำแควใหญ่", "มีจุดต่อไฟบางส่วน", "ใกล้ร้านค้าสวัสดิการ"]
        },
        en: {
            name: "Park Headquarters & Campground",
            categoryLabel: "Accommodation",
            elevation: "145 m",
            distanceFromStart: "150 m (from Visitor Center)",
            description: "Park headquarters and shaded riverside camping area along the Khwae Yai River with tent and gear rentals.",
            highlights: ["Riverside Camping", "Partial Power Hookups", "Near Convenience Shop"]
        }
    },
    {
        id: "tier-1",
        category: "waterfall",
        lat: 14.369350,
        lng: 99.144950,
        image: "images/tier-1.jpg",
        googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=14.369350,99.144950",
        th: {
            name: "ชั้นที่ 1: ไหลคืนรัง (Lai Khuen Rang)",
            categoryLabel: "น้ำตก 7 ชั้น",
            elevation: "180 ม.",
            distanceFromStart: "500 ม.",
            description: "น้ำตกชั้นแรกที่เดินทางเข้าถึงง่ายที่สุด มีแอ่งน้ำกว้างตื้น เหมาะสำหรับครอบครัวและเด็ก มีปลาพลวงหินอาศัยอยู่เป็นจำนวนมาก",
            highlights: ["เดินง่าย ทางราบ", "เหมาะสำหรับปิกนิก", "จุดบริการเสื้อชูชีพ"]
        },
        en: {
            name: "Tier 1: Lai Khuen Rang",
            categoryLabel: "7-Tier Waterfall",
            elevation: "180 m",
            distanceFromStart: "500 m",
            description: "The easiest tier to access with a wide, shallow pool ideal for families and children, inhabited by numerous mahseer fish.",
            highlights: ["Easy Flat Walk", "Picnic Area", "Life Jacket Station"]
        }
    },
    {
        id: "tier-2",
        category: "waterfall",
        lat: 14.368688,
        lng: 99.144937,
        image: "images/tier-2.jpg",
        googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=14.368688,99.144937",
        th: {
            name: "ชั้นที่ 2: วังมัจฉา (Wang Matcha)",
            categoryLabel: "น้ำตก 7 ชั้น",
            elevation: "200 ม.",
            distanceFromStart: "600 ม.",
            description: "แอ่งน้ำสีเขียวมรกตขนาดใหญ่ มีฝูงปลาพลวงหินแหวกว่ายชัดเจน เป็นชั้นที่ได้รับความนิยมในการลงเล่นน้ำมากที่สุด",
            highlights: ["น้ำสีเขียวมรกต", "ฝูงปลาพลวงหิน", "จุดตรวจสัมภาระห้ามนำอาหารขึ้นชั้นบน"]
        },
        en: {
            name: "Tier 2: Wang Matcha",
            categoryLabel: "7-Tier Waterfall",
            elevation: "200 m",
            distanceFromStart: "600 m",
            description: "A large emerald-green pool teeming with mahseer fish; the most popular spot for swimming.",
            highlights: ["Emerald Green Pool", "Mahseer Fish", "Food & Bottle Checkpoint"]
        }
    },
    {
        id: "tier-3",
        category: "waterfall",
        lat: 14.367650,
        lng: 99.143650,
        image: "images/tier-3.jpg",
        googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=14.367650,99.143650",
        th: {
            name: "ชั้นที่ 3: ผาน้ำตก (Pha Namtok)",
            categoryLabel: "น้ำตก 7 ชั้น",
            elevation: "230 ม.",
            distanceFromStart: "800 ม.",
            description: "หน้าผาหินปูนสูงชันสายน้ำไหลตกลงสู่แอ่งน้ำเบื้องล่างอย่างสวยงาม มีจุดชมวิวด้านข้างสำหรับถ่ายภาพ",
            highlights: ["หน้าผาน้ำตกสูง", "แอ่งน้ำลึกต้องสวมชูชีพ"]
        },
        en: {
            name: "Tier 3: Pha Namtok",
            categoryLabel: "7-Tier Waterfall",
            elevation: "230 m",
            distanceFromStart: "800 m",
            description: "A tall limestone cliff cascade plunging into a deep pool below, featuring a scenic side viewpoint for photos.",
            highlights: ["Tall Cliff Cascade", "Deep Pool (Life Jacket Required)"]
        }
    },
    {
        id: "tier-4",
        category: "waterfall",
        lat: 14.365850,
        lng: 99.143050,
        image: "images/tier-4.jpg",
        googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=14.365850,99.143050",
        th: {
            name: "ชั้นที่ 4: อกนางผีเสื้อ (Oke Nang Phisuea)",
            categoryLabel: "น้ำตก 7 ชั้น",
            elevation: "280 ม.",
            distanceFromStart: "1,050 ม.",
            description: "โดดเด่นด้วยก้อนหินขนาดใหญ่ 2 ก้อนลักษณะคล้ายอกผีเสื้อ สายน้ำไหลผ่านช่องหินเกิดเป็นสไลเดอร์ธรรมชาติ",
            highlights: ["สไลเดอร์หินธรรมชาติ", "ทางเดินเริ่มชันขึ้น"]
        },
        en: {
            name: "Tier 4: Oke Nang Phisuea",
            categoryLabel: "7-Tier Waterfall",
            elevation: "280 m",
            distanceFromStart: "1,050 m",
            description: "Famous for two large rounded boulders resembling a butterfly's chest, with water flowing between them as a natural rock slide.",
            highlights: ["Natural Rock Slide", "Steeper Trail Ahead"]
        }
    },
    {
        id: "viewpoint-khao-hin-lan-pee",
        category: "trail",
        lat: 14.363850,
        lng: 99.142900,
        image: "images/viewpoint.jpg",
        googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=14.363850,99.142900",
        th: {
            name: "จุดพักชมวิว",
            categoryLabel: "เส้นทาง/จุดชมวิว",
            elevation: "330 ม.",
            distanceFromStart: "1,300 ม.",
            description: "ช่วงสะพานไม้และบันไดไต่ระดับขึ้นสู่ชั้นที่ 5 ผ่านป่าดิบแล้งและป่าเบญจพรรณที่อุดมสมบูรณ์",
            highlights: ["สะพานไม้ศึกษาธรรมชาติ", "จุดพักเหนื่อยระหว่างทาง"]
        },
        en: {
            name: "Rest Viewpoint",
            categoryLabel: "Trail / Viewpoint",
            elevation: "330 m",
            distanceFromStart: "1,300 m",
            description: "Wooden walkways and stairs ascending toward Tier 5 through lush dry evergreen and mixed deciduous forest.",
            highlights: ["Wooden Forest Walkway", "Rest Stop"]
        }
    },
    {
        id: "tier-5",
        category: "waterfall",
        lat: 14.361937,
        lng: 99.142812,
        image: "images/tier-5.jpg",
        googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=14.361937,99.142812",
        th: {
            name: "ชั้นที่ 5: เบื่อไม่ลง (Buea Mai Long)",
            categoryLabel: "น้ำตก 7 ชั้น",
            elevation: "360 ม.",
            distanceFromStart: "1,550 ม.",
            description: "สายน้ำไหลลดหลั่นผ่านชั้นหินปูนเตี้ยๆ เป็นชั้นเล็กๆ หลายชั้น สวยงามจนนักท่องเที่ยวไม่อยากเดินกลับ",
            highlights: ["ชั้นหินปูนลดหลั่นสวยงาม", "บรรยากาศเงียบสงบ"]
        },
        en: {
            name: "Tier 5: Buea Mai Long",
            categoryLabel: "7-Tier Waterfall",
            elevation: "360 m",
            distanceFromStart: "1,550 m",
            description: "Gentle streams cascading over multi-level travertine terraces so captivating that visitors never want to leave.",
            highlights: ["Travertine Terraces", "Peaceful Atmosphere"]
        }
    },
    {
        id: "tier-6",
        category: "waterfall",
        lat: 14.359938,
        lng: 99.142812,
        image: "images/tier-6.jpg",
        googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=14.359938,99.142812",
        th: {
            name: "ชั้นที่ 6: ดงพฤกษา (Dong Phrueksa)",
            categoryLabel: "น้ำตก 7 ชั้น",
            elevation: "410 ม.",
            distanceFromStart: "1,850 ม.",
            description: "รายล้อมด้วยต้นไม้ใหญ่และเถาวัลย์หนาทึบ สายน้ำกระจายตัวไหลผ่านโขดหินน้อยใหญ่ท่ามกลางป่าเขียวขจี",
            highlights: ["ป่าดิบชื้นอุดมสมบูรณ์", "ทางแยกขึ้นชั้น 7"]
        },
        en: {
            name: "Tier 6: Dong Phrueksa",
            categoryLabel: "7-Tier Waterfall",
            elevation: "410 m",
            distanceFromStart: "1,850 m",
            description: "Surrounded by giant trees and dense vines, water fans out across mossy boulders in lush greenery.",
            highlights: ["Lush Rainforest", "Junction to Tier 7"]
        }
    },
    {
        id: "tier-7",
        category: "waterfall",
        lat: 14.358650,
        lng: 99.142550,
        image: "images/tier-7.jpg",
        googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=14.358650,99.142550",
        th: {
            name: "ชั้นที่ 7: ภูผาเอราวัณ (Phu Pha Erawan)",
            categoryLabel: "น้ำตก 7 ชั้น",
            elevation: "470 ม.",
            distanceFromStart: "2,100 ม.",
            description: "ชั้นบนสุดของน้ำตกเอราวัณ เมื่อสายน้ำไหลตกจากหน้าผาสูงจะแผ่กระจายออกดูคล้ายเศียรช้างเอราวัณ 3 เศียร เป็นที่มาของชื่อน้ำตก",
            highlights: ["จุดสูงสุดของน้ำตก", "หน้าผารูปเศียรช้างเอราวัณ", "ปิดขึ้นชั้น 7 เวลา 15.30 น."]
        },
        en: {
            name: "Tier 7: Phu Pha Erawan",
            categoryLabel: "7-Tier Waterfall",
            elevation: "470 m",
            distanceFromStart: "2,100 m",
            description: "The highest tier where water plunges down a high cliff in a shape resembling the three-headed Erawan elephant, inspiring the waterfall's name.",
            highlights: ["Highest Tier", "Erawan Elephant Cliff Shape", "Access closes at 3:30 PM"]
        }
    }
];

// พิกัดเส้นทางเดินเท้าน้ำตกเอราวัณ (เชื่อมจากศูนย์บริการฯ ทางเหนือ ลงไปยังชั้น 1 - 7 ทางใต้ตามแนวลำธารและทางเดินจริง)
const trekkingRouteCoords = [
    [14.374813, 99.144797], // ศูนย์บริการนักท่องเที่ยว
    [14.372200, 99.144880], // เส้นทางเดินเลียบลำธารช่วงต้น
    [14.369350, 99.144950], // ชั้น 1 ไหลคืนรัง
    [14.368688, 99.144937], // ชั้น 2 วังมัจฉา
    [14.367650, 99.143650], // ชั้น 3 ผาน้ำตก
    [14.365850, 99.143050], // ชั้น 4 อกนางผีเสื้อ
    [14.363850, 99.142900], // สะพานไม้และทางเดินขึ้นชั้น 5
    [14.361937, 99.142812], // ชั้น 5 เบื่อไม่ลง
    [14.359938, 99.142812], // ชั้น 6 ดงพฤกษา
    [14.359250, 99.142680], // ทางเดินขึ้นชั้น 7 ต่อจากชั้น 6
    [14.358650, 99.142550]  // ชั้น 7 ภูผาเอราวัณ
];
