export const LOCALES = {
  buddy: {
    dragConfirm: "ย้ายเสร็จแล้วนะเพื่อน จะเอาตามนี้จริงดิ (✓) หรือมือลั่น (✕)",
    momentCW: (val) => `ฝืนหมุนตามเข็ม (CW) อยู่เพื่อน ${val}`,
    momentCCW: (val) => `ดันกลับทวนเข็ม (CCW) เต็มแรง ${val}`
  },
  th: {
    dragConfirm: "ยืนยันการย้ายตำแหน่ง (✓) หรือยกเลิก (✕)",
    momentCW: (val) => `CW ${val}`,
    momentCCW: (val) => `CCW ${val}`
  },
  en: {
    dragConfirm: "Confirm move (✓) or cancel (✕)",
    momentCW: (val) => `CW ${val}`,
    momentCCW: (val) => `CCW ${val}`
  }
};
export const loadLocale = () => localStorage.getItem("hongte_locale") || "buddy";
export const saveLocale = (v) => localStorage.setItem("hongte_locale", v);
