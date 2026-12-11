/* AI DESIGN STUDIO V1.4.1 — bilingual display engine
 * Dictionary: 312 entries, conditionally approved 2026-12-11.
 * Display only. Never use translated labels as command values or state keys.
 * Dynamic messages and accessibility require integration QC.
 */
(function(root){
'use strict';
const entries = {
  "TR001": {
    "en": "C4D Composite",
    "th": "ประกอบภาพเรนเดอร์",
    "label": "C4D Composite — ประกอบภาพเรนเดอร์",
    "protected": false
  },
  "TR002": {
    "en": "Background Only",
    "th": "สร้างเฉพาะฉากหลัง",
    "label": "Background Only — สร้างเฉพาะฉากหลัง",
    "protected": false
  },
  "TR003": {
    "en": "Analyze Render",
    "th": "วิเคราะห์ภาพเรนเดอร์",
    "label": "Analyze Render — วิเคราะห์ภาพเรนเดอร์",
    "protected": false
  },
  "TR004": {
    "en": "Client Presentation",
    "th": "นำเสนองานลูกค้า",
    "label": "Client Presentation — นำเสนองานลูกค้า",
    "protected": false
  },
  "TR005": {
    "en": "Key Visual",
    "th": "ภาพหลักโฆษณา",
    "label": "Key Visual — ภาพหลักโฆษณา",
    "protected": false
  },
  "TR006": {
    "en": "3D Render",
    "th": "เรนเดอร์ภาพสามมิติ",
    "label": "3D Render — เรนเดอร์ภาพสามมิติ",
    "protected": false
  },
  "TR007": {
    "en": "Retail Display",
    "th": "สแตนด์จัดแสดงสินค้า",
    "label": "Retail Display — สแตนด์จัดแสดงสินค้า",
    "protected": false
  },
  "TR008": {
    "en": "POSM",
    "th": "สื่อโฆษณา ณ จุดขาย",
    "label": "POSM — สื่อโฆษณา ณ จุดขาย",
    "protected": false
  },
  "TR009": {
    "en": "Exhibition Booth",
    "th": "บูธจัดแสดงสินค้า",
    "label": "Exhibition Booth — บูธจัดแสดงสินค้า",
    "protected": false
  },
  "TR010": {
    "en": "Packshot",
    "th": "ภาพถ่ายสินค้า",
    "label": "Packshot — ภาพถ่ายสินค้า",
    "protected": false
  },
  "TR011": {
    "en": "Mockup",
    "th": "ภาพจำลองผลิตภัณฑ์",
    "label": "Mockup — ภาพจำลองผลิตภัณฑ์",
    "protected": false
  },
  "TR012": {
    "en": "Poster",
    "th": "ออกแบบโปสเตอร์",
    "label": "Poster — ออกแบบโปสเตอร์",
    "protected": false
  },
  "TR013": {
    "en": "Banner",
    "th": "ออกแบบป้ายแบนเนอร์",
    "label": "Banner — ออกแบบป้ายแบนเนอร์",
    "protected": false
  },
  "TR014": {
    "en": "Backdrop",
    "th": "ฉากหลังเวที",
    "label": "Backdrop — ฉากหลังเวที",
    "protected": false
  },
  "TR015": {
    "en": "Billboard",
    "th": "ป้ายโฆษณากลางแจ้ง",
    "label": "Billboard — ป้ายโฆษณากลางแจ้ง",
    "protected": false
  },
  "TR016": {
    "en": "Layout",
    "th": "จัดวางองค์ประกอบ",
    "label": "Layout — จัดวางองค์ประกอบ",
    "protected": false
  },
  "TR017": {
    "en": "Infographic",
    "th": "ภาพสื่อสารข้อมูล",
    "label": "Infographic — ภาพสื่อสารข้อมูล",
    "protected": false
  },
  "TR018": {
    "en": "Magazine",
    "th": "ปกนิตยสาร",
    "label": "Magazine — ปกนิตยสาร",
    "protected": false
  },
  "TR019": {
    "en": "Logo",
    "th": "ออกแบบโลโก้",
    "label": "Logo — ออกแบบโลโก้",
    "protected": false
  },
  "TR020": {
    "en": "Packaging",
    "th": "ออกแบบบรรจุภัณฑ์",
    "label": "Packaging — ออกแบบบรรจุภัณฑ์",
    "protected": false
  },
  "TR021": {
    "en": "Portrait",
    "th": "ภาพถ่ายบุคคล",
    "label": "Portrait — ภาพถ่ายบุคคล",
    "protected": false
  },
  "TR022": {
    "en": "Fashion",
    "th": "ภาพถ่ายแฟชั่น",
    "label": "Fashion — ภาพถ่ายแฟชั่น",
    "protected": false
  },
  "TR023": {
    "en": "Food",
    "th": "ภาพถ่ายอาหาร",
    "label": "Food — ภาพถ่ายอาหาร",
    "protected": false
  },
  "TR024": {
    "en": "Studio",
    "th": "ภาพถ่ายสตูดิโอ",
    "label": "Studio — ภาพถ่ายสตูดิโอ",
    "protected": false
  },
  "TR025": {
    "en": "Lifestyle",
    "th": "ภาพถ่ายไลฟ์สไตล์",
    "label": "Lifestyle — ภาพถ่ายไลฟ์สไตล์",
    "protected": false
  },
  "TR026": {
    "en": "Macro",
    "th": "ภาพถ่ายระยะใกล้",
    "label": "Macro — ภาพถ่ายระยะใกล้",
    "protected": false
  },
  "TR027": {
    "en": "Interior",
    "th": "ภาพจำลองงานตกแต่งภายใน",
    "label": "Interior — ภาพจำลองงานตกแต่งภายใน",
    "protected": false
  },
  "TR028": {
    "en": "Isometric",
    "th": "ภาพสามมิติไอโซเมตริก",
    "label": "Isometric — ภาพสามมิติไอโซเมตริก",
    "protected": false
  },
  "TR029": {
    "en": "Material",
    "th": "ภาพจำลองวัสดุ",
    "label": "Material — ภาพจำลองวัสดุ",
    "protected": false
  },
  "TR030": {
    "en": "Imagine",
    "th": "สร้างภาพเชิงสร้างสรรค์",
    "label": "Imagine — สร้างภาพเชิงสร้างสรรค์",
    "protected": false
  },
  "TR031": {
    "en": "Generate",
    "th": "สร้างภาพใหม่",
    "label": "Generate — สร้างภาพใหม่",
    "protected": false
  },
  "TR032": {
    "en": "Concept",
    "th": "สร้างแนวคิดภาพ",
    "label": "Concept — สร้างแนวคิดภาพ",
    "protected": false
  },
  "TR033": {
    "en": "Variation",
    "th": "สร้างทางเลือกการออกแบบ",
    "label": "Variation — สร้างทางเลือกการออกแบบ",
    "protected": false
  },
  "TR034": {
    "en": "Edit",
    "th": "แก้ไขภาพ",
    "label": "Edit — แก้ไขภาพ",
    "protected": false
  },
  "TR035": {
    "en": "Remove",
    "th": "ลบวัตถุ",
    "label": "Remove — ลบวัตถุ",
    "protected": false
  },
  "TR036": {
    "en": "Replace",
    "th": "แทนที่วัตถุ",
    "label": "Replace — แทนที่วัตถุ",
    "protected": false
  },
  "TR037": {
    "en": "Change Background",
    "th": "เปลี่ยนฉากหลัง",
    "label": "Change Background — เปลี่ยนฉากหลัง",
    "protected": false
  },
  "TR038": {
    "en": "Cutout",
    "th": "ตัดพื้นหลังโปร่งใส",
    "label": "Cutout — ตัดพื้นหลังโปร่งใส",
    "protected": false
  },
  "TR039": {
    "en": "Relight",
    "th": "ปรับแสง",
    "label": "Relight — ปรับแสง",
    "protected": false
  },
  "TR040": {
    "en": "Recolor",
    "th": "เปลี่ยนสี",
    "label": "Recolor — เปลี่ยนสี",
    "protected": false
  },
  "TR041": {
    "en": "Restore",
    "th": "ฟื้นฟูภาพ",
    "label": "Restore — ฟื้นฟูภาพ",
    "protected": false
  },
  "TR042": {
    "en": "Enhance",
    "th": "เพิ่มรายละเอียดภาพ",
    "label": "Enhance — เพิ่มรายละเอียดภาพ",
    "protected": false
  },
  "TR043": {
    "en": "Outpaint",
    "th": "ขยายพื้นที่ภาพ",
    "label": "Outpaint — ขยายพื้นที่ภาพ",
    "protected": false
  },
  "TR044": {
    "en": "Inpaint",
    "th": "แก้ไขเฉพาะพื้นที่",
    "label": "Inpaint — แก้ไขเฉพาะพื้นที่",
    "protected": false
  },
  "TR045": {
    "en": "Auto Background",
    "th": "เลือกฉากหลังอัตโนมัติ",
    "label": "Auto Background — เลือกฉากหลังอัตโนมัติ",
    "protected": false
  },
  "TR046": {
    "en": "Premium Retail",
    "th": "ร้านค้าพรีเมียม",
    "label": "Premium Retail — ร้านค้าพรีเมียม",
    "protected": false
  },
  "TR047": {
    "en": "Supermarket",
    "th": "ซูเปอร์มาร์เก็ต",
    "label": "Supermarket — ซูเปอร์มาร์เก็ต",
    "protected": false
  },
  "TR048": {
    "en": "Convenience Store",
    "th": "ร้านสะดวกซื้อ",
    "label": "Convenience Store — ร้านสะดวกซื้อ",
    "protected": false
  },
  "TR049": {
    "en": "Shopping Mall",
    "th": "ศูนย์การค้า",
    "label": "Shopping Mall — ศูนย์การค้า",
    "protected": false
  },
  "TR050": {
    "en": "White Studio",
    "th": "สตูดิโอสีขาว",
    "label": "White Studio — สตูดิโอสีขาว",
    "protected": false
  },
  "TR051": {
    "en": "Grey Studio",
    "th": "สตูดิโอสีเทา",
    "label": "Grey Studio — สตูดิโอสีเทา",
    "protected": false
  },
  "TR052": {
    "en": "Dark Luxury",
    "th": "ฉากมืดหรูหรา",
    "label": "Dark Luxury — ฉากมืดหรูหรา",
    "protected": false
  },
  "TR053": {
    "en": "Minimal Luxury",
    "th": "เรียบหรูมินิมอล",
    "label": "Minimal Luxury — เรียบหรูมินิมอล",
    "protected": false
  },
  "TR054": {
    "en": "Exhibition Hall",
    "th": "ฮอลล์จัดแสดงสินค้า",
    "label": "Exhibition Hall — ฮอลล์จัดแสดงสินค้า",
    "protected": false
  },
  "TR055": {
    "en": "Corporate Event",
    "th": "พื้นที่จัดงานองค์กร",
    "label": "Corporate Event — พื้นที่จัดงานองค์กร",
    "protected": false
  },
  "TR056": {
    "en": "Product Launch",
    "th": "งานเปิดตัวสินค้า",
    "label": "Product Launch — งานเปิดตัวสินค้า",
    "protected": false
  },
  "TR057": {
    "en": "Luxury Interior",
    "th": "ภายในระดับพรีเมียม",
    "label": "Luxury Interior — ภายในระดับพรีเมียม",
    "protected": false
  },
  "TR058": {
    "en": "Industrial Loft",
    "th": "อินดัสเทรียลลอฟต์",
    "label": "Industrial Loft — อินดัสเทรียลลอฟต์",
    "protected": false
  },
  "TR059": {
    "en": "Corporate Lobby",
    "th": "โถงสำนักงาน",
    "label": "Corporate Lobby — โถงสำนักงาน",
    "protected": false
  },
  "TR060": {
    "en": "Outdoor Plaza",
    "th": "ลานกิจกรรมกลางแจ้ง",
    "label": "Outdoor Plaza — ลานกิจกรรมกลางแจ้ง",
    "protected": false
  },
  "TR061": {
    "en": "Tropical Beach",
    "th": "ชายหาดเขตร้อน",
    "label": "Tropical Beach — ชายหาดเขตร้อน",
    "protected": false
  },
  "TR062": {
    "en": "Creative Campaign",
    "th": "ฉากแคมเปญสร้างสรรค์",
    "label": "Creative Campaign — ฉากแคมเปญสร้างสรรค์",
    "protected": false
  },
  "TR063": {
    "en": "Futuristic",
    "th": "ฉากล้ำอนาคต",
    "label": "Futuristic — ฉากล้ำอนาคต",
    "protected": false
  },
  "TR064": {
    "en": "Smart Reference Library",
    "th": "คลังภาพอ้างอิงอัจฉริยะ",
    "label": "Smart Reference Library — คลังภาพอ้างอิงอัจฉริยะ",
    "protected": false
  },
  "TR065": {
    "en": "Command Builder",
    "th": "สร้างคำสั่ง",
    "label": "Command Builder — สร้างคำสั่ง",
    "protected": false
  },
  "TR066": {
    "en": "Background Library",
    "th": "คลังฉากหลัง",
    "label": "Background Library — คลังฉากหลัง",
    "protected": false
  },
  "TR067": {
    "en": "Quality Control",
    "th": "ตรวจสอบคุณภาพ",
    "label": "Quality Control — ตรวจสอบคุณภาพ",
    "protected": false
  },
  "TR068": {
    "en": "Saved / Prompt Library",
    "th": "คลังพรีเซ็ตและพรอมต์",
    "label": "Saved / Prompt Library — คลังพรีเซ็ตและพรอมต์",
    "protected": false
  },
  "TR069": {
    "en": "Geometry Protection",
    "th": "การรักษารูปทรง",
    "label": "Geometry Protection — การรักษารูปทรง",
    "protected": false
  },
  "TR070": {
    "en": "Artwork & Branding",
    "th": "อาร์ตเวิร์กและแบรนด์",
    "label": "Artwork & Branding — อาร์ตเวิร์กและแบรนด์",
    "protected": false
  },
  "TR071": {
    "en": "Material & Color",
    "th": "วัสดุและสี",
    "label": "Material & Color — วัสดุและสี",
    "protected": false
  },
  "TR072": {
    "en": "Camera & Perspective",
    "th": "มุมกล้องและทัศนมิติ",
    "label": "Camera & Perspective — มุมกล้องและทัศนมิติ",
    "protected": false
  },
  "TR073": {
    "en": "Scale & Proportion",
    "th": "ขนาดและสัดส่วน",
    "label": "Scale & Proportion — ขนาดและสัดส่วน",
    "protected": false
  },
  "TR074": {
    "en": "Lighting Match",
    "th": "ความสอดคล้องของแสง",
    "label": "Lighting Match — ความสอดคล้องของแสง",
    "protected": false
  },
  "TR075": {
    "en": "Contact Shadow",
    "th": "เงาสัมผัสพื้น",
    "label": "Contact Shadow — เงาสัมผัสพื้น",
    "protected": false
  },
  "TR076": {
    "en": "Reflection",
    "th": "เงาสะท้อน",
    "label": "Reflection — เงาสะท้อน",
    "protected": false
  },
  "TR077": {
    "en": "Background Relevance",
    "th": "ความเหมาะสมของฉากหลัง",
    "label": "Background Relevance — ความเหมาะสมของฉากหลัง",
    "protected": false
  },
  "TR078": {
    "en": "Visual Quality",
    "th": "คุณภาพโดยรวมของภาพ",
    "label": "Visual Quality — คุณภาพโดยรวมของภาพ",
    "protected": false
  },
  "TR079": {
    "en": "Auto / Original",
    "th": "อัตโนมัติ / ตามต้นฉบับ",
    "label": "Auto / Original — อัตโนมัติ / ตามต้นฉบับ",
    "protected": false
  },
  "TR080": {
    "en": "Realistic",
    "th": "สมจริง",
    "label": "Realistic — สมจริง",
    "protected": false
  },
  "TR081": {
    "en": "Luxury",
    "th": "หรูหรา",
    "label": "Luxury — หรูหรา",
    "protected": false
  },
  "TR082": {
    "en": "Minimal",
    "th": "เรียบง่าย",
    "label": "Minimal — เรียบง่าย",
    "protected": false
  },
  "TR083": {
    "en": "Cinematic",
    "th": "สไตล์ภาพยนตร์",
    "label": "Cinematic — สไตล์ภาพยนตร์",
    "protected": false
  },
  "TR084": {
    "en": "Arabic",
    "th": "สไตล์อาหรับ",
    "label": "Arabic — สไตล์อาหรับ",
    "protected": false
  },
  "TR085": {
    "en": "Illustration",
    "th": "ภาพประกอบ",
    "label": "Illustration — ภาพประกอบ",
    "protected": false
  },
  "TR086": {
    "en": "3D",
    "th": "ภาพสามมิติ",
    "label": "3D — ภาพสามมิติ",
    "protected": false
  },
  "TR087": {
    "en": "Original",
    "th": "ตามต้นฉบับ",
    "label": "Original — ตามต้นฉบับ",
    "protected": false
  },
  "TR088": {
    "en": "16:9",
    "th": "16:9",
    "label": "16:9",
    "protected": false
  },
  "TR089": {
    "en": "9:16",
    "th": "9:16",
    "label": "9:16",
    "protected": false
  },
  "TR090": {
    "en": "1:1",
    "th": "1:1",
    "label": "1:1",
    "protected": false
  },
  "TR091": {
    "en": "4:3",
    "th": "4:3",
    "label": "4:3",
    "protected": false
  },
  "TR092": {
    "en": "3:4",
    "th": "3:4",
    "label": "3:4",
    "protected": false
  },
  "TR093": {
    "en": "3:2",
    "th": "3:2",
    "label": "3:2",
    "protected": false
  },
  "TR094": {
    "en": "2:3",
    "th": "2:3",
    "label": "2:3",
    "protected": false
  },
  "TR095": {
    "en": "20:7",
    "th": "20:7",
    "label": "20:7",
    "protected": false
  },
  "TR096": {
    "en": "Original",
    "th": "ตามต้นฉบับ",
    "label": "Original — ตามต้นฉบับ",
    "protected": false
  },
  "TR097": {
    "en": "24mm",
    "th": "24mm",
    "label": "24mm",
    "protected": false
  },
  "TR098": {
    "en": "28mm",
    "th": "28mm",
    "label": "28mm",
    "protected": false
  },
  "TR099": {
    "en": "35mm",
    "th": "35mm",
    "label": "35mm",
    "protected": false
  },
  "TR100": {
    "en": "50mm",
    "th": "50mm",
    "label": "50mm",
    "protected": false
  },
  "TR101": {
    "en": "65mm",
    "th": "65mm",
    "label": "65mm",
    "protected": false
  },
  "TR102": {
    "en": "85mm",
    "th": "85mm",
    "label": "85mm",
    "protected": false
  },
  "TR103": {
    "en": "100mm",
    "th": "100mm",
    "label": "100mm",
    "protected": false
  },
  "TR104": {
    "en": "120mm",
    "th": "120mm",
    "label": "120mm",
    "protected": false
  },
  "TR105": {
    "en": "1",
    "th": "1",
    "label": "1",
    "protected": false
  },
  "TR106": {
    "en": "2",
    "th": "2",
    "label": "2",
    "protected": false
  },
  "TR107": {
    "en": "3",
    "th": "3",
    "label": "3",
    "protected": false
  },
  "TR108": {
    "en": "4",
    "th": "4",
    "label": "4",
    "protected": false
  },
  "TR109": {
    "en": "Match Original / Auto",
    "th": "ตามแสงต้นฉบับ / อัตโนมัติ",
    "label": "Match Original / Auto — ตามแสงต้นฉบับ / อัตโนมัติ",
    "protected": false
  },
  "TR110": {
    "en": "Soft Studio",
    "th": "แสงสตูดิโอนุ่ม",
    "label": "Soft Studio — แสงสตูดิโอนุ่ม",
    "protected": false
  },
  "TR111": {
    "en": "Natural Daylight",
    "th": "แสงธรรมชาติ",
    "label": "Natural Daylight — แสงธรรมชาติ",
    "protected": false
  },
  "TR112": {
    "en": "Retail Ambient",
    "th": "แสงบรรยากาศร้านค้า",
    "label": "Retail Ambient — แสงบรรยากาศร้านค้า",
    "protected": false
  },
  "TR113": {
    "en": "Warm Luxury",
    "th": "แสงโทนอุ่นหรูหรา",
    "label": "Warm Luxury — แสงโทนอุ่นหรูหรา",
    "protected": false
  },
  "TR114": {
    "en": "Golden Hour",
    "th": "แสงช่วงเวลาทอง",
    "label": "Golden Hour — แสงช่วงเวลาทอง",
    "protected": false
  },
  "TR115": {
    "en": "Cinematic",
    "th": "แสงสไตล์ภาพยนตร์",
    "label": "Cinematic — แสงสไตล์ภาพยนตร์",
    "protected": false
  },
  "TR116": {
    "en": "Dramatic",
    "th": "แสงเน้นอารมณ์",
    "label": "Dramatic — แสงเน้นอารมณ์",
    "protected": false
  },
  "TR117": {
    "en": "Night Lighting",
    "th": "แสงกลางคืน",
    "label": "Night Lighting — แสงกลางคืน",
    "protected": false
  },
  "TR118": {
    "en": "Subtle",
    "th": "เบลอเล็กน้อย",
    "label": "Subtle — เบลอเล็กน้อย",
    "protected": false
  },
  "TR119": {
    "en": "None",
    "th": "ไม่เพิ่มความเบลอ",
    "label": "None — ไม่เพิ่มความเบลอ",
    "protected": false
  },
  "TR120": {
    "en": "Medium",
    "th": "เบลอปานกลาง",
    "label": "Medium — เบลอปานกลาง",
    "protected": false
  },
  "TR121": {
    "en": "Strong",
    "th": "เบลอมาก",
    "label": "Strong — เบลอมาก",
    "protected": false
  },
  "TR122": {
    "en": "Lock original render",
    "th": "รักษาภาพเรนเดอร์ต้นฉบับ",
    "label": "Lock original render — รักษาภาพเรนเดอร์ต้นฉบับ",
    "protected": false
  },
  "TR123": {
    "en": "Contact & cast shadow",
    "th": "เงาสัมผัสและเงาทอด",
    "label": "Contact & cast shadow — เงาสัมผัสและเงาทอด",
    "protected": false
  },
  "TR124": {
    "en": "Environmental reflection",
    "th": "เงาสะท้อนสภาพแวดล้อม",
    "label": "Environmental reflection — เงาสะท้อนสภาพแวดล้อม",
    "protected": false
  },
  "TR125": {
    "en": "No additional text",
    "th": "ไม่เพิ่มข้อความใหม่",
    "label": "No additional text — ไม่เพิ่มข้อความใหม่",
    "protected": false
  },
  "TR126": {
    "en": "No people",
    "th": "ไม่เพิ่มคนในฉาก",
    "label": "No people — ไม่เพิ่มคนในฉาก",
    "protected": false
  },
  "TR127": {
    "en": "Prompt only (English)",
    "th": "เฉพาะพรอมต์ภาษาอังกฤษ",
    "label": "Prompt only (English) — เฉพาะพรอมต์ภาษาอังกฤษ",
    "protected": false
  },
  "TR128": {
    "en": "All Categories",
    "th": "ทุกหมวดหมู่",
    "label": "All Categories — ทุกหมวดหมู่",
    "protected": false
  },
  "TR129": {
    "en": "Interior",
    "th": "งานตกแต่งภายใน",
    "label": "Interior — งานตกแต่งภายใน",
    "protected": false
  },
  "TR130": {
    "en": "Background",
    "th": "ฉากหลัง",
    "label": "Background — ฉากหลัง",
    "protected": false
  },
  "TR131": {
    "en": "Lighting & Color",
    "th": "แสงและสี",
    "label": "Lighting & Color — แสงและสี",
    "protected": false
  },
  "TR132": {
    "en": "POSM & Display",
    "th": "สื่อและสแตนด์จัดแสดงสินค้า",
    "label": "POSM & Display — สื่อและสแตนด์จัดแสดงสินค้า",
    "protected": false
  },
  "TR133": {
    "en": "Key Visual",
    "th": "ภาพหลักโฆษณา",
    "label": "Key Visual — ภาพหลักโฆษณา",
    "protected": false
  },
  "TR134": {
    "en": "Graphic Design",
    "th": "งานออกแบบกราฟิก",
    "label": "Graphic Design — งานออกแบบกราฟิก",
    "protected": false
  },
  "TR135": {
    "en": "Materials",
    "th": "วัสดุ",
    "label": "Materials — วัสดุ",
    "protected": false
  },
  "TR136": {
    "en": "Photography",
    "th": "งานถ่ายภาพ",
    "label": "Photography — งานถ่ายภาพ",
    "protected": false
  },
  "TR137": {
    "en": "Connection",
    "th": "สถานะการเชื่อมต่อ",
    "label": "Connection — สถานะการเชื่อมต่อ",
    "protected": false
  },
  "TR138": {
    "en": "Google Sheets",
    "th": "ฐานข้อมูล Google Sheets",
    "label": "Google Sheets — ฐานข้อมูล Google Sheets",
    "protected": false
  },
  "TR139": {
    "en": "Google Drive (visible images)",
    "th": "Google Drive (ภาพที่แสดง)",
    "label": "Google Drive (visible images) — Google Drive (ภาพที่แสดง)",
    "protected": false
  },
  "TR140": {
    "en": "Total References",
    "th": "จำนวนภาพอ้างอิงทั้งหมด",
    "label": "Total References — จำนวนภาพอ้างอิงทั้งหมด",
    "protected": false
  },
  "TR141": {
    "en": "Images Loaded (visible)",
    "th": "จำนวนภาพที่โหลดแล้ว (ที่แสดง)",
    "label": "Images Loaded (visible) — จำนวนภาพที่โหลดแล้ว (ที่แสดง)",
    "protected": false
  },
  "TR142": {
    "en": "Last Synced",
    "th": "ซิงก์ล่าสุด",
    "label": "Last Synced — ซิงก์ล่าสุด",
    "protected": false
  },
  "TR143": {
    "en": "Next Auto Sync",
    "th": "ซิงก์อัตโนมัติครั้งถัดไป",
    "label": "Next Auto Sync — ซิงก์อัตโนมัติครั้งถัดไป",
    "protected": false
  },
  "TR144": {
    "en": "Session Remaining",
    "th": "เวลาเชื่อมต่อคงเหลือ",
    "label": "Session Remaining — เวลาเชื่อมต่อคงเหลือ",
    "protected": false
  },
  "TR145": {
    "en": "Lighting",
    "th": "รูปแบบแสง",
    "label": "Lighting — รูปแบบแสง",
    "protected": false
  },
  "TR146": {
    "en": "Color / Mood",
    "th": "โทนสีและบรรยากาศ",
    "label": "Color / Mood — โทนสีและบรรยากาศ",
    "protected": false
  },
  "TR147": {
    "en": "Materials",
    "th": "วัสดุ",
    "label": "Materials — วัสดุ",
    "protected": false
  },
  "TR148": {
    "en": "Depth of Field",
    "th": "ระยะชัดลึก",
    "label": "Depth of Field — ระยะชัดลึก",
    "protected": false
  },
  "TR149": {
    "en": "Reference Protection",
    "th": "ข้อกำหนดการใช้ภาพอ้างอิง",
    "label": "Reference Protection — ข้อกำหนดการใช้ภาพอ้างอิง",
    "protected": false
  },
  "TR150": {
    "en": "Copy Command",
    "th": "คัดลอกคำสั่ง",
    "label": "Copy Command — คัดลอกคำสั่ง",
    "protected": false
  },
  "TR151": {
    "en": "Open ChatGPT Project",
    "th": "เปิดโปรเจกต์ ChatGPT",
    "label": "Open ChatGPT Project — เปิดโปรเจกต์ ChatGPT",
    "protected": false
  },
  "TR152": {
    "en": "View Original Image",
    "th": "ดูภาพต้นฉบับ",
    "label": "View Original Image — ดูภาพต้นฉบับ",
    "protected": false
  },
  "TR153": {
    "en": "Private Google Sheets Sync",
    "th": "ซิงก์ Google Sheets ส่วนตัว",
    "label": "Private Google Sheets Sync — ซิงก์ Google Sheets ส่วนตัว",
    "protected": false
  },
  "TR154": {
    "en": "Remember database URL on this device",
    "th": "จดจำ URL ฐานข้อมูลบนอุปกรณ์นี้",
    "label": "Remember database URL on this device — จดจำ URL ฐานข้อมูลบนอุปกรณ์นี้",
    "protected": false
  },
  "TR155": {
    "en": "Connect Google",
    "th": "เชื่อมต่อ Google",
    "label": "Connect Google — เชื่อมต่อ Google",
    "protected": false
  },
  "TR156": {
    "en": "Sync Now",
    "th": "ซิงก์ทันที",
    "label": "Sync Now — ซิงก์ทันที",
    "protected": false
  },
  "TR157": {
    "en": "Disconnect",
    "th": "ยกเลิกการเชื่อมต่อ",
    "label": "Disconnect — ยกเลิกการเชื่อมต่อ",
    "protected": false
  },
  "TR158": {
    "en": "Connected",
    "th": "เชื่อมต่อแล้ว",
    "label": "Connected — เชื่อมต่อแล้ว",
    "protected": false
  },
  "TR159": {
    "en": "Disconnected",
    "th": "ไม่ได้เชื่อมต่อ",
    "label": "Disconnected — ไม่ได้เชื่อมต่อ",
    "protected": false
  },
  "TR160": {
    "en": "Connecting",
    "th": "กำลังเชื่อมต่อ",
    "label": "Connecting — กำลังเชื่อมต่อ",
    "protected": false
  },
  "TR161": {
    "en": "Syncing",
    "th": "กำลังซิงก์",
    "label": "Syncing — กำลังซิงก์",
    "protected": false
  },
  "TR162": {
    "en": "Loading",
    "th": "กำลังโหลด",
    "label": "Loading — กำลังโหลด",
    "protected": false
  },
  "TR163": {
    "en": "Offline",
    "th": "ออฟไลน์",
    "label": "Offline — ออฟไลน์",
    "protected": false
  },
  "TR164": {
    "en": "Error",
    "th": "เกิดข้อผิดพลาด",
    "label": "Error — เกิดข้อผิดพลาด",
    "protected": false
  },
  "TR165": {
    "en": "Not tested",
    "th": "ยังไม่ได้ทดสอบ",
    "label": "Not tested — ยังไม่ได้ทดสอบ",
    "protected": false
  },
  "TR166": {
    "en": "Pending",
    "th": "รอตรวจ",
    "label": "Pending — รอตรวจ",
    "protected": false
  },
  "TR167": {
    "en": "Assessed",
    "th": "ตรวจแล้ว",
    "label": "Assessed — ตรวจแล้ว",
    "protected": false
  },
  "TR168": {
    "en": "N/A",
    "th": "ไม่เกี่ยวข้อง",
    "label": "N/A — ไม่เกี่ยวข้อง",
    "protected": false
  },
  "TR169": {
    "en": "FAIL",
    "th": "ไม่ผ่าน",
    "label": "FAIL — ไม่ผ่าน",
    "protected": false
  },
  "TR170": {
    "en": "UNVERIFIED",
    "th": "ยังไม่ยืนยัน",
    "label": "UNVERIFIED — ยังไม่ยืนยัน",
    "protected": false
  },
  "TR171": {
    "en": "PASS",
    "th": "ผ่าน",
    "label": "PASS — ผ่าน",
    "protected": false
  },
  "TR172": {
    "en": "REVISE",
    "th": "ต้องแก้ไข",
    "label": "REVISE — ต้องแก้ไข",
    "protected": false
  },
  "TR173": {
    "en": "Load",
    "th": "โหลด",
    "label": "Load — โหลด",
    "protected": false
  },
  "TR174": {
    "en": "Copy",
    "th": "คัดลอก",
    "label": "Copy — คัดลอก",
    "protected": false
  },
  "TR175": {
    "en": "Delete",
    "th": "ลบ",
    "label": "Delete — ลบ",
    "protected": false
  },
  "TR176": {
    "en": "Copied",
    "th": "คัดลอกแล้ว",
    "label": "Copied — คัดลอกแล้ว",
    "protected": false
  },
  "TR177": {
    "en": "Automatic copy failed; copy manually",
    "th": "คัดลอกอัตโนมัติไม่ได้ กรุณาคัดลอกข้อความเอง",
    "label": "Automatic copy failed; copy manually — คัดลอกอัตโนมัติไม่ได้ กรุณาคัดลอกข้อความเอง",
    "protected": false
  },
  "TR178": {
    "en": "Copy this text",
    "th": "คัดลอกข้อความนี้",
    "label": "Copy this text — คัดลอกข้อความนี้",
    "protected": false
  },
  "TR179": {
    "en": "Defaults restored",
    "th": "คืนค่าเริ่มต้นแล้ว",
    "label": "Defaults restored — คืนค่าเริ่มต้นแล้ว",
    "protected": false
  },
  "TR180": {
    "en": "Saved in browser",
    "th": "บันทึกแล้วในเบราว์เซอร์",
    "label": "Saved in browser — บันทึกแล้วในเบราว์เซอร์",
    "protected": false
  },
  "TR181": {
    "en": "Persistent storage unavailable; export JSON",
    "th": "เบราว์เซอร์ไม่อนุญาตให้บันทึกถาวร กรุณา Export JSON",
    "label": "Persistent storage unavailable; export JSON — เบราว์เซอร์ไม่อนุญาตให้บันทึกถาวร กรุณา Export JSON",
    "protected": false
  },
  "TR182": {
    "en": "No saved presets",
    "th": "ยังไม่มี Preset ส่วนตัว",
    "label": "No saved presets — ยังไม่มี Preset ส่วนตัว",
    "protected": false
  },
  "TR183": {
    "en": "No prompts",
    "th": "ยังไม่มี Prompt",
    "label": "No prompts — ยังไม่มี Prompt",
    "protected": false
  },
  "TR184": {
    "en": "Delete this preset?",
    "th": "ลบ Preset นี้?",
    "label": "Delete this preset? — ลบ Preset นี้?",
    "protected": false
  },
  "TR185": {
    "en": "Delete this prompt?",
    "th": "ลบ Prompt นี้?",
    "label": "Delete this prompt? — ลบ Prompt นี้?",
    "protected": false
  },
  "TR186": {
    "en": "Enter a preset name",
    "th": "กรุณาตั้งชื่อ Preset",
    "label": "Enter a preset name — กรุณาตั้งชื่อ Preset",
    "protected": false
  },
  "TR187": {
    "en": "Enter a prompt",
    "th": "กรุณาใส่ Prompt",
    "label": "Enter a prompt — กรุณาใส่ Prompt",
    "protected": false
  },
  "TR188": {
    "en": "Invalid JSON; no data added",
    "th": "ไฟล์ JSON ไม่ถูกต้อง ไม่ได้เพิ่มข้อมูล",
    "label": "Invalid JSON; no data added — ไฟล์ JSON ไม่ถูกต้อง ไม่ได้เพิ่มข้อมูล",
    "protected": false
  },
  "TR189": {
    "en": "Use an HTTPS link from chatgpt.com only",
    "th": "ใช้ลิงก์ HTTPS จาก chatgpt.com เท่านั้น",
    "label": "Use an HTTPS link from chatgpt.com only — ใช้ลิงก์ HTTPS จาก chatgpt.com เท่านั้น",
    "protected": false
  },
  "TR190": {
    "en": "Link saved on this device",
    "th": "บันทึกลิงก์แล้วในเครื่องนี้",
    "label": "Link saved on this device — บันทึกลิงก์แล้วในเครื่องนี้",
    "protected": false
  },
  "TR191": {
    "en": "Unable to save link permanently",
    "th": "บันทึกลิงก์ถาวรไม่ได้",
    "label": "Unable to save link permanently — บันทึกลิงก์ถาวรไม่ได้",
    "protected": false
  },
  "TR192": {
    "en": "Job Type",
    "th": "ประเภทงาน",
    "label": "Job Type — ประเภทงาน",
    "protected": false
  },
  "TR193": {
    "en": "Subject Details",
    "th": "รายละเอียดชิ้นงาน",
    "label": "Subject Details — รายละเอียดชิ้นงาน",
    "protected": false
  },
  "TR194": {
    "en": "Background Preset",
    "th": "พรีเซ็ตฉากหลัง",
    "label": "Background Preset — พรีเซ็ตฉากหลัง",
    "protected": false
  },
  "TR195": {
    "en": "Style",
    "th": "สไตล์",
    "label": "Style — สไตล์",
    "protected": false
  },
  "TR196": {
    "en": "Aspect Ratio",
    "th": "อัตราส่วนภาพ",
    "label": "Aspect Ratio — อัตราส่วนภาพ",
    "protected": false
  },
  "TR197": {
    "en": "Lens (Simulated)",
    "th": "เลนส์จำลอง",
    "label": "Lens (Simulated) — เลนส์จำลอง",
    "protected": false
  },
  "TR198": {
    "en": "Lighting",
    "th": "แสง",
    "label": "Lighting — แสง",
    "protected": false
  },
  "TR199": {
    "en": "Depth of Field",
    "th": "ระยะชัดลึก",
    "label": "Depth of Field — ระยะชัดลึก",
    "protected": false
  },
  "TR200": {
    "en": "Versions",
    "th": "จำนวนเวอร์ชัน",
    "label": "Versions — จำนวนเวอร์ชัน",
    "protected": false
  },
  "TR201": {
    "en": "Additional Requirements",
    "th": "ข้อกำหนดเพิ่มเติม",
    "label": "Additional Requirements — ข้อกำหนดเพิ่มเติม",
    "protected": false
  },
  "TR202": {
    "en": "03 / Generated Command",
    "th": "คำสั่งที่สร้าง",
    "label": "03 / Generated Command — คำสั่งที่สร้าง",
    "protected": false
  },
  "TR203": {
    "en": "Copy Command",
    "th": "คัดลอกคำสั่ง",
    "label": "Copy Command — คัดลอกคำสั่ง",
    "protected": false
  },
  "TR204": {
    "en": "Open ChatGPT",
    "th": "เปิด ChatGPT",
    "label": "Open ChatGPT — เปิด ChatGPT",
    "protected": false
  },
  "TR205": {
    "en": "Share Command",
    "th": "แชร์คำสั่ง",
    "label": "Share Command — แชร์คำสั่ง",
    "protected": false
  },
  "TR206": {
    "en": "Reset",
    "th": "คืนค่าเริ่มต้น",
    "label": "Reset — คืนค่าเริ่มต้น",
    "protected": false
  },
  "TR207": {
    "en": "Preset Name",
    "th": "ชื่อพรีเซ็ตส่วนตัว",
    "label": "Preset Name — ชื่อพรีเซ็ตส่วนตัว",
    "protected": false
  },
  "TR208": {
    "en": "Save Preset",
    "th": "บันทึกพรีเซ็ต",
    "label": "Save Preset — บันทึกพรีเซ็ต",
    "protected": false
  },
  "TR209": {
    "en": "Save to Prompt Library",
    "th": "บันทึกเข้าคลังพรอมต์",
    "label": "Save to Prompt Library — บันทึกเข้าคลังพรอมต์",
    "protected": false
  },
  "TR210": {
    "en": "01 / Command Builder",
    "th": "สร้างคำสั่ง",
    "label": "01 / Command Builder — สร้างคำสั่ง",
    "protected": false
  },
  "TR211": {
    "en": "02 / Render Protection",
    "th": "รักษาภาพเรนเดอร์",
    "label": "02 / Render Protection — รักษาภาพเรนเดอร์",
    "protected": false
  },
  "TR212": {
    "en": "Background Library / BG01–BG18",
    "th": "คลังฉากหลัง",
    "label": "Background Library / BG01–BG18 — คลังฉากหลัง",
    "protected": false
  },
  "TR213": {
    "en": "Quality Control / Visual Assessment",
    "th": "ตรวจสอบคุณภาพภาพ",
    "label": "Quality Control / Visual Assessment — ตรวจสอบคุณภาพภาพ",
    "protected": false
  },
  "TR214": {
    "en": "Job / Client Name",
    "th": "ชื่อชิ้นงาน / ลูกค้า",
    "label": "Job / Client Name — ชื่อชิ้นงาน / ลูกค้า",
    "protected": false
  },
  "TR215": {
    "en": "SCORE / 100",
    "th": "คะแนน",
    "label": "SCORE / 100 — คะแนน",
    "protected": false
  },
  "TR216": {
    "en": "GRADE",
    "th": "ระดับคะแนน",
    "label": "GRADE — ระดับคะแนน",
    "protected": false
  },
  "TR217": {
    "en": "STATUS",
    "th": "สถานะ",
    "label": "STATUS — สถานะ",
    "protected": false
  },
  "TR218": {
    "en": "Assessed",
    "th": "ประเมินแล้ว",
    "label": "Assessed — ประเมินแล้ว",
    "protected": false
  },
  "TR219": {
    "en": "Notes / Corrections",
    "th": "หมายเหตุ / จุดที่ต้องแก้ไข",
    "label": "Notes / Corrections — หมายเหตุ / จุดที่ต้องแก้ไข",
    "protected": false
  },
  "TR220": {
    "en": "Copy QC Report",
    "th": "คัดลอกรายงาน QC",
    "label": "Copy QC Report — คัดลอกรายงาน QC",
    "protected": false
  },
  "TR221": {
    "en": "Copy AI QC Command",
    "th": "คัดลอกคำสั่ง AI QC",
    "label": "Copy AI QC Command — คัดลอกคำสั่ง AI QC",
    "protected": false
  },
  "TR222": {
    "en": "Reset QC",
    "th": "คืนค่า QC",
    "label": "Reset QC — คืนค่า QC",
    "protected": false
  },
  "TR223": {
    "en": "Saved Presets",
    "th": "พรีเซ็ตที่บันทึก",
    "label": "Saved Presets — พรีเซ็ตที่บันทึก",
    "protected": false
  },
  "TR224": {
    "en": "Prompt Library",
    "th": "คลังพรอมต์",
    "label": "Prompt Library — คลังพรอมต์",
    "protected": false
  },
  "TR225": {
    "en": "Prompt Name",
    "th": "ชื่อพรอมต์",
    "label": "Prompt Name — ชื่อพรอมต์",
    "protected": false
  },
  "TR226": {
    "en": "Prompt Text",
    "th": "ข้อความพรอมต์",
    "label": "Prompt Text — ข้อความพรอมต์",
    "protected": false
  },
  "TR227": {
    "en": "Add Prompt",
    "th": "เพิ่มพรอมต์",
    "label": "Add Prompt — เพิ่มพรอมต์",
    "protected": false
  },
  "TR228": {
    "en": "Online & Mobile Setup",
    "th": "ตั้งค่าออนไลน์และมือถือ",
    "label": "Online & Mobile Setup — ตั้งค่าออนไลน์และมือถือ",
    "protected": false
  },
  "TR229": {
    "en": "ChatGPT Project Link (Optional)",
    "th": "ลิงก์โปรเจกต์ ChatGPT (ไม่บังคับ)",
    "label": "ChatGPT Project Link (Optional) — ลิงก์โปรเจกต์ ChatGPT (ไม่บังคับ)",
    "protected": false
  },
  "TR230": {
    "en": "Save Project Link",
    "th": "บันทึกลิงก์โปรเจกต์",
    "label": "Save Project Link — บันทึกลิงก์โปรเจกต์",
    "protected": false
  },
  "TR231": {
    "en": "Install / Add Icon",
    "th": "ติดตั้ง / วิธีเพิ่มไอคอน",
    "label": "Install / Add Icon — ติดตั้ง / วิธีเพิ่มไอคอน",
    "protected": false
  },
  "TR232": {
    "en": "Backup & Restore",
    "th": "สำรองและกู้คืนข้อมูล",
    "label": "Backup & Restore — สำรองและกู้คืนข้อมูล",
    "protected": false
  },
  "TR233": {
    "en": "Export JSON",
    "th": "ส่งออก JSON",
    "label": "Export JSON — ส่งออก JSON",
    "protected": false
  },
  "TR234": {
    "en": "Import JSON (Append)",
    "th": "นำเข้า JSON (เพิ่มรายการ)",
    "label": "Import JSON (Append) — นำเข้า JSON (เพิ่มรายการ)",
    "protected": false
  },
  "TR235": {
    "en": "Smart Reference Library",
    "th": "คลังภาพอ้างอิงอัจฉริยะ",
    "label": "Smart Reference Library — คลังภาพอ้างอิงอัจฉริยะ",
    "protected": false
  },
  "TR236": {
    "en": "Search References",
    "th": "ค้นหาภาพอ้างอิง",
    "label": "Search References — ค้นหาภาพอ้างอิง",
    "protected": false
  },
  "TR237": {
    "en": "Category",
    "th": "หมวดหมู่",
    "label": "Category — หมวดหมู่",
    "protected": false
  },
  "TR238": {
    "en": "No references in this category",
    "th": "ไม่พบภาพอ้างอิงในหมวดหมู่นี้",
    "label": "No references in this category — ไม่พบภาพอ้างอิงในหมวดหมู่นี้",
    "protected": false
  },
  "TR239": {
    "en": "Loading original image...",
    "th": "กำลังโหลดภาพต้นฉบับ...",
    "label": "Loading original image... — กำลังโหลดภาพต้นฉบับ...",
    "protected": false
  },
  "TR240": {
    "en": "Unsupported image URL",
    "th": "ไม่รองรับ URL ภาพ",
    "label": "Unsupported image URL — ไม่รองรับ URL ภาพ",
    "protected": false
  },
  "TR241": {
    "en": "Unsupported image format",
    "th": "ไม่รองรับรูปแบบไฟล์ภาพ",
    "label": "Unsupported image format — ไม่รองรับรูปแบบไฟล์ภาพ",
    "protected": false
  },
  "TR242": {
    "en": "Image load failed: ",
    "th": "โหลดภาพไม่สำเร็จ: ",
    "label": "Image load failed:  — โหลดภาพไม่สำเร็จ: ",
    "protected": false
  },
  "TR243": {
    "en": "Reference load failed; check connection and reopen",
    "th": "โหลดภาพอ้างอิงไม่สำเร็จ กรุณาตรวจสอบการเชื่อมต่อแล้วเปิดใหม่",
    "label": "Reference load failed; check connection and reopen — โหลดภาพอ้างอิงไม่สำเร็จ กรุณาตรวจสอบการเชื่อมต่อแล้วเปิดใหม่",
    "protected": false
  },
  "TR244": {
    "en": "Google not connected",
    "th": "ยังไม่ได้เชื่อมต่อ Google",
    "label": "Google not connected — ยังไม่ได้เชื่อมต่อ Google",
    "protected": false
  },
  "TR245": {
    "en": "Public fallback",
    "th": "ข้อมูลสำรองสาธารณะ ไม่มีข้อมูลส่วนตัว",
    "label": "Public fallback — ข้อมูลสำรองสาธารณะ ไม่มีข้อมูลส่วนตัว",
    "protected": false
  },
  "TR246": {
    "en": "Private Google Sheets",
    "th": "ข้อมูลส่วนตัวเฉพาะเซสชัน",
    "label": "Private Google Sheets — ข้อมูลส่วนตัวเฉพาะเซสชัน",
    "protected": false
  },
  "TR247": {
    "en": "Google Sheets URL or Spreadsheet ID",
    "th": "URL หรือรหัส Google Sheets",
    "label": "Google Sheets URL or Spreadsheet ID — URL หรือรหัส Google Sheets",
    "protected": false
  },
  "TR248": {
    "en": "Unable to save URL on this device",
    "th": "ไม่สามารถบันทึก URL บนอุปกรณ์นี้",
    "label": "Unable to save URL on this device — ไม่สามารถบันทึก URL บนอุปกรณ์นี้",
    "protected": false
  },
  "TR249": {
    "en": "Session expired; reconnect Google",
    "th": "สิทธิ์หมดอายุ กรุณาเชื่อมต่อ Google ใหม่",
    "label": "Session expired; reconnect Google — สิทธิ์หมดอายุ กรุณาเชื่อมต่อ Google ใหม่",
    "protected": false
  },
  "TR250": {
    "en": "Offline — Public references only",
    "th": "ออฟไลน์ แสดงเฉพาะภาพอ้างอิงสาธารณะ",
    "label": "Offline — Public references only — ออฟไลน์ แสดงเฉพาะภาพอ้างอิงสาธารณะ",
    "protected": false
  },
  "TR251": {
    "en": "Syncing...",
    "th": "กำลังซิงก์...",
    "label": "Syncing... — กำลังซิงก์...",
    "protected": false
  },
  "TR252": {
    "en": "Last Synced: {date} · {count} references",
    "th": "ซิงก์ล่าสุด: {date} · {count} รายการ",
    "label": "Last Synced: {date} · {count} references — ซิงก์ล่าสุด: {date} · {count} รายการ",
    "protected": false
  },
  "TR253": {
    "en": "Access denied or expired; reconnect",
    "th": "ไม่มีสิทธิ์หรือสิทธิ์หมดอายุ กรุณาเชื่อมต่อใหม่",
    "label": "Access denied or expired; reconnect — ไม่มีสิทธิ์หรือสิทธิ์หมดอายุ กรุณาเชื่อมต่อใหม่",
    "protected": false
  },
  "TR254": {
    "en": "Sync failed: {reason}",
    "th": "ซิงก์ไม่สำเร็จ: {reason}",
    "label": "Sync failed: {reason} — ซิงก์ไม่สำเร็จ: {reason}",
    "protected": false
  },
  "TR255": {
    "en": "Request timeout; try Sync Now",
    "th": "หมดเวลารอ กรุณาลองซิงก์ทันที",
    "label": "Request timeout; try Sync Now — หมดเวลารอ กรุณาลองซิงก์ทันที",
    "protected": false
  },
  "TR256": {
    "en": "Check REFERENCE_DB headers",
    "th": "ตรวจสอบหัวตาราง REFERENCE_DB",
    "label": "Check REFERENCE_DB headers — ตรวจสอบหัวตาราง REFERENCE_DB",
    "protected": false
  },
  "TR257": {
    "en": "{HTTP error}: Check URL and access",
    "th": "{HTTP error}: ตรวจสอบ URL และสิทธิ์",
    "label": "{HTTP error}: Check URL and access — {HTTP error}: ตรวจสอบ URL และสิทธิ์",
    "protected": false
  },
  "TR258": {
    "en": "Check network and try Sync Now",
    "th": "ตรวจสอบเครือข่ายและลองซิงก์ทันที",
    "label": "Check network and try Sync Now — ตรวจสอบเครือข่ายและลองซิงก์ทันที",
    "protected": false
  },
  "TR259": {
    "en": "Enter a valid Google Sheets URL",
    "th": "กรุณาใส่ Google Sheets URL ที่ถูกต้อง",
    "label": "Enter a valid Google Sheets URL — กรุณาใส่ Google Sheets URL ที่ถูกต้อง",
    "protected": false
  },
  "TR260": {
    "en": "Google Identity Services unavailable; reopen online",
    "th": "Google Identity Services ยังไม่พร้อม กรุณาเปิดใหม่ขณะออนไลน์",
    "label": "Google Identity Services unavailable; reopen online — Google Identity Services ยังไม่พร้อม กรุณาเปิดใหม่ขณะออนไลน์",
    "protected": false
  },
  "TR261": {
    "en": "Connecting to Google...",
    "th": "กำลังเชื่อมต่อ Google...",
    "label": "Connecting to Google... — กำลังเชื่อมต่อ Google...",
    "protected": false
  },
  "TR262": {
    "en": "Google authorization failed",
    "th": "การอนุญาต Google ไม่สำเร็จ",
    "label": "Google authorization failed — การอนุญาต Google ไม่สำเร็จ",
    "protected": false
  },
  "TR263": {
    "en": "Session expired; reconnect",
    "th": "สิทธิ์หมดอายุ กรุณาเชื่อมต่อใหม่",
    "label": "Session expired; reconnect — สิทธิ์หมดอายุ กรุณาเชื่อมต่อใหม่",
    "protected": false
  },
  "TR264": {
    "en": "Google authorization: {type}",
    "th": "การอนุญาต Google: {type}",
    "label": "Google authorization: {type} — การอนุญาต Google: {type}",
    "protected": false
  },
  "TR265": {
    "en": "Disconnected; checking revocation",
    "th": "ยกเลิกการเชื่อมต่อแล้ว กำลังตรวจสอบการเพิกถอนสิทธิ์",
    "label": "Disconnected; checking revocation — ยกเลิกการเชื่อมต่อแล้ว กำลังตรวจสอบการเพิกถอนสิทธิ์",
    "protected": false
  },
  "TR266": {
    "en": "Disconnected; Google revocation confirmed",
    "th": "ยกเลิกการเชื่อมต่อและยืนยันการเพิกถอนสิทธิ์แล้ว",
    "label": "Disconnected; Google revocation confirmed — ยกเลิกการเชื่อมต่อและยืนยันการเพิกถอนสิทธิ์แล้ว",
    "protected": false
  },
  "TR267": {
    "en": "Disconnected; revocation unconfirmed; check Google Account",
    "th": "ยกเลิกการเชื่อมต่อแล้ว แต่ยังยืนยันการเพิกถอนสิทธิ์ไม่ได้ กรุณาตรวจสอบบัญชี Google",
    "label": "Disconnected; revocation unconfirmed; check Google Account — ยกเลิกการเชื่อมต่อแล้ว แต่ยังยืนยันการเพิกถอนสิทธิ์ไม่ได้ กรุณาตรวจสอบบัญชี Google",
    "protected": false
  },
  "TR268": {
    "en": "Google authorization unavailable",
    "th": "ระบบอนุญาต Google ไม่พร้อมใช้งาน",
    "label": "Google authorization unavailable — ระบบอนุญาต Google ไม่พร้อมใช้งาน",
    "protected": false
  },
  "TR269": {
    "en": "Error ({count})",
    "th": "ข้อผิดพลาด ({count})",
    "label": "Error ({count}) — ข้อผิดพลาด ({count})",
    "protected": false
  },
  "TR270": {
    "en": "● Network online",
    "th": "● เชื่อมต่อเครือข่าย",
    "label": "● Network online — ● เชื่อมต่อเครือข่าย",
    "protected": false
  },
  "TR271": {
    "en": "○ Network offline",
    "th": "○ ไม่เชื่อมต่อเครือข่าย",
    "label": "○ Network offline — ○ ไม่เชื่อมต่อเครือข่าย",
    "protected": false
  },
  "TR272": {
    "en": "iPhone/iPad: Safari > Share > Add to Home Screen | Android/Chrome: Menu > Install app or Add to Home screen (HTTPS required)",
    "th": "iPhone/iPad: Safari > แชร์ > เพิ่มไปยังหน้าจอโฮม | Android/Chrome: เมนู > ติดตั้งแอป หรือ เพิ่มในหน้าจอหลัก (ต้องเปิดผ่านเว็บ HTTPS)",
    "label": "iPhone/iPad: Safari > Share > Add to Home Screen | Android/Chrome: Menu > Install app or Add to Home screen (HTTPS required) — iPhone/iPad: Safari > แชร์ > เพิ่มไปยังหน้าจอโฮม | Android/Chrome: เมนู > ติดตั้งแอป หรือ เพิ่มในหน้าจอหลัก (ต้องเปิดผ่านเว็บ HTTPS)",
    "protected": false
  },
  "TR273": {
    "en": "Status {name}",
    "th": "สถานะ {name}",
    "label": "Status {name} — สถานะ {name}",
    "protected": false
  },
  "TR274": {
    "en": "AI Design Studio V1.4",
    "th": "สตูดิโอออกแบบ AI V1.4",
    "label": "AI Design Studio V1.4 — สตูดิโอออกแบบ AI V1.4",
    "protected": false
  },
  "TR275": {
    "en": "C4D COMPOSITING · ONLINE & MOBILE EDITION",
    "th": "ประกอบภาพ C4D · รุ่นออนไลน์และมือถือ",
    "label": "C4D COMPOSITING · ONLINE & MOBILE EDITION — ประกอบภาพ C4D · รุ่นออนไลน์และมือถือ",
    "protected": false
  },
  "TR276": {
    "en": "V1.4 · ONLINE & MOBILE",
    "th": "V1.4 · ออนไลน์และมือถือ",
    "label": "V1.4 · ONLINE & MOBILE — V1.4 · ออนไลน์และมือถือ",
    "protected": false
  },
  "TR277": {
    "en": "e.g. cosmetics display, or leave blank for AI PNG analysis",
    "th": "เช่น สแตนด์เครื่องสำอาง หรือเว้นว่างเพื่อให้ AI วิเคราะห์ PNG",
    "label": "e.g. cosmetics display, or leave blank for AI PNG analysis — เช่น สแตนด์เครื่องสำอาง หรือเว้นว่างเพื่อให้ AI วิเคราะห์ PNG",
    "protected": false
  },
  "TR278": {
    "en": "Grey marble floor; keep background unobtrusive",
    "th": "พื้นหินอ่อนสีเทา ไม่ให้ฉากหลังแย่งความเด่น",
    "label": "Grey marble floor; keep background unobtrusive — พื้นหินอ่อนสีเทา ไม่ให้ฉากหลังแย่งความเด่น",
    "protected": false
  },
  "TR279": {
    "en": "/lock guides AI; it is not a pixel lock. For strict preservation, use Background Only and composite in Photoshop.",
    "th": "/lock เป็นคำสั่งกำกับ AI ไม่ใช่การล็อกพิกเซลจริง หากต้องคงต้นฉบับอย่างเคร่งครัดให้ใช้ Background Only แล้วประกอบใน Photoshop",
    "label": "/lock guides AI; it is not a pixel lock. For strict preservation, use Background Only and composite in Photoshop. — /lock เป็นคำสั่งกำกับ AI ไม่ใช่การล็อกพิกเซลจริง หากต้องคงต้นฉบับอย่างเคร่งครัดให้ใช้ Background Only แล้วประกอบใน Photoshop",
    "protected": false
  },
  "TR280": {
    "en": "e.g. Beauty display – warm retail",
    "th": "เช่น สแตนด์เครื่องสำอางในร้านโทนอุ่น",
    "label": "e.g. Beauty display – warm retail — เช่น สแตนด์เครื่องสำอางในร้านโทนอุ่น",
    "protected": false
  },
  "TR281": {
    "en": "Copy the command and manually attach PNG in chat 01 — C4D COMPOSITING",
    "th": "คัดลอกคำสั่ง แล้วแนบ PNG ในแชต 01 — C4D COMPOSITING ด้วยตนเอง",
    "label": "Copy the command and manually attach PNG in chat 01 — C4D COMPOSITING — คัดลอกคำสั่ง แล้วแนบ PNG ในแชต 01 — C4D COMPOSITING ด้วยตนเอง",
    "protected": false
  },
  "TR282": {
    "en": "Choose a background concept for Builder (not a finished image file)",
    "th": "เลือกแนวทางฉากหลังเพื่อส่งไปยัง Builder (ไม่ใช่ไฟล์ภาพสำเร็จรูป)",
    "label": "Choose a background concept for Builder (not a finished image file) — เลือกแนวทางฉากหลังเพื่อส่งไปยัง Builder (ไม่ใช่ไฟล์ภาพสำเร็จรูป)",
    "protected": false
  },
  "TR283": {
    "en": "Critical Failure: Unauthorized changes to geometry, logo or artwork",
    "th": "พบการเปลี่ยนรูปทรง โลโก้ หรืองาน Artwork โดยไม่ได้รับอนุญาต",
    "label": "Critical Failure: Unauthorized changes to geometry, logo or artwork — พบการเปลี่ยนรูปทรง โลโก้ หรืองาน Artwork โดยไม่ได้รับอนุญาต",
    "protected": false
  },
  "TR284": {
    "en": "Visual assessment only, not pixel measurement. Use N/A where irrelevant; no PASS if geometry or artwork cannot be verified.",
    "th": "คะแนนจากการตรวจด้วยสายตาเท่านั้น ไม่ใช่การวัดระดับพิกเซล หัวข้อไม่เกี่ยวข้องใช้ N/A; หากรูปทรงหรือ Artwork ตรวจสอบไม่ได้ จะไม่ให้ PASS",
    "label": "Visual assessment only, not pixel measurement. Use N/A where irrelevant; no PASS if geometry or artwork cannot be verified. — คะแนนจากการตรวจด้วยสายตาเท่านั้น ไม่ใช่การวัดระดับพิกเซล หัวข้อไม่เกี่ยวข้องใช้ N/A; หากรูปทรงหรือ Artwork ตรวจสอบไม่ได้ จะไม่ให้ PASS",
    "protected": false
  },
  "TR285": {
    "en": "Open via HTTPS for mobile use and browser-supported web app installation",
    "th": "เปิดผ่าน HTTPS เพื่อใช้งานบนมือถือและติดตั้งเป็นเว็บแอปได้ตามการรองรับของเบราว์เซอร์",
    "label": "Open via HTTPS for mobile use and browser-supported web app installation — เปิดผ่าน HTTPS เพื่อใช้งานบนมือถือและติดตั้งเป็นเว็บแอปได้ตามการรองรับของเบราว์เซอร์",
    "protected": false
  },
  "TR286": {
    "en": "Device-local data; use Export / Import JSON to transfer. No automatic cloud sync.",
    "th": "ข้อมูลแต่ละเครื่องแยกกัน ใช้ Export / Import JSON เพื่อย้ายข้อมูล ไม่มี Cloud Sync อัตโนมัติ",
    "label": "Device-local data; use Export / Import JSON to transfer. No automatic cloud sync. — ข้อมูลแต่ละเครื่องแยกกัน ใช้ Export / Import JSON เพื่อย้ายข้อมูล ไม่มี Cloud Sync อัตโนมัติ",
    "protected": false
  },
  "TR287": {
    "en": "Data is stored in this browser; export a backup before moving files or devices",
    "th": "ข้อมูลเก็บในเบราว์เซอร์เครื่องนี้ ควรส่งออกสำรองก่อนย้ายไฟล์หรือเปลี่ยนเครื่อง",
    "label": "Data is stored in this browser; export a backup before moving files or devices — ข้อมูลเก็บในเบราว์เซอร์เครื่องนี้ ควรส่งออกสำรองก่อนย้ายไฟล์หรือเปลี่ยนเครื่อง",
    "protected": false
  },
  "TR288": {
    "en": "Presets for ChatGPT Project • Automatic Google Sheets sync when connected",
    "th": "ข้อมูล Preset สำหรับใช้งานกับ ChatGPT Project • ซิงก์ Google Sheets อัตโนมัติเมื่อเชื่อมต่อ Google",
    "label": "Presets for ChatGPT Project • Automatic Google Sheets sync when connected — ข้อมูล Preset สำหรับใช้งานกับ ChatGPT Project • ซิงก์ Google Sheets อัตโนมัติเมื่อเชื่อมต่อ Google",
    "protected": false
  },
  "TR289": {
    "en": "Original images and private database remain in your Google Drive / ChatGPT Project, not published here",
    "th": "ภาพต้นฉบับและฐานข้อมูลส่วนตัวอยู่ใน Google Drive / ChatGPT Project ของคุณ ไม่ได้เผยแพร่บนเว็บไซต์นี้",
    "label": "Original images and private database remain in your Google Drive / ChatGPT Project, not published here — ภาพต้นฉบับและฐานข้อมูลส่วนตัวอยู่ใน Google Drive / ChatGPT Project ของคุณ ไม่ได้เผยแพร่บนเว็บไซต์นี้",
    "protected": false
  },
  "TR290": {
    "en": "Online-ready toolkit · Smart Reference Library · Google Sheets Sync when connected · Local presets and prompts",
    "th": "ชุดเครื่องมือออนไลน์ · คลังภาพอ้างอิง · ซิงก์ Google Sheets เมื่อเชื่อมต่อ · พรีเซ็ตและพรอมต์เก็บในเครื่อง",
    "label": "Online-ready toolkit · Smart Reference Library · Google Sheets Sync when connected · Local presets and prompts — ชุดเครื่องมือออนไลน์ · คลังภาพอ้างอิง · ซิงก์ Google Sheets เมื่อเชื่อมต่อ · พรีเซ็ตและพรอมต์เก็บในเครื่อง",
    "protected": false
  },
  "TR291": {
    "en": "Let AI analyze and select a scene",
    "th": "ให้ AI วิเคราะห์และเลือกฉาก",
    "label": "Let AI analyze and select a scene — ให้ AI วิเคราะห์และเลือกฉาก",
    "protected": false
  },
  "TR292": {
    "en": "Premium mall / cosmetics",
    "th": "ห้างพรีเมียม / เครื่องสำอาง",
    "label": "Premium mall / cosmetics — ห้างพรีเมียม / เครื่องสำอาง",
    "protected": false
  },
  "TR293": {
    "en": "Supermarket / FMCG",
    "th": "ซูเปอร์มาร์เก็ต / FMCG",
    "label": "Supermarket / FMCG — ซูเปอร์มาร์เก็ต / FMCG",
    "protected": false
  },
  "TR294": {
    "en": "Convenience store",
    "th": "ร้านสะดวกซื้อ",
    "label": "Convenience store — ร้านสะดวกซื้อ",
    "protected": false
  },
  "TR295": {
    "en": "Mall atrium / activity space",
    "th": "โถงห้าง / พื้นที่กิจกรรม",
    "label": "Mall atrium / activity space — โถงห้าง / พื้นที่กิจกรรม",
    "protected": false
  },
  "TR296": {
    "en": "Seamless white studio",
    "th": "สตูดิโอขาวไร้รอยต่อ",
    "label": "Seamless white studio — สตูดิโอขาวไร้รอยต่อ",
    "protected": false
  },
  "TR297": {
    "en": "Gradient grey studio",
    "th": "สตูดิโอเทาไล่ระดับ",
    "label": "Gradient grey studio — สตูดิโอเทาไล่ระดับ",
    "protected": false
  },
  "TR298": {
    "en": "Dark luxury scene",
    "th": "ฉากมืดหรูหรา",
    "label": "Dark luxury scene — ฉากมืดหรูหรา",
    "protected": false
  },
  "TR299": {
    "en": "Minimal cream luxury scene",
    "th": "ฉากครีมเรียบหรู",
    "label": "Minimal cream luxury scene — ฉากครีมเรียบหรู",
    "protected": false
  },
  "TR300": {
    "en": "Exhibition hall",
    "th": "ฮอลล์จัดแสดงสินค้า",
    "label": "Exhibition hall — ฮอลล์จัดแสดงสินค้า",
    "protected": false
  },
  "TR301": {
    "en": "Corporate event space",
    "th": "พื้นที่จัดงานองค์กร",
    "label": "Corporate event space — พื้นที่จัดงานองค์กร",
    "protected": false
  },
  "TR302": {
    "en": "Product launch space",
    "th": "พื้นที่เปิดตัวสินค้า",
    "label": "Product launch space — พื้นที่เปิดตัวสินค้า",
    "protected": false
  },
  "TR303": {
    "en": "Premium interior",
    "th": "ภายในระดับพรีเมียม",
    "label": "Premium interior — ภายในระดับพรีเมียม",
    "protected": false
  },
  "TR304": {
    "en": "Exposed concrete / loft",
    "th": "ปูนเปลือย / ลอฟต์",
    "label": "Exposed concrete / loft — ปูนเปลือย / ลอฟต์",
    "protected": false
  },
  "TR305": {
    "en": "Office lobby",
    "th": "โถงสำนักงาน",
    "label": "Office lobby — โถงสำนักงาน",
    "protected": false
  },
  "TR306": {
    "en": "Outdoor activity plaza",
    "th": "ลานกิจกรรมกลางแจ้ง",
    "label": "Outdoor activity plaza — ลานกิจกรรมกลางแจ้ง",
    "protected": false
  },
  "TR307": {
    "en": "Summer beach",
    "th": "ชายหาดหน้าร้อน",
    "label": "Summer beach — ชายหาดหน้าร้อน",
    "protected": false
  },
  "TR308": {
    "en": "Creative brand-color scene",
    "th": "ฉากสร้างสรรค์ตามสีแบรนด์",
    "label": "Creative brand-color scene — ฉากสร้างสรรค์ตามสีแบรนด์",
    "protected": false
  },
  "TR309": {
    "en": "Technology scene",
    "th": "ฉากเทคโนโลยี",
    "label": "Technology scene — ฉากเทคโนโลยี",
    "protected": false
  },
  "TR310": {
    "en": "AI DESIGN STUDIO",
    "th": "AI DESIGN STUDIO",
    "label": "AI DESIGN STUDIO",
    "protected": true
  },
  "TR311": {
    "en": "https://chatgpt.com/g/...",
    "th": "https://chatgpt.com/g/...",
    "label": "https://chatgpt.com/g/...",
    "protected": true
  },
  "TR312": {
    "en": "INT01 / Soft Natural",
    "th": "INT01 / Soft Natural",
    "label": "INT01 / Soft Natural",
    "protected": true
  }
};
Object.keys(entries).forEach(function(id){Object.freeze(entries[id]);});
Object.freeze(entries);
function label(id, fallback, params){
 const entry=Object.prototype.hasOwnProperty.call(entries,id)?entries[id]:null;
 const text=entry?entry.label:String(fallback==null?'':fallback);
 if(!params)return text;
 return text.replace(/\{([A-Za-z][A-Za-z0-9_ ]*)\}/g,function(match,key){return Object.prototype.hasOwnProperty.call(params,key)?String(params[key]):match;});
}
function setText(node,id,fallback,params){if(node)node.textContent=label(id,fallback,params);return node;}
function setAttribute(node,attribute,id,fallback,params){if(attribute!=='aria-label'&&attribute!=='placeholder'&&attribute!=='title')throw new Error('Unsupported display attribute');if(node)node.setAttribute(attribute,label(id,fallback,params));return node;}
root.ADS_I18N=Object.freeze({label:label,setText:setText,setAttribute:setAttribute,entries:entries});
})(window);
