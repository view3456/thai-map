// --- Gemini API Configuration ---
const apiKey = "AIzaSyBlUwyrLX4ELfrW_DvX_bZlTFpKMXElP9g"; // API Key

// --- 1. ข้อมูล (Data) ---
// ตรวจสอบพิกัดและข้อมูลให้ถูกต้องและครบ 77 จังหวัด
const rawProvinces = [
    // --- ภาคเหนือ ---
    { name: "เชียงราย", lat: 19.9072, lng: 99.8325, region: "north" },
    { name: "เชียงใหม่", lat: 18.7904, lng: 98.9847, region: "north" },
    { name: "น่าน", lat: 18.7756, lng: 100.7730, region: "north" },
    { name: "พะเยา", lat: 19.1662, lng: 99.9018, region: "north" },
    { name: "แพร่", lat: 18.1446, lng: 100.1403, region: "north" },
    { name: "แม่ฮ่องสอน", lat: 19.3020, lng: 97.9654, region: "north" },
    { name: "ลำปาง", lat: 18.2858, lng: 99.4918, region: "north" },
    { name: "ลำพูน", lat: 18.5772, lng: 99.0087, region: "north" },
    { name: "อุตรดิตถ์", lat: 17.6201, lng: 100.0993, region: "north" },
    
    // --- ภาคตะวันออกเฉียงเหนือ (อีสาน) ---
    { name: "กาฬสินธุ์", lat: 16.4322, lng: 103.5061, region: "northeast" },
    { name: "ขอนแก่น", lat: 16.4322, lng: 102.8236, region: "northeast" },
    { name: "ชัยภูมิ", lat: 15.8105, lng: 102.0288, region: "northeast" },
    { name: "นครพนม", lat: 17.3924, lng: 104.7696, region: "northeast" },
    { name: "นครราชสีมา", lat: 14.9799, lng: 102.0978, region: "northeast" },
    { name: "บึงกาฬ", lat: 18.3600, lng: 103.6500, region: "northeast" },
    { name: "บุรีรัมย์", lat: 14.9930, lng: 103.1029, region: "northeast" },
    { name: "มหาสารคาม", lat: 16.1858, lng: 103.3033, region: "northeast" },
    { name: "มุกดาหาร", lat: 16.5436, lng: 104.7176, region: "northeast" },
    { name: "ยโสธร", lat: 15.7926, lng: 104.1451, region: "northeast" },
    { name: "ร้อยเอ็ด", lat: 16.0538, lng: 103.6520, region: "northeast" },
    { name: "เลย", lat: 17.4860, lng: 101.7223, region: "northeast" },
    { name: "ศรีสะเกษ", lat: 15.1186, lng: 104.3227, region: "northeast" },
    { name: "สกลนคร", lat: 17.1612, lng: 104.1487, region: "northeast" },
    { name: "สุรินทร์", lat: 14.8829, lng: 103.4937, region: "northeast" },
    { name: "หนองคาย", lat: 17.8785, lng: 102.7411, region: "northeast" },
    { name: "หนองบัวลำภู", lat: 17.1933, lng: 102.4338, region: "northeast" },
    { name: "อำนาจเจริญ", lat: 15.8657, lng: 104.6258, region: "northeast" },
    { name: "อุดรธานี", lat: 17.4138, lng: 102.7872, region: "northeast" },
    { name: "อุบลราชธานี", lat: 15.2448, lng: 104.8473, region: "northeast" },
    
    // --- ภาคกลาง ---
    { name: "กรุงเทพมหานคร", lat: 13.7563, lng: 100.5018, region: "central" },
    { name: "กำแพงเพชร", lat: 16.4828, lng: 99.5227, region: "central" },
    { name: "ชัยนาท", lat: 15.1852, lng: 100.1251, region: "central" },
    { name: "นครนายก", lat: 14.2069, lng: 101.2131, region: "central" },
    { name: "นครปฐม", lat: 13.8188, lng: 100.0373, region: "central" },
    { name: "นครสวรรค์", lat: 15.6987, lng: 100.1199, region: "central" },
    { name: "นนทบุรี", lat: 13.8591, lng: 100.5217, region: "central" },
    { name: "ปทุมธานี", lat: 14.0208, lng: 100.5250, region: "central" },
    { name: "พระนครศรีอยุธยา", lat: 14.3532, lng: 100.5684, region: "central" },
    { name: "พิจิตร", lat: 16.4418, lng: 100.3488, region: "central" },
    { name: "พิษณุโลก", lat: 16.8211, lng: 100.2659, region: "central" },
    { name: "เพชรบูรณ์", lat: 16.4190, lng: 101.1562, region: "central" },
    { name: "ลพบุรี", lat: 14.7995, lng: 100.6534, region: "central" },
    { name: "สมุทรปราการ", lat: 13.5991, lng: 100.5966, region: "central" },
    { name: "สมุทรสงคราม", lat: 13.4098, lng: 100.0023, region: "central" },
    { name: "สมุทรสาคร", lat: 13.5475, lng: 100.2736, region: "central" },
    { name: "สระบุรี", lat: 14.5289, lng: 100.9101, region: "central" },
    { name: "สิงห์บุรี", lat: 14.8936, lng: 100.4011, region: "central" },
    { name: "สุโขทัย", lat: 17.0044, lng: 99.8194, region: "central" },
    { name: "สุพรรณบุรี", lat: 14.4745, lng: 100.1222, region: "central" },
    { name: "อ่างทอง", lat: 14.5896, lng: 100.4550, region: "central" },
    { name: "อุทัยธานี", lat: 15.3835, lng: 100.0246, region: "central" },
    
    // --- ภาคตะวันออก ---
    { name: "จันทบุรี", lat: 12.6114, lng: 102.1039, region: "central" }, // Geo: East
    { name: "ฉะเชิงเทรา", lat: 13.6904, lng: 101.0703, region: "central" }, // Geo: East
    { name: "ชลบุรี", lat: 13.3611, lng: 100.9847, region: "central" }, // Geo: East
    { name: "ตราด", lat: 12.2428, lng: 102.5175, region: "central" }, // Geo: East
    { name: "ปราจีนบุรี", lat: 14.0520, lng: 101.3696, region: "central" }, // Geo: East
    { name: "ระยอง", lat: 12.6814, lng: 101.2816, region: "central" }, // Geo: East
    { name: "สระแก้ว", lat: 13.8240, lng: 102.0646, region: "central" }, // Geo: East
    
    // --- ภาคตะวันตก ---
    { name: "กาญจนบุรี", lat: 14.0040, lng: 99.5483, region: "central" }, // Geo: West
    { name: "ตาก", lat: 16.8837, lng: 99.1258, region: "north" }, // Geo: West/North
    { name: "ประจวบคีรีขันธ์", lat: 11.8124, lng: 99.7956, region: "central" }, // Geo: West/South
    { name: "เพชรบุรี", lat: 13.1129, lng: 99.9398, region: "central" }, // Geo: West
    { name: "ราชบุรี", lat: 13.5367, lng: 99.8118, region: "central" }, // Geo: West
    
    // --- ภาคใต้ ---
    { name: "กระบี่", lat: 8.0863, lng: 98.9063, region: "south" },
    { name: "ชุมพร", lat: 10.4930, lng: 99.1800, region: "south" },
    { name: "ตรัง", lat: 7.5645, lng: 99.6239, region: "south" },
    { name: "นครศรีธรรมราช", lat: 8.4309, lng: 99.9631, region: "south" },
    { name: "นราธิวาส", lat: 6.4255, lng: 101.8253, region: "south" },
    { name: "ปัตตานี", lat: 6.8696, lng: 101.2501, region: "south" },
    { name: "พังงา", lat: 8.4501, lng: 98.5255, region: "south" },
    { name: "พัทลุง", lat: 7.6167, lng: 100.0740, region: "south" },
    { name: "ภูเก็ต", lat: 7.8804, lng: 98.3923, region: "south" },
    { name: "ยะลา", lat: 6.5400, lng: 101.2804, region: "south" },
    { name: "ระนอง", lat: 9.9658, lng: 98.6348, region: "south" },
    { name: "สงขลา", lat: 7.1988, lng: 100.5951, region: "south" },
    { name: "สตูล", lat: 6.6238, lng: 100.0674, region: "south" },
    { name: "สุราษฎร์ธานี", lat: 9.1489, lng: 99.3303, region: "south" }
].sort((a, b) => a.name.localeCompare(b.name, 'th')); // เรียงตามตัวอักษรไทย

const regionNames = {
    'north': 'ภาคเหนือ',
    'northeast': 'ภาคอีสาน',
    'central': 'ภาคกลาง/ตะวันออก/ตะวันตก',
    'south': 'ภาคใต้'
};

// --- Aliases / ชื่อย่อจังหวัด ---
const provinceAliases = {
    // ภาคเหนือ
    "เชียงราย": ["เชียงราย", "เมืองพ่อขุน"],
    "เชียงใหม่": ["เชียงใหม่", "นพบุรีศรีนครพิงค์"],
    "น่าน": ["น่าน", "เมืองน่าน"],
    "พะเยา": ["พะเยา", "ภูกามยาว"],
    "แพร่": ["แพร่", "เมืองแพร่"],
    "แม่ฮ่องสอน": ["แม่ฮ่องสอน", "เมืองสามหมอก"],
    "ลำปาง": ["ลำปาง", "เขลางค์นคร"],
    "ลำพูน": ["ลำพูน", "หริภุญชัย"],
    "อุตรดิตถ์": ["อุตรดิตถ์", "เมืองลับแล"],

    // ภาคอีสาน
    "กาฬสินธุ์": ["กาฬสินธุ์", "เมืองน้ำดำ"],
    "ขอนแก่น": ["ขอนแก่น", "เมืองหมอแคน"],
    "ชัยภูมิ": ["ชัยภูมิ", "เมืองพญาแล"],
    "นครพนม": ["นครพนม"],
    "นครราชสีมา": ["โคราช", "ย่าโม", "ท้าวสุรนารี"],
    "บึงกาฬ": ["บึงกาฬ"],
    "บุรีรัมย์": ["บุรีรัมย์", "เมืองปราสาทหิน"],
    "มหาสารคาม": ["มหาสารคาม", "สารคาม"],
    "มุกดาหาร": ["มุกดาหาร", "เมืองมุก"],
    "ยโสธร": ["ยโสธร", "ยโส", "เมืองบั้งไฟ"],
    "ร้อยเอ็ด": ["ร้อยเอ็ด"],
    "เลย": ["เลย", "เมืองเลย"],
    "ศรีสะเกษ": ["ศรีสะเกษ"],
    "สกลนคร": ["สกลนคร", "สกล"],
    "สุรินทร์": ["สุรินทร์", "เมืองช้าง"],
    "หนองคาย": ["หนองคาย"],
    "หนองบัวลำภู": ["หนองบัวลำภู", "หนองบัว"],
    "อำนาจเจริญ": ["อำนาจเจริญ", "อำนาจ"],
    "อุดรธานี": ["อุดร", "อุดรธานี"],
    "อุบลราชธานี": ["อุบล", "อุบลราชธานี"],

    // ภาคกลาง
    "กรุงเทพมหานคร": ["กรุงเทพ", "กทม", "บางกอก", "เมืองหลวง"],
    "กำแพงเพชร": ["กำแพงเพชร", "เมืองกล้วยไข่"],
    "ชัยนาท": ["ชัยนาท"],
    "นครนายก": ["นครนายก"],
    "นครปฐม": ["นครปฐม"],
    "นครสวรรค์": ["นครสวรรค์", "ปากน้ำโพ"],
    "นนทบุรี": ["นนทบุรี", "เมืองนนท์"],
    "ปทุมธานี": ["ปทุมธานี", "ปทุม", "เมืองปทุม"],
    "พระนครศรีอยุธยา": ["อยุธยา", "กรุงเก่า"],
    "พิจิตร": ["พิจิตร", "เมืองชาละวัน"],
    "พิษณุโลก": ["พิษณุโลก", "เมืองสองแคว"],
    "เพชรบูรณ์": ["เพชรบูรณ์", "เมืองมะขามหวาน"],
    "ลพบุรี": ["ลพบุรี", "เมืองลิง"],
    "สมุทรปราการ": ["สมุทรปราการ", "ปากน้ำ"],
    "สมุทรสงคราม": ["สมุทรสงคราม", "แม่กลอง"],
    "สมุทรสาคร": ["สมุทรสาคร", "มหาชัย"],
    "สระบุรี": ["สระบุรี"],
    "สิงห์บุรี": ["สิงห์บุรี", "เมืองสิงห์"],
    "สุโขทัย": ["สุโขทัย"],
    "สุพรรณบุรี": ["สุพรรณบุรี", "สุพรรณ"],
    "อ่างทอง": ["อ่างทอง"],
    "อุทัยธานี": ["อุทัยธานี", "อุทัย"],

    // ภาคตะวันออก
    "จันทบุรี": ["จันทบุรี", "เมืองจันท์"],
    "ฉะเชิงเทรา": ["ฉะเชิงเทรา", "แปดริ้ว"],
    "ชลบุรี": ["ชลบุรี", "เมืองชล", "พัทยา", "บางแสน"],
    "ตราด": ["ตราด", "เมืองเกาะ"],
    "ปราจีนบุรี": ["ปราจีนบุรี", "ปราจีน"],
    "ระยอง": ["ระยอง"],
    "สระแก้ว": ["สระแก้ว"],

    // ภาคตะวันตก
    "กาญจนบุรี": ["กาญจนบุรี", "กาญจน์", "เมืองกาญจน์"],
    "ตาก": ["ตาก"],
    "ประจวบคีรีขันธ์": ["ประจวบคีรีขันธ์", "ประจวบ", "หัวหิน"],
    "เพชรบุรี": ["เพชรบุรี", "เมืองเพชร", "ชะอำ"],
    "ราชบุรี": ["ราชบุรี", "เมืองโอ่ง", "ราชรี"],

    // ภาคใต้
    "กระบี่": ["กระบี่"],
    "ชุมพร": ["ชุมพร"],
    "ตรัง": ["ตรัง", "เมืองตรัง"],
    "นครศรีธรรมราช": ["นครศรีธรรมราช", "นครศรี", "เมืองคอน"],
    "นราธิวาส": ["นราธิวาส", "นรา"],
    "ปัตตานี": ["ปัตตานี"],
    "พังงา": ["พังงา"],
    "พัทลุง": ["พัทลุง", "เมืองลุง"],
    "ภูเก็ต": ["ภูเก็ต"],
    "ยะลา": ["ยะลา"],
    "ระนอง": ["ระนอง"],
    "สงขลา": ["สงขลา", "หาดใหญ่"],
    "สตูล": ["สตูล"],
    "สุราษฎร์ธานี": ["สุราษฎร์ธานี", "สุราษฎร์", "สมุย", "เกาะสมุย"]
};

// --- Image Mapping System ---
// วิธีเปลี่ยนรูป: แก้ไข URL ในเครื่องหมายคำพูดด้านล่าง หรือเพิ่มบรรทัดใหม่ "ชื่อจังหวัด": "URL_รูปภาพ",
// แนะนำให้ใช้รูปแนวนอน (Landscape) เพื่อความสวยงาม
const PROVINCE_IMAGES = {
    // --- ภาคเหนือ ---
    "เชียงใหม่": "https://www.ananda.co.th/blog/thegenc/wp-content/uploads/2024/02/%E0%B9%84%E0%B8%A1%E0%B9%88%E0%B8%A1%E0%B8%B5%E0%B8%8A%E0%B8%B7%E0%B9%88%E0%B8%AD-1145-x-550-px-17-1.png", // Wat Phra That Doi Suthep vibe
    "เชียงราย": "https://img.kapook.com/u/2015/passakorn/June15/abroad/watrongkhun_600-400.jpg", // White Temple style
    "น่าน": "https://www.opensmiletours.com/images/editor/%E0%B8%96%E0%B8%99%E0%B8%99%E0%B8%AB%E0%B8%A1%E0%B8%B2%E0%B8%A2%E0%B9%80%E0%B8%A5%E0%B8%82_3.jpg", // Mountain Road
    "แม่ฮ่องสอน": "https://f.ptcdn.info/038/067/000/q1j1lplhuurSXJA3Xyl-o.jpg", // Mist/Nature
    "ลำปาง": "https://mediaim.expedia.com/destination/2/e54a83d8d0633df2897d29a8db10e152.jpg", // Northern style
    "พะเยา": "https://img.kapook.com/u/2018/sutasinee/01/d8.jpg", // Lake/Mountain
    "แพร่": "https://www.tatnewsthai.org/storage/Interesting_articles/2.jpg", // Traditional House style
    "สุโขทัย": "https://images.unsplash.com/photo-1584883733033-02e0c0903328?auto=format&fit=crop&w=800&q=80", // Ancient Ruins
    "เพชรบูรณ์": "https://images.unsplash.com/photo-1596547608240-62287c800c46?auto=format&fit=crop&w=800&q=80", // Phu Tub Berk
    "พิษณุโลก": "https://images.unsplash.com/photo-1622359560424-648604771234?auto=format&fit=crop&w=800&q=80", // Temple/River
    "ตาก": "https://cdn.spsmartvan.com/wp-content/uploads/2025/03/2.-%E0%B9%80%E0%B8%82%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%99%E0%B8%A0%E0%B8%B9%E0%B8%A1%E0%B8%B4%E0%B8%9E%E0%B8%A5.jpeg", // Nature/Mountain
    "ลำพูน": "https://www.lamphun.go.th/uploads/gallery/aboutus/9/IMG_0037.jpg", // Temple/City
    "อุตรดิตถ์": "https://cms.dmpcdn.com/travel/2021/01/07/09b512d0-50d5-11eb-89e4-35f1a97d3869_original.jpg", // Mountain
    // --- ภาคอีสาน ---
    "นครราชสีมา": "https://nakhonratchasima.moc.go.th/th/file/get/file/2023092591204e43fd5532c7506d03b582dc08c7152255.png", // Khao Yai
    "ขอนแก่น": "https://cdn-67a48911c1ac1822804db6f2.closte.com/wp-content/uploads/location-2.jpg", // City/Lake
    "อุบลราชธานี": "https://images.unsplash.com/photo-1597910086961-1f953c3f813c?auto=format&fit=crop&w=800&q=80", // Sam Phan Bok
    "อุดรธานี": "https://images.unsplash.com/photo-1626154546527-3199c0639b86?auto=format&fit=crop&w=800&q=80", // Red Lotus Lake
    "บุรีรัมย์": "https://images.unsplash.com/photo-1592293374223-9c8821949394?auto=format&fit=crop&w=800&q=80", // Castle
    "เลย": "https://images.unsplash.com/photo-1598424268677-336332152011?auto=format&fit=crop&w=800&q=80", // Phu Kradueng
    "หนองคาย": "https://images.unsplash.com/photo-1629708761273-51824497573a?auto=format&fit=crop&w=800&q=80", // Mekong River
    "บึงกาฬ": "https://autoinfo.co.th/uploads/2025/08/1240_2025081414111078.jpg", // Three Whale Rock
    "นครพนม": "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=800&q=80", // River vibe
    "ชัยภูมิ": "https://img.kapook.com/u/2019/supattra_wat/chai/c9.jpg", // Siam Tulip Field
    "กาฬสินธุ์": "https://img.kapook.com/u/2016/suppaporn/kalasin/pic02.jpg", // Dinosaur Park

    // --- ภาคกลาง ---
    "กรุงเทพมหานคร": "https://www.b2hotel.com/wp-content/uploads/2023/01/Bangkok-1024x683.jpg", // Wat Arun
    "พระนครศรีอยุธยา": "https://images.unsplash.com/photo-1599583764832-6a36289dc685?auto=format&fit=crop&w=800&q=80", // Ruins
    "กาญจนบุรี": "https://www.thefloathouseriverkwai.com/wp-content/uploads/2024/09/9.1-%E0%B8%A3%E0%B8%A7%E0%B8%A1-7-%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%9E%E0%B8%93%E0%B8%B5%E0%B8%81%E0%B8%B2%E0%B8%8D%E0%B8%88%E0%B8%99%E0%B8%9A%E0%B8%B8%E0%B8%A3%E0%B8%B5.webp", // River Kwai/Nature
    "สระบุรี": "https://images.unsplash.com/photo-1596898852332-95777ce41865?auto=format&fit=crop&w=800&q=80", // Sunflower
    "ลพบุรี": "https://images.unsplash.com/photo-1628178651086-5389659d8719?auto=format&fit=crop&w=800&q=80", // Monkey
    "นครปฐม": "https://images.unsplash.com/photo-1605537964076-390b2241d996?auto=format&fit=crop&w=800&q=80", // Phra Pathom Chedi
    "สมุทรสงคราม": "https://images.unsplash.com/photo-1579606869032-6b940e704771?auto=format&fit=crop&w=800&q=80", // Floating Market
    "สมุทรปราการ": "https://images.unsplash.com/photo-1614080183350-252329615639?auto=format&fit=crop&w=800&q=80", // Erawan Museum
    "สุพรรณบุรี": "https://images.unsplash.com/photo-1625822986847-a89c381c009d?auto=format&fit=crop&w=800&q=80", // Dragon/Chinese style
    "กำแพงเพชร": "https://www.dooasia.com/wp-content/uploads/2014/12/%E0%B8%AD%E0%B8%B8%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%99%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%A7%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%A8%E0%B8%B2%E0%B8%AA%E0%B8%95%E0%B8%A3%E0%B9%8C%E0%B8%81%E0%B8%B3%E0%B9%81%E0%B8%9E%E0%B8%87%E0%B9%80%E0%B8%9E%E0%B8%8A%E0%B8%A31.jpg", // Temple/Nature
    "ฉะเชิงเทรา": "https://www.tnnthailand.com/static/images/a12b99d9-1ec4-4a51-b1a9-8c60d3cf69b7.jpg", // Wat Sothon
    // --- ภาคตะวันออก ---
    "ชลบุรี": "https://images.unsplash.com/photo-1599228919690-337d1d4d38cb?auto=format&fit=crop&w=800&q=80", // Pattaya
    "ระยอง": "https://images.unsplash.com/photo-1590088960844-323f4625d57b?auto=format&fit=crop&w=800&q=80", // Beach
    "ตราด": "https://images.unsplash.com/photo-1552559388-756181f9b5a2?auto=format&fit=crop&w=800&q=80", // Island
    "จันทบุรี": "https://cms.dmpcdn.com/travel/2020/06/25/de1cdf50-b6c8-11ea-b61c-7dd99cb3fb2c_original.JPG", // Coast/Road

    // --- ภาคตะวันตก (รวมใน Central ตาม Region code) ---
    "ประจวบคีรีขันธ์": "https://images.unsplash.com/photo-1565529452097-4b7135835928?auto=format&fit=crop&w=800&q=80", // Hua Hin
    "เพชรบุรี": "https://images.unsplash.com/photo-1596541655060-d66765793e23?auto=format&fit=crop&w=800&q=80", // Khao Wang
    "ราชบุรี": "https://images.unsplash.com/photo-1592666504295-8d546205809c?auto=format&fit=crop&w=800&q=80", // Nature/Jars

    // --- ภาคใต้ ---
    "ภูเก็ต": "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=800&q=80", // James Bond Island
    "กระบี่": "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?auto=format&fit=crop&w=800&q=80", // Railay Beach
    "สุราษฎร์ธานี": "https://images.unsplash.com/photo-1533230408806-388342d7335d?auto=format&fit=crop&w=800&q=80", // Khao Sok
    "พังงา": "https://images.unsplash.com/photo-1558962226-17b5a83a483a?auto=format&fit=crop&w=800&q=80", // Bay
    "สงขลา": "https://images.unsplash.com/photo-1619445104271-e945c71a3964?auto=format&fit=crop&w=800&q=80", // Mermaid/Sea
    "สตูล": "https://images.unsplash.com/photo-1552559388-756181f9b5a2?auto=format&fit=crop&w=800&q=80", // Koh Lipe
    "ตรัง": "https://images.unsplash.com/photo-1506665531195-3566aa2b7d20?auto=format&fit=crop&w=800&q=80", // Emerald Cave vibe
    "ระนอง": "https://images.unsplash.com/photo-1589967744729-2e1e072b226e?auto=format&fit=crop&w=800&q=80", // Grass Hills
    "นครศรีธรรมราช": "https://images.unsplash.com/photo-1605625732297-d8617d91684c?auto=format&fit=crop&w=800&q=80", // Wat Phra Mahathat
    "ปัตตานี": "https://png.pngtree.com/thumb_back/fh260/background/20221004/pngtree-central-mosque-pattani-thailand-pattani-places-worship-photo-image_14929196.jpg", // Mosque
    "ยะลา": "https://images.unsplash.com/photo-1590422749842-b062b322e70e?auto=format&fit=crop&w=800&q=80" // Betong Mist
};

// Fallback Images (ใช้เมื่อไม่มีในรายการข้างบน)
const REGIONAL_DEFAULTS = {
    'north': "https://images.unsplash.com/photo-1596707474776-47da6b911804?auto=format&fit=crop&w=800&q=80", // Mountain/Temple
    'northeast': "https://images.unsplash.com/photo-1543051933-2895f32eb2c1?auto=format&fit=crop&w=800&q=80", // Rice Field/Dry
    'central': "https://images.unsplash.com/photo-1563784113-d096a715392b?auto=format&fit=crop&w=800&q=80", // River/Canal
    'south': "https://images.unsplash.com/photo-1552559388-756181f9b5a2?auto=format&fit=crop&w=800&q=80" // Sea/Palm
};

function getProvinceImage(provinceName, region) {
    // 1. ลองหารูปเฉพาะจังหวัด
    if (PROVINCE_IMAGES[provinceName]) {
        return PROVINCE_IMAGES[provinceName];
    }
    // 2. ถ้าไม่มี ให้ใช้รูปกลางๆ ของภาคนั้น
    return REGIONAL_DEFAULTS[region] || REGIONAL_DEFAULTS['central'];
}

// State Variables
let currentMarker = null;
let currentLat = 0;
let currentLng = 0;
let currentProvinceName = "";
let userLocationMarker = null; // To store the user's location marker
let userLocationCircle = null; // To store the accuracy circle
let isLocating = false;        // Flag to check if geolocation is active
let locationWatcherId = null;  // ID of the watcher to be able to stop it
let routingControl = null;     // To store routing control
let advancedSearchMarker = null; // For non-province search
let travelMode = 'car';        // 'car' or 'bike'
let nearbyMarkers = [];        // Store nearby place markers
let favorites = new Set(JSON.parse(localStorage.getItem('favorites')) || []); // Load favorites

// --- 2. Map Initialization ---
const map = L.map('map', {
    zoomControl: false,
    minZoom: 5
}).setView([13.7563, 100.5018], 6);

L.control.zoom({ position: 'bottomright' }).addTo(map);

// --- Map Layers ---
const streetLayer = L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager_nolabels/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap &copy; CARTO',
    zIndex: 1 // ให้เป็นพื้นหลัง (Layer ล่างสุด)
});

const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
    zIndex: 1 // ให้เป็นพื้นหลัง (Layer ล่างสุด)
});

// เลเยอร์ชื่อสถานที่และถนน (สำหรับวางซ้อนบนดาวเทียม)
const satelliteLabels = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
    zIndex: 10, // ให้ลอยอยู่เหนือพื้นหลังเสมอ
    className: 'map-labels' // เพิ่ม Class เพื่อจัดการสี
});
const satelliteStreets = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}', {
    zIndex: 10, // ให้ลอยอยู่เหนือพื้นหลังเสมอ
    className: 'map-streets' // เพิ่ม Class เพื่อจัดการสี
});

// Default to street
streetLayer.addTo(map);
satelliteLabels.addTo(map); // เปิดชื่อสถานที่ในโหมดปกติด้วย
satelliteStreets.addTo(map); // เปิดเส้นถนนในโหมดปกติด้วย

// --- Layer Toggle Logic ---
const layerToggleBtn = document.getElementById('layer-toggle-btn');
let isSatellite = false;

if (layerToggleBtn) {
    layerToggleBtn.addEventListener('click', () => {
        if (isSatellite) {
            map.removeLayer(satelliteLayer);
            streetLayer.addTo(map);
            isSatellite = false;
            document.body.classList.remove('satellite-mode');
            layerToggleBtn.classList.remove('bg-blue-600', 'text-white');
            layerToggleBtn.classList.add('bg-white', 'text-gray-600');
        } else {
            map.removeLayer(streetLayer);
            satelliteLayer.addTo(map);
            isSatellite = true;
            document.body.classList.add('satellite-mode');
            layerToggleBtn.classList.remove('bg-white', 'text-gray-600');
            layerToggleBtn.classList.add('bg-blue-600', 'text-white');
        }
    });
}

setTimeout(() => { map.invalidateSize(); }, 100);

// --- Map Interaction (Click to Select) ---
map.on('click', (e) => {
    // หาจังหวัดที่ใกล้จุดที่คลิกที่สุด
    let nearest = null;
    let minDist = Infinity;
    
    rawProvinces.forEach(p => {
        const dist = map.distance(e.latlng, [p.lat, p.lng]); // ระยะทางเป็นเมตร
        if (dist < minDist) {
            minDist = dist;
            nearest = p;
        }
    });

    // ถ้าจังหวัดที่ใกล้อยู่ในระยะ 60 กม. ให้เลือกจังหวัดนั้น (ป้องกันการคลิกในทะเลไกลๆ แล้วไปเลือกจังหวัด)
    if (nearest && minDist < 60000) {
        selectProvince(nearest);
    }
});

// --- 3. Sidebar Logic ---

const listView = document.getElementById('list-view');
const detailView = document.getElementById('detail-view');
const listContainer = document.getElementById('province-list-container');
const welcomeState = document.getElementById('welcome-state');
const emptyState = document.getElementById('empty-state');
const searchInput = document.getElementById('search-input');
const clearBtn = document.getElementById('clear-btn');
const filterBtns = document.querySelectorAll('.filter-chip');

// Render List
function renderList(provinces) {
    listContainer.innerHTML = '';
    listContainer.className = ''; // Reset classes
    
    if (provinces.length === 0) {
        emptyState.classList.remove('hidden');
        welcomeState.classList.add('hidden');
        return;
    } else {
        emptyState.classList.add('hidden');
        welcomeState.classList.add('hidden');
    }

    if (activeRegion === 'favorite') {
        // Grid View for Favorites
        listContainer.className = 'grid grid-cols-2 gap-3 p-3 pb-20';
        
        provinces.forEach((p, index) => {
            const item = document.createElement('div');
            item.className = 'province-card-grid group relative overflow-hidden rounded-xl shadow-sm cursor-pointer bg-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300';
            const imgUrl = getProvinceImage(p.name, p.region);
            
            item.innerHTML = `
                <div class="aspect-[4/3] w-full relative">
                    <img src="${imgUrl}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="${p.name}" loading="lazy">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90"></div>
                    <div class="absolute bottom-0 left-0 p-3 w-full">
                        <h3 class="text-white font-bold text-sm truncate drop-shadow-md">${p.name}</h3>
                        <p class="text-white/80 text-[10px] truncate drop-shadow-sm">${regionNames[p.region]}</p>
                    </div>
                    <div class="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-yellow-400 text-xs shadow-sm border border-white/10">
                        <i class="fas fa-bookmark"></i>
                    </div>
                </div>
            `;
            item.onclick = () => selectProvince(p);
            item.style.opacity = '0';
            item.style.animation = `fadeInUp 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards`;
            item.style.animationDelay = `${index * 0.05}s`;
            listContainer.appendChild(item);
        });
    } else {
        // List View for others
        provinces.forEach((p, index) => {
            const item = document.createElement('div');
            const isFav = favorites.has(p.name);
            item.className = 'province-item';
            item.innerHTML = `
                <div class="flex items-center gap-3">
                    <div class="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-sm border border-blue-100 text-blue-500">
                        <i class="${isFav ? 'fas fa-bookmark text-yellow-500' : 'fas fa-map-marker-alt'}"></i>
                    </div>
                    <div>
                        <div class="font-medium">${p.name}</div>
                        <div class="text-xs opacity-70">${regionNames[p.region]}</div>
                    </div>
                </div>
                <i class="fas fa-chevron-right opacity-40 text-xs"></i>
            `;
            item.onclick = () => selectProvince(p);
            item.style.animationDelay = `${index * 0.03}s`; // เพิ่ม Delay ให้แต่ละรายการไม่เท่ากัน
            listContainer.appendChild(item);
        });
    }
}

// Filter Logic
let activeRegion = 'all';

function switchMainTab(tab) {
    const navExplore = document.getElementById('nav-explore');
    const navSaved = document.getElementById('nav-saved');
    const filterScroll = document.querySelector('.filter-scroll');

    if (tab === 'saved') {
        // Activate Saved Tab
        navSaved.classList.add('active');
        navExplore.classList.remove('active');
        
        // Update Icons style
        navSaved.querySelector('div').classList.add('bg-blue-50', 'text-blue-600');
        navExplore.querySelector('div').classList.remove('bg-red-50', 'text-red-600');
        navExplore.querySelector('span').classList.remove('text-red-600');
        navSaved.querySelector('span').classList.add('text-blue-600');

        // Trigger Filter
        filterRegion('favorite', null);
        
        // Hide Region Filters
        if(filterScroll) filterScroll.classList.add('hidden');

    } else {
        // Activate Explore Tab
        navExplore.classList.add('active');
        navSaved.classList.remove('active');

        // Update Icons style
        navExplore.querySelector('div').classList.add('bg-red-50', 'text-red-600');
        navExplore.querySelector('span').classList.add('text-red-600');
        navSaved.querySelector('div').classList.remove('bg-blue-50', 'text-blue-600');
        navSaved.querySelector('span').classList.remove('text-blue-600');

        // Show Filter Chips
        if(filterScroll) filterScroll.classList.remove('hidden');

        // Reset to All if coming from Saved
        if (activeRegion === 'favorite') {
            filterRegion('all', document.querySelector('.filter-chip')); 
        } else {
            filterList();
        }
    }
}

function filterRegion(region, btn) {
    activeRegion = region;
    filterBtns.forEach(b => b.classList.remove('active'));
    if(btn) btn.classList.add('active');
    filterList();

    if (region === 'favorite') {
        // ไม่ต้อง Fly ไปไหน ให้แสดงรายการเฉยๆ หรือจะหาจุดกึ่งกลางของ Favorites ก็ได้ (ข้ามไปก่อนเพื่อความง่าย)
        return;
    }
    if (region !== 'all') {
        const targets = rawProvinces.filter(p => p.region === region);
        if(targets.length > 0) {
            const avgLat = targets.reduce((sum, p) => sum + p.lat, 0) / targets.length;
            const avgLng = targets.reduce((sum, p) => sum + p.lng, 0) / targets.length;
            map.flyTo([avgLat, avgLng], 7);
        }
    } else {
        map.flyTo([13.7563, 100.5018], 6);
    }
    goBackToList();
}

function filterList() {
    // ถ้ามีการค้นหา (พิมพ์หรือเสียง) ขณะเปิดหน้า Detail อยู่ ให้กลับไปหน้า List ทันที
    if (detailView.classList.contains('active')) {
        goBackToList();
    }

    let query = searchInput.value.trim();
    // ลบคำว่า "จังหวัด" ออกเพื่อให้ค้นหาง่ายขึ้น (เผื่อ Voice Search ใส่มาให้)
    query = query.replace(/^จังหวัด/, '').trim();

    let filtered = rawProvinces;

    if (activeRegion === 'favorite') {
        filtered = filtered.filter(p => favorites.has(p.name));
    } else if (activeRegion !== 'all') {
        filtered = filtered.filter(p => p.region === activeRegion);
    }

    if (query.length > 0) {
        filtered = filtered.filter(p => {
            // 1. ค้นหาจากชื่อเต็ม (ปกติ)
            if (p.name.includes(query)) return true;
            // 2. ค้นหาแบบกลับกัน (เผื่อพูดประโยคยาว เช่น "อยากไปภูเก็ต")
            if (query.includes(p.name)) return true;
            // 3. ค้นหาจากชื่อเล่น/ชื่อย่อ
            const aliases = provinceAliases[p.name];
            if (aliases) {
                return aliases.some(alias => query.includes(alias) || alias.includes(query));
            }
            return false;
        });
        clearBtn.classList.remove('hidden');
        welcomeState.classList.add('hidden');
    } else {
        clearBtn.classList.add('hidden');
        if(activeRegion === 'all' && favorites.size === 0) welcomeState.classList.remove('hidden');
        else welcomeState.classList.add('hidden');
    }
    renderList(filtered);
}

searchInput.addEventListener('input', () => {
    // Reset the empty state message to its default before filtering
    emptyState.innerHTML = `<i class="fas fa-map-marked-alt text-4xl mb-3"></i><p>ไม่พบจังหวัดที่ค้นหา</p>`;
    filterList();
});

searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        performAdvancedSearch(searchInput.value);
    }
});
function clearSearch() { 
    searchInput.value = ''; 
    emptyState.innerHTML = `<i class="fas fa-map-marked-alt text-4xl mb-3"></i><p>ไม่พบจังหวัดที่ค้นหา</p>`;
    filterList(); }

// --- 4. Select Province & Details ---

function selectProvince(province) {
    currentLat = province.lat;
    currentLng = province.lng;
    currentProvinceName = province.name;

    // Clear previous advanced search marker
    if (advancedSearchMarker) {
        map.removeLayer(advancedSearchMarker);
        advancedSearchMarker = null;
    }

    // 1. Map Action
    map.flyTo([province.lat, province.lng], 10, { duration: 1.5 });

    if (currentMarker) map.removeLayer(currentMarker);
    
    // --- RED PIN ICON (Google Style) ---
    const redPinIcon = L.divIcon({
        html: `<div class="pin-drop" style="font-size: 42px; color: #ea4335; filter: drop-shadow(0 4px 6px rgba(0,0,0,0.4)); text-align: center; margin-top: -40px;">
                <i class="fas fa-map-marker-alt"></i>
               </div>`,
        className: 'custom-red-pin',
        iconSize: [40, 42],
        iconAnchor: [20, 42] // Anchored at the bottom tip
    });

    currentMarker = L.marker([province.lat, province.lng], { icon: redPinIcon }).addTo(map);

    // 2. UI Action
    listView.style.display = 'none';
    detailView.classList.add('active');

    // Mobile: Adjust Sidebar to show map context (Half screen)
    if (window.innerWidth <= 768) {
        const sb = document.getElementById('sidebar');
        sb.classList.remove('expanded');
        sb.style.height = '40vh'; // Set to half height
    }

    // 3. Populate Details
    document.getElementById('detail-name').innerText = province.name;
    document.getElementById('detail-region').innerText = regionNames[province.region];
    updateFavoriteBtnState(); // Update star icon
    
    // --- SET IMAGE WITH FALLBACK ---
    const targetUrl = getProvinceImage(province.name, province.region);
    const heroDiv = document.getElementById('detail-hero');
    
    // Set temporary default immediately
    const defaultUrl = 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=800&q=60';
    heroDiv.style.backgroundImage = `url('${defaultUrl}')`;

    // Try loading actual image
    const img = new Image();
    img.src = targetUrl;
    img.onload = () => {
        heroDiv.style.backgroundImage = `url('${targetUrl}')`;
    };
    img.onerror = () => {
        console.warn("Could not load image for", province.name, "falling back to default.");
        // Keep the default
    };

    document.getElementById('google-map-link').href = `https://www.google.com/maps/search/?api=1&query=${province.lat},${province.lng}`;

    // Reset AI & Weather
    document.getElementById('ai-content').innerHTML = '';
    document.getElementById('ai-content').classList.add('hidden');
    document.getElementById('ask-ai-btn').classList.remove('hidden');
    document.getElementById('ai-loading').classList.add('hidden');

    // Clear Route
    if (routingControl) {
        map.removeControl(routingControl);
        routingControl = null;
    }
    document.getElementById('route-info').classList.add('hidden');
    clearNearbyMarkers(); // Clear nearby places when switching
    
    fetchWeather(province.lat, province.lng);
}

function goBackToList() {
    detailView.classList.remove('active');
    listView.style.display = 'block';
    setTimeout(() => { detailView.style.display = ''; }, 100);
    
    // Mobile: Collapse Sidebar back to list view
    document.getElementById('sidebar').classList.remove('expanded');
    const sb = document.getElementById('sidebar');
    sb.style.height = ''; // Clear inline height
    sb.classList.remove('expanded');

    if (routingControl) {
        map.removeControl(routingControl);
        routingControl = null;
    }
    document.getElementById('route-info').classList.add('hidden');
    clearNearbyMarkers();
}

function randomProvince() {
    const randomIndex = Math.floor(Math.random() * rawProvinces.length);
    selectProvince(rawProvinces[randomIndex]);
}

function shareProvince() {
    if (navigator.share) {
        navigator.share({
            title: `เที่ยว${currentProvinceName}กัน!`,
            text: `ฉันกำลังดูข้อมูลจังหวัด ${currentProvinceName} ใน Thailand Explorer \n\n`,
            url: window.location.href
        }).catch((error) => console.log('Error sharing', error));
    } else {
        alert('เบราว์เซอร์ของคุณไม่รองรับการแชร์');
    }
}

async function performAdvancedSearch(query) {
    if (query.trim().length < 3) {
        return; // ไม่ค้นหาคำที่สั้นเกินไป
    }

    const searchIcon = document.querySelector('.search-header .fa-search, .search-header .fa-spinner');
    searchIcon.classList.remove('fa-search');
    searchIcon.classList.add('fa-spinner', 'fa-spin');

    if (advancedSearchMarker) {
        map.removeLayer(advancedSearchMarker);
        advancedSearchMarker = null;
    }

    try {
        const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query + ', ประเทศไทย')}`);
        const data = await response.json();

        if (data && data.length > 0) {
            const result = data[0];
            const lat = parseFloat(result.lat);
            const lon = parseFloat(result.lon);
            const displayName = result.display_name;

            // เรียกใช้ฟังก์ชันแสดงรายละเอียดสถานที่ (เหมือนจังหวัด) เพื่อให้คำนวณเส้นทางได้
            selectAdvancedLocation({
                name: query,
                displayName: displayName,
                lat: lat,
                lng: lon
            });

        } else {
            alert(`ไม่พบสถานที่สำหรับ "${query}"`);
        }

    } catch (error) {
        console.error("Advanced search error:", error);
        alert("เกิดข้อผิดพลาดในการค้นหาสถานที่");
    } finally {
        searchIcon.classList.add('fa-search');
        searchIcon.classList.remove('fa-spinner', 'fa-spin');
    }
}

function selectAdvancedLocation(location) {
    currentLat = location.lat;
    currentLng = location.lng;
    currentProvinceName = location.name;

    // Clear previous markers
    if (currentMarker) map.removeLayer(currentMarker);
    if (advancedSearchMarker) map.removeLayer(advancedSearchMarker);

    // Map Action
    map.flyTo([location.lat, location.lng], 16, { duration: 1.5 });

    // Blue Pin for specific location
    const bluePinIcon = L.divIcon({
        html: `<div class="pin-drop" style="font-size: 42px; color: #3b82f6; filter: drop-shadow(0 4px 6px rgba(0,0,0,0.4)); text-align: center; margin-top: -40px;">
                <i class="fas fa-map-pin"></i>
               </div>`,
        className: 'custom-blue-pin',
        iconSize: [40, 42],
        iconAnchor: [20, 42]
    });
    advancedSearchMarker = L.marker([location.lat, location.lng], { icon: bluePinIcon }).addTo(map);

    // UI Action: Switch to Detail View
    listView.style.display = 'none';
    detailView.classList.add('active');

    // Mobile: Adjust Sidebar (Half screen)
    if (window.innerWidth <= 768) {
        const sb = document.getElementById('sidebar');
        sb.classList.remove('expanded');
        sb.style.height = '40vh';
    }

    // Populate Details
    document.getElementById('detail-name').innerText = location.name;
    // Show full address in the region tag, truncated if too long
    let address = location.displayName;
    if (address.length > 60) address = address.substring(0, 60) + '...';
    document.getElementById('detail-region').innerText = address;
    updateFavoriteBtnState(); // Note: Favorites currently only work well for Provinces by name
    
    // Set Generic Image
    const heroDiv = document.getElementById('detail-hero');
    // ใช้สีพื้นหลังแบบ Gradient แทนรูปภาพ สำหรับสถานที่ทั่วไป (เขต/อำเภอ/ซอย)
    heroDiv.style.backgroundImage = 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)';

    document.getElementById('google-map-link').href = `https://www.google.com/maps/search/?api=1&query=${location.lat},${location.lng}`;

    // Reset AI & Weather
    document.getElementById('ai-content').innerHTML = '';
    document.getElementById('ai-content').classList.add('hidden');
    document.getElementById('ask-ai-btn').classList.remove('hidden');
    document.getElementById('ai-loading').classList.add('hidden');

    // Clear Route (if any)
    if (routingControl) {
        map.removeControl(routingControl);
        routingControl = null;
    }
    document.getElementById('route-info').classList.add('hidden');
    clearNearbyMarkers();
    
    fetchWeather(location.lat, location.lng);
}

function setTravelMode(mode) {
    travelMode = mode;
    
    const btnCar = document.getElementById('btn-mode-car');
    const btnBike = document.getElementById('btn-mode-bike');

    // Reset classes
    const activeClasses = ['bg-white', 'text-gray-800', 'shadow-sm'];
    const inactiveClasses = ['text-gray-500', 'hover:text-gray-700'];

    if (mode === 'car') {
        btnCar.classList.add(...activeClasses);
        btnCar.classList.remove(...inactiveClasses);
        btnBike.classList.remove(...activeClasses);
        btnBike.classList.add(...inactiveClasses);
    } else {
        btnBike.classList.add(...activeClasses);
        btnBike.classList.remove(...inactiveClasses);
        btnCar.classList.remove(...activeClasses);
        btnCar.classList.add(...inactiveClasses);
    }
}

function calculateRoute() {
    if (!userLocationMarker) {
        alert('กรุณากดปุ่ม "ค้นหาตำแหน่งของฉัน" (มุมขวาล่าง) ก่อนเริ่มคำนวณเส้นทาง');
        startLocating();
        return;
    }

        // Mobile: Minimize sidebar to show route on map
        if (window.innerWidth <= 768) {
            const sb = document.getElementById('sidebar');
            sb.classList.remove('expanded');
            sb.style.height = '15vh';
        }

    const userLatLng = userLocationMarker.getLatLng();
    const destLatLng = L.latLng(currentLat, currentLng);
    const routeInfo = document.getElementById('route-info');

    // Show loading
    routeInfo.classList.remove('hidden');
    document.getElementById('route-dist').innerText = 'กำลังคำนวณ...';
    document.getElementById('route-time').innerText = '...';

    if (routingControl) {
        map.removeControl(routingControl);
    }

    routingControl = L.Routing.control({
        waypoints: [
            userLatLng,
            destLatLng
        ],
        router: L.Routing.osrmv1({
            serviceUrl: 'https://router.project-osrm.org/route/v1',
            profile: 'driving'
        }),
        lineOptions: {
            styles: [{color: travelMode === 'bike' ? '#f59e0b' : '#10b981', opacity: 0.8, weight: 6}]
        },
        createMarker: function() { return null; }, // ไม่สร้างหมุดเพิ่ม
        addWaypoints: false,
        draggableWaypoints: false,
        fitSelectedRoutes: true,
        show: false // ซ่อนกล่องข้อความ Default
    }).addTo(map);

    routingControl.on('routesfound', function(e) {
        const routes = e.routes;
        const summary = routes[0].summary;
        
        // จัดรูปแบบระยะทาง (มีลูกน้ำคั่นหลักพัน)
        const distKm = (summary.totalDistance / 1000).toLocaleString('th-TH', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
        
        // ปรับเวลาตามพาหนะ (OSRM driving เป็นฐาน)
        // OSRM มักคำนวณแบบรถโล่ง (Free flow)
        // รถยนต์: ในไทยรถติด/มีไฟแดงเยอะ บวกเผื่อ 20%
        // มอเตอร์ไซค์: ซอกแซกได้ ทำเวลาได้ดีกว่ารถยนต์ในเมือง และใกล้เคียง Free flow ในทางไกล
        let adjustedTime = summary.totalTime;
        
        if (travelMode === 'car') {
            adjustedTime = adjustedTime * 1.2; // เผื่อรถติด 20%
        }
        // มอเตอร์ไซค์ใช้เวลาตาม OSRM (Free flow) หรือเร็วกว่ารถยนต์ที่ติดขัด

        const totalMinutes = Math.round(adjustedTime / 60);
        const hours = Math.floor(totalMinutes / 60);
        const minutes = totalMinutes % 60;
        
        let timeStr = hours > 0 ? `${hours} ชม. ${minutes} นาที` : `${minutes} นาที`;

        // Update Icon
        document.getElementById('route-icon-container').innerHTML = travelMode === 'bike' ? '<i class="fas fa-motorcycle"></i>' : '<i class="fas fa-car"></i>';
        document.getElementById('route-dist').innerText = `${distKm} กม.`;
        document.getElementById('route-time').innerText = timeStr;
    });
}

// --- 5. Weather API ---
async function fetchWeather(lat, lng) {
    const tempEl = document.getElementById('weather-temp');
    const descEl = document.getElementById('weather-desc');
    const iconEl = document.getElementById('weather-icon');
    const humidEl = document.getElementById('weather-humidity');

    tempEl.innerText = '--°C';
    descEl.innerText = 'กำลังโหลด...';

    try {
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,weather_code&timezone=Asia%2FBangkok`);
        const data = await response.json();
        
        const code = data.current.weather_code;
        const info = getWeatherInfo(code);
        
        tempEl.innerText = `${data.current.temperature_2m}°C`;
        humidEl.innerText = `${data.current.relative_humidity_2m}%`;
        descEl.innerText = info.desc;
        iconEl.innerText = info.icon;
    } catch (e) {
        descEl.innerText = 'ไม่สามารถโหลดข้อมูล';
    }
}

function getWeatherInfo(code) {
    if (code === 0) return { icon: '☀️', desc: 'ฟ้าโปร่ง' };
    if (code >= 1 && code <= 3) return { icon: '⛅', desc: 'มีเมฆบางส่วน' };
    if (code >= 45 && code <= 48) return { icon: '🌫️', desc: 'มีหมอก' };
    if (code >= 51 && code <= 67) return { icon: '🌧️', desc: 'ฝนตก' };
    if (code >= 80 && code <= 99) return { icon: '⛈️', desc: 'ฝนฟ้าคะนอง' };
    return { icon: '🌤️', desc: 'ปกติ' };
}

// --- 6. Favorites Feature ---
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-6 py-3 rounded-full shadow-lg text-sm z-[3000] flex items-center gap-2 transition-all duration-300 opacity-0 translate-y-4';
    toast.innerHTML = `<i class="fas fa-check-circle text-green-400"></i> ${message}`;
    document.body.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
        toast.classList.remove('opacity-0', 'translate-y-4');
    });

    // Remove after delay
    setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-4');
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

function toggleFavorite() {
    if (!currentProvinceName) return;

    if (favorites.has(currentProvinceName)) {
        favorites.delete(currentProvinceName);
        showToast(`ลบ ${currentProvinceName} แล้ว`);
    } else {
        favorites.add(currentProvinceName);
        showToast(`บันทึก ${currentProvinceName} แล้ว`);
    }

    // Save to LocalStorage
    localStorage.setItem('favorites', JSON.stringify([...favorites]));
    
    updateFavoriteBtnState();
    
    // If currently filtering by saved, refresh list
    if (activeRegion === 'favorite') {
        filterList();
    } else {
        // Just re-render to update icons
        renderList(rawProvinces.filter(p => activeRegion === 'all' || p.region === activeRegion));
    }
}

function updateFavoriteBtnState() {
    const btn = document.getElementById('favorite-btn');
    const icon = btn.querySelector('i');
    
    if (favorites.has(currentProvinceName)) {
        btn.classList.add('active');
        icon.className = 'fas fa-bookmark';
    } else {
        btn.classList.remove('active');
        icon.className = 'far fa-bookmark';
    }
}

// --- 7. Nearby Places (Overpass API) ---
async function searchNearby(type) {
    if (!currentLat || !currentLng) return;

    clearNearbyMarkers();
    
    // Show loading indicator on map (simple toast)
    const loadingToast = document.createElement('div');
    loadingToast.className = 'fixed bottom-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-4 py-2 rounded-full text-sm z-[2000] shadow-lg flex items-center gap-2';
    loadingToast.innerHTML = '<i class="fas fa-spinner fa-spin"></i> กำลังค้นหา...';
    document.body.appendChild(loadingToast);

    let query = '';
    let iconClass = '';
    let color = '';

    // Construct Overpass QL Query (Radius 5km) around currentLat/currentLng
    const radius = 5000;
    const lat = currentLat;
    const lon = currentLng;

    if (!lat || !lon) {
        loadingToast.remove();
        alert('กรุณาเลือกจังหวัดหรือจุดปลายทางก่อนค้นหา');
        return;
    }

    if (type === 'restaurant') {
        query = `
[out:json][timeout:25];
(
  node["amenity"="restaurant"](around:${radius},${lat},${lon});
  way["amenity"="restaurant"](around:${radius},${lat},${lon});
  relation["amenity"="restaurant"](around:${radius},${lat},${lon});
);
out center;
`;
        iconClass = 'fa-utensils';
        color = '#f97316'; // Orange
    } else if (type === 'hotel') {
        query = `
[out:json][timeout:25];
(
  node["tourism"="hotel"](around:${radius},${lat},${lon});
  way["tourism"="hotel"](around:${radius},${lat},${lon});
  relation["tourism"="hotel"](around:${radius},${lat},${lon});
);
out center;
`;
        iconClass = 'fa-bed';
        color = '#3b82f6'; // Blue
    } else if (type === 'attraction') {
        query = `
[out:json][timeout:25];
(
  node["tourism"="attraction"](around:${radius},${lat},${lon});
  node["tourism"="viewpoint"](around:${radius},${lat},${lon});
  way["tourism"="attraction"](around:${radius},${lat},${lon});
  relation["tourism"="attraction"](around:${radius},${lat},${lon});
);
out center;
`;
        iconClass = 'fa-camera';
        color = '#10b981'; // Green
    }

    try {
        const response = await fetch('https://overpass-api.de/api/interpreter', {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain; charset=UTF-8' },
            body: query
        });

        if (!response.ok) {
            throw new Error(`Overpass responded with ${response.status}`);
        }

        const data = await response.json();

        if (!data || !data.elements || data.elements.length === 0) {
            alert('ไม่พบสถานที่ในบริเวณใกล้เคียง');
        } else {
            data.elements.forEach(place => {
                const latP = place.lat || (place.center && place.center.lat);
                const lonP = place.lon || (place.center && place.center.lon);
                const name = place.tags && (place.tags.name || place.tags['name:th'] || place.tags['name:en']);
                if (latP && lonP && name) {
                    const icon = L.divIcon({
                        html: `<div style="background:${color}; width:24px; height:24px; border-radius:50%; display:flex; align-items:center; justify-content:center; color:white; font-size:12px; border:2px solid white; box-shadow:0 2px 4px rgba(0,0,0,0.2);"><i class="fas ${iconClass}"></i></div>`,
                        className: 'nearby-marker-icon',
                        iconSize: [24, 24]
                    });

                    const marker = L.marker([latP, lonP], { icon: icon })
                        .bindPopup(`<div class="text-sm font-bold p-1">${name}</div>`, { className: 'nearby-popup' })
                        .addTo(map);
                    nearbyMarkers.push(marker);
                }
            });
        }

    } catch (error) {
        console.error('Overpass API Error:', error);
        alert('เกิดข้อผิดพลาดในการโหลดข้อมูล');
    } finally {
        loadingToast.remove();
    }
}

function clearNearbyMarkers() {
    nearbyMarkers.forEach(m => map.removeLayer(m));
    nearbyMarkers = [];
}

// --- 6. AI Feature ---
async function triggerAskAI() {
    const btn = document.getElementById('ask-ai-btn');
    const loading = document.getElementById('ai-loading');
    const content = document.getElementById('ai-content');

    btn.classList.add('hidden');
    loading.classList.remove('hidden');

    try {
        const prompt = `แนะนำที่เที่ยวจังหวัด ${currentProvinceName} แบบสั้นๆ สนุกๆ: 
        1. ไฮไลท์ห้ามพลาด (2 ที่)
        2. ของกินเด็ด (1 อย่าง)
        3. คำคมประจำจังหวัด (ถ้ามี หรือแต่งให้หน่อย)`;

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        });

        const data = await response.json();
        const text = data.candidates[0].content.parts[0].text;

        content.innerHTML = marked.parse(text);
        content.classList.remove('hidden');
    } catch (error) {
        content.innerHTML = `<p class="text-red-500 text-sm">ขออภัย เกิดข้อผิดพลาดในการเรียก AI</p>`;
        content.classList.remove('hidden');
        btn.classList.remove('hidden');
    } finally {
        loading.classList.add('hidden');
    }
}

// Initialize List on Load
renderList(rawProvinces);

// --- 7. Geolocation Feature ---
const locateMeBtn = document.getElementById('locate-me-btn');

if (locateMeBtn) {
    locateMeBtn.addEventListener('click', toggleLocateUser);
}

function toggleLocateUser() {
    if (!isLocating) {
        startLocating();
    } else {
        stopLocating();
    }
}

function startLocating() {
    if (!navigator.geolocation) {
        alert('เบราว์เซอร์ของคุณไม่รองรับ Geolocation');
        return;
    }

    // Update button state
    isLocating = true;
    locateMeBtn.classList.add('text-blue-500');
    locateMeBtn.querySelector('i').classList.add('animate-pulse');

    locationWatcherId = navigator.geolocation.watchPosition(
        (position) => {
            const { latitude, longitude, accuracy } = position.coords;
            const latlng = [latitude, longitude];

            // Custom icon for user location (blue dot)
            const userIcon = L.divIcon({
                html: `<div class="user-location-marker"></div>`,
                className: '', // class is on the inner div
                iconSize: [16, 16],
            });

            if (!userLocationMarker) {
                // Create marker and circle for the first time
                userLocationMarker = L.marker(latlng, { icon: userIcon }).addTo(map);
                userLocationCircle = L.circle(latlng, {
                    radius: accuracy,
                    weight: 1,
                    color: '#1d4ed8',
                    fillColor: '#3b82f6',
                    fillOpacity: 0.15
                }).addTo(map);
                
                // Fly to user's location on first find
                map.flyTo(latlng, 16); // Zoom in a bit closer

            } else {
                // Update existing marker and circle position and radius
                userLocationMarker.setLatLng(latlng);
                userLocationCircle.setLatLng(latlng).setRadius(accuracy);
            }
        },
        (error) => {
            if (error.code === error.PERMISSION_DENIED) {
                stopLocating(); // Stop only on permission denied
                alert('คุณปฏิเสธการเข้าถึงตำแหน่ง โปรดเปิดการอนุญาตในตั้งค่าเบราว์เซอร์');
            } else if (error.code === error.TIMEOUT) {
                console.warn('Geolocation timeout, retrying...');
            } else {
                console.warn('Geolocation error: ' + error.message);
            }
        },
        {
            enableHighAccuracy: true, // Request high accuracy
            timeout: 20000,          // 20 seconds timeout
            maximumAge: 0            // Don't use a cached position
        }
    );
}

function stopLocating() {
    if (locationWatcherId) {
        navigator.geolocation.clearWatch(locationWatcherId);
    }
    
    // Clean up markers
    if (userLocationMarker) {
        map.removeLayer(userLocationMarker);
        userLocationMarker = null;
    }
    if (userLocationCircle) {
        map.removeLayer(userLocationCircle);
        userLocationCircle = null;
    }

    isLocating = false;
    locationWatcherId = null;
    
    // Reset button state
    locateMeBtn.classList.remove('text-blue-500');
    locateMeBtn.querySelector('i').classList.remove('animate-pulse');
}

// --- 8. Voice Search Feature ---
const voiceSearchBtn = document.getElementById('voice-search-btn');
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition;

if (SpeechRecognition && voiceSearchBtn) {
    recognition = new SpeechRecognition();
    recognition.continuous = false; // หยุดฟังเมื่อพูดจบ
    recognition.lang = 'th-TH';     // ตั้งค่าภาษาเป็นไทย
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    voiceSearchBtn.addEventListener('click', () => {
        recognition.start();
    });

    recognition.onstart = () => {
        voiceSearchBtn.classList.add('listening');
        searchInput.placeholder = 'กำลังฟัง...';
    };

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        searchInput.value = transcript;
        // สั่งให้ event 'input' ทำงานเพื่อกรองรายการ
        searchInput.dispatchEvent(new Event('input'));
    };

    recognition.onerror = (event) => {
        console.error('Voice recognition error:', event.error);
        if (event.error === 'not-allowed') {
            alert('โปรดอนุญาตให้เว็บไซต์ใช้ไมโครโฟนเพื่อค้นหาด้วยเสียง');
        }
    };

    recognition.onend = () => {
        voiceSearchBtn.classList.remove('listening');
        searchInput.placeholder = 'ค้นหาจังหวัด (เช่น ภูเก็ต, เชียงใหม่)...';
    };

} else {
    // ถ้าเบราว์เซอร์ไม่รองรับ ให้ซ่อนปุ่ม
    if (voiceSearchBtn) voiceSearchBtn.style.display = 'none';
}

// --- 9. Dark Mode Feature ---
const darkModeToggle = document.getElementById('dark-mode-toggle');
const body = document.body;

// Check Local Storage or System Preference
const savedTheme = localStorage.getItem('theme');
const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    enableDarkMode();
}

if (darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
        if (body.classList.contains('dark-mode')) {
            disableDarkMode();
        } else {
            enableDarkMode();
        }
    });
}

function enableDarkMode() {
    body.classList.add('dark-mode');
    if(darkModeToggle) darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    localStorage.setItem('theme', 'dark');
}

function disableDarkMode() {
    body.classList.remove('dark-mode');
    if(darkModeToggle) darkModeToggle.innerHTML = '<i class="fas fa-moon text-gray-600"></i>';
    localStorage.setItem('theme', 'light');
}

// --- 10. Share Location Feature ---
function openShareModal() {
    if (!userLocationMarker) {
        alert('กรุณากดปุ่ม "ค้นหาตำแหน่งของฉัน" (มุมขวาล่าง) ก่อนแชร์ตำแหน่ง');
        startLocating();
        return;
    }
    document.getElementById('share-modal').classList.remove('hidden');
}

function closeShareModal() {
    document.getElementById('share-modal').classList.add('hidden');
}

function shareTo(platform) {
    if (!userLocationMarker) return;
    
    const lat = userLocationMarker.getLatLng().lat.toFixed(6);
    const lng = userLocationMarker.getLatLng().lng.toFixed(6);
    // สร้างลิงก์ Google Maps
    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
    const text = mapUrl;
    
    let url = '';
    
    if (platform === 'line') {
        // Line Share URL
        url = `https://line.me/R/msg/text/?${encodeURIComponent(text)}`;
    } else if (platform === 'facebook') {
        // Facebook Share URL
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(mapUrl)}`;
    } else if (platform === 'copy') {
        navigator.clipboard.writeText(text).then(() => {
            showToast('คัดลอกลิงก์แล้ว');
            closeShareModal();
        });
        return;
    }
    
    if (url) {
        window.open(url, '_blank');
        closeShareModal();
    }
}

// --- 11. Mobile Sidebar Drag Logic ---
const dragHandle = document.getElementById('mobile-drag-handle');
const sidebar = document.getElementById('sidebar');

if (dragHandle && sidebar) {
    let startY = 0;
    let startHeight = 0;
    let isDragging = false;

    dragHandle.addEventListener('touchstart', (e) => {
        startY = e.touches[0].clientY;
        startHeight = sidebar.getBoundingClientRect().height;
        sidebar.style.transition = 'none'; // Disable transition while dragging
        isDragging = false;
    }, { passive: false });

    dragHandle.addEventListener('touchmove', (e) => {
        if (window.innerWidth > 768) return; // Disable on desktop
        e.preventDefault(); // Prevent scrolling
        
        const currentY = e.touches[0].clientY;
        
        // ตรวจสอบว่ามีการลากจริงหรือไม่ (ป้องกันการแตะแล้วขยับนิดเดียว)
        if (Math.abs(currentY - startY) > 5) {
            isDragging = true;
        }

        if (!isDragging) return;

        const deltaY = startY - currentY; // Drag up = positive
        let newHeight = startHeight + deltaY;
        
        // Constraints
        const maxHeight = window.innerHeight * 0.95;
        const minHeight = window.innerHeight * 0.15; // Minimized state (~15%)
        
        if (newHeight > maxHeight) newHeight = maxHeight;
        if (newHeight < minHeight) newHeight = minHeight;

        sidebar.style.height = `${newHeight}px`;
    }, { passive: false });

    dragHandle.addEventListener('touchend', (e) => {
        if (window.innerWidth > 768) return;
        
        const currentHeight = sidebar.getBoundingClientRect().height;
        const windowHeight = window.innerHeight;
        const hPercent = (currentHeight / windowHeight) * 100;
        
        if (!isDragging) {
            // เพิ่ม Transition เฉพาะตอน Tap เพื่อให้การเด้งนุ่มนวล
            sidebar.style.transition = 'height 0.3s cubic-bezier(0.25, 1, 0.5, 1)';
            
            // Logic สำหรับการแตะ (Tap) เพื่อสลับสถานะ (Toggle)
            if (hPercent < 25) {
                // ถ้าพับอยู่ -> เปิดมาตรงกลาง
                sidebar.style.height = '40vh';
                sidebar.classList.remove('expanded');
            } else if (hPercent < 60) {
                // ถ้าอยู่ตรงกลาง -> ขยายเต็มจอ
                sidebar.style.height = '90vh';
                sidebar.classList.add('expanded');
            } else {
                // ถ้าเต็มจอ -> พับเก็บ
                sidebar.style.height = '15vh';
                sidebar.classList.remove('expanded');
            }
        } else {
            // Free Dragging: ปล่อยอิสระ ไม่ Snap (เปลี่ยนเป็น vh เพื่อความยืดหยุ่น)
            sidebar.style.height = `${hPercent}vh`;
            
            // อัปเดต Class ตามความสูง (เผื่อใช้ Style อื่นๆ)
            if (hPercent > 60) sidebar.classList.add('expanded');
            else sidebar.classList.remove('expanded');
        }

        // ล้าง Transition เมื่อจบ Animation
        setTimeout(() => {
            sidebar.style.transition = '';
        }, 300);
    });
}