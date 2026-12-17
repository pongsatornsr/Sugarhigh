/**
 * ศูนย์รวมการจัดการไฟล์รูปภาพ — ไร่อ้อยเลิศชัย
 * -------------------------------------------------
 * หากต้องการย้ายรูปไปไว้บน CDN, GitHub Pages, Cloudflare R2 หรือ Server อื่น
 * ให้แก้ไขเฉพาะค่า baseUrl ด้านล่างเพียงจุดเดียว
 */
window.APP_ASSETS = {
  // เปลี่ยน path ตรงนี้จุดเดียว เช่น 'https://cdn.example.com/sugarcane/images/'
  baseUrl: './assets/images/',

  files: {
    bgSugarcane:       'bg-sugarcane.jpg',
    bgSugarcaneMobile: 'bg-sugarcane-mobile.jpg',
    heroBanner:        'hero-banner.jpg',
    fleetBanner:       'fleet-banner.jpg',
    iconCane:          'icon-3d-cane.webp',
    iconCloud:         'icon-3d-cloud.webp',
    iconBill:          'icon-3d-bill.webp',
    iconTruck:         'icon-3d-truck.webp',
    iconScan:          'icon-3d-scan.webp',
  },

  /** คืนค่า URL เต็มของรูปจาก key */
  get(key) {
    const file = this.files[key];
    if (!file) return '';
    return this.baseUrl.replace(/\/+$/, '') + '/' + file;
  },

  /** เลือกรูปพื้นหลังแนวตั้งสำหรับมือถือ/iPhone หรือแนวนอนสำหรับเดสก์ท็อป */
  getResponsiveBgKey() {
    if (window.matchMedia && window.matchMedia('(max-width: 767px), (orientation: portrait)').matches) {
      return 'bgSugarcaneMobile';
    }
    return 'bgSugarcane';
  },

  /** อัปเดตรูปพื้นหลังและรูปที่มี data-asset ทั้งหมดบนหน้าเว็บ */
  apply(root = document) {
    const bgUrl = this.get(this.getResponsiveBgKey());
    if (bgUrl) {
      document.documentElement.style.setProperty('--bg-sugarcane-url', `url("${bgUrl}")`);
    }
    root.querySelectorAll('img[data-asset]').forEach((img) => {
      const key = img.getAttribute('data-asset');
      const targetUrl = this.get(key);
      if (targetUrl && img.getAttribute('src') !== targetUrl) {
        img.setAttribute('src', targetUrl);
      }
      if (!img.dataset.assetFallbackBound) {
        img.dataset.assetFallbackBound = '1';
        img.addEventListener('error', () => {
          img.style.opacity = '0.2';
          img.title = `ไม่พบไฟล์รูป: ${targetUrl}`;
        }, { once: true });
      }
    });
  },
};

window.assetUrl = (key) => window.APP_ASSETS.get(key);

document.addEventListener('DOMContentLoaded', () => {
  window.APP_ASSETS.apply(document);
  let _bgTimer;
  window.addEventListener('resize', () => {
    clearTimeout(_bgTimer);
    _bgTimer = setTimeout(() => {
      const bgUrl = window.APP_ASSETS.get(window.APP_ASSETS.getResponsiveBgKey());
      if (bgUrl) {
        document.documentElement.style.setProperty('--bg-sugarcane-url', `url("${bgUrl}")`);
      }
    }, 150);
  });
});
