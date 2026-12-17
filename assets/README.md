# โครงสร้างไฟล์รูปภาพภายนอก (ไร่อ้อยเลิศชัย)

ไฟล์ `index.html` นี้ถูกแยกข้อมูลรูปภาพ (base64) ออกมาทั้งหมดแล้ว เพื่อให้ไฟล์เบา อ่านง่าย แก้ไขสะดวก และโหลดเร็วขึ้น

## โครงสร้างโฟลเดอร์
```text
sugarcane-portal/
├── index.html                  # หน้าเว็บหลัก (ไม่มี base64 ฝังอยู่แล้ว)
└── assets/
    ├── assets-config.js        # ไฟล์ตั้งค่า path รูปภาพรวมศูนย์ (แก้ที่นี่จุดเดียว)
    ├── README.md               # คู่มือนี้
    └── images/
        ├── bg-sugarcane.jpg         # ภาพพื้นหลังไร่อ้อยยามเย็น (เดสก์ท็อปแนวนอน)
        ├── bg-sugarcane-mobile.jpg  # ภาพพื้นหลังไร่อ้อยแนวตั้ง 9:16 (มือถือ/iPhone)
        ├── hero-banner.jpg     # ภาพแบนเนอร์การ์ดสรุปหน้าแรก
        ├── fleet-banner.jpg    # ภาพแบนเนอร์หน้าฟลีทรถ
        ├── icon-3d-cane.webp   # ไอคอน 3D มัดลำอ้อย (โลโก้หัวแอป)
        ├── icon-3d-truck.webp  # ไอคอน 3D รถบรรทุกอ้อย
        ├── icon-3d-bill.webp   # ไอคอน 3D ใบชั่งและเหรียญทอง
        ├── icon-3d-scan.webp   # ไอคอน 3D เครื่องสแกนบิล
        └── icon-3d-cloud.webp  # ไอคอน 3D ก้อนเมฆซิงค์ข้อมูล
```

## วิธีเปลี่ยนรูปหรือย้ายไปโฮสต์อื่น (CDN / GitHub Pages / Server)
1. **เปลี่ยนไฟล์รูป**: นำรูปใหม่ชื่อเดิมไปวางทับใน `assets/images/` ได้เลย โดยไม่ต้องแก้ `index.html`
2. **ย้ายรูปไปไว้บน CDN / โฮสต์แยก**: เปิดไฟล์ `assets/assets-config.js` แล้วเปลี่ยนค่า `baseUrl` เพียงบรรทัดเดียว เช่น:
   ```js
   baseUrl: 'https://your-cdn.example.com/sugarcane/images/',
   ```
3. **เปิดใช้งานจริง**: นำทั้งโฟลเดอร์ `sugarcane-portal/` ไปวางบน Static Host (เช่น GitHub Pages, Netlify, Vercel, Cloudflare Pages หรือ Web Server ทั่วไป) — ห้ามดับเบิลคลิกเปิดไฟล์ HTML เปล่าๆ โดยไม่วางโฟลเดอร์ `assets/` คู่กัน
