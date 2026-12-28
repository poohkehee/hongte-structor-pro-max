export const LOCALES = {
  buddy: {
    healthOverlap: "จุดต่อทับกันจนจะเป็นเนื้อเดียวแล้วเพื่อน แยกก่อนค่อยรัน เดี๋ยวกราฟงง",
    healthSupport: "ซัปพอร์ตไม่พอต้านแรงราบนะ คิดว่าคานลอยได้เหมือนโดรนเหรอ",
    sanityInvalid: "กรอก E, A หรือ I ติดลบหรือเป็นศูนย์ ทำไม จะเสกเหล็กหายตัวเหรอ",
    autoDraftRecovered: "เกือบล่มทั้งลำแล้วไหมล่ะ โชคดีนะที่แอบเซฟร่างไว้ให้",
    dragConfirm: "ย้ายเสร็จแล้วนะเพื่อน จะเอาตามนี้จริงดิ (✓) หรือมือลั่น (✕)",
    momentCW: (val) => `ฝืนหมุนตามเข็ม (CW) อยู่เพื่อน ${val}`,
    momentCCW: (val) => `ดันกลับทวนเข็ม (CCW) เต็มแรง ${val}`,
    hingeGloss: "บานพับขี้เกียจส่งโมเมนต์ (M = 0)",
    rigidGloss: "กอดกันแน่นไม่ยอมเปลี่ยนมุม"
  },
  th: {
    healthOverlap: "พบโหนดซ้อนกัน กรุณาแยกตำแหน่งโหนดก่อนคำนวณ",
    healthSupport: "จุดรองรับไม่เพียงพอต่อความเสถียรของโครงสร้าง",
    sanityInvalid: "ค่า E, A หรือ I ต้องมากกว่า 0 เพื่อป้องกัน NaN",
    autoDraftRecovered: "กู้คืนฉบับร่างอัตโนมัติเรียบร้อยแล้ว",
    dragConfirm: "ยืนยันการย้ายตำแหน่ง (✓) หรือยกเลิก (✕)",
    momentCW: (val) => `CW ${val}`,
    momentCCW: (val) => `CCW ${val}`,
    hingeGloss: "ข้อต่อหมุน ไม่ถ่ายทอดโมเมนต์ (M = 0)",
    rigidGloss: "ข้อต่อแข็ง รักษาความต่อเนื่องของมุม"
  },
  en: {
    healthOverlap: "Overlapping nodes detected.",
    healthSupport: "Insufficient support restraints.",
    sanityInvalid: "E, A, and I must be > 0.",
    autoDraftRecovered: "Recovered auto-draft.",
    dragConfirm: "Confirm move (✓) or cancel (✕)",
    momentCW: (val) => `CW ${val}`,
    momentCCW: (val) => `CCW ${val}`,
    hingeGloss: "Hinge joint: zero moment transfer (M = 0)",
    rigidGloss: "Rigid joint: full rotational continuity"
  }
};
export const loadLocale = () => localStorage.getItem("hongte_locale") || "buddy";
export const saveLocale = (v) => localStorage.setItem("hongte_locale", v);
