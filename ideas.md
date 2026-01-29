# Ish Vazifalarini Boshqarish Qo'llanmasi - Dizayn Brainstorm

## Tanlangan Dizayn Filosofiyasi: **Zamonaviy Minimalizmni Boshqarish Dashboardiga Aylantirish**

Bu dizayn filosofiyasi **professional, aniq va foydalanuvchi-markaziy** yondashuvni birlashtiraydi. Biz boshqaruvchi panellari, ma'lumotlar tahlili va ta'limiy tarkibni birlashtirgan zamonaviy interfeys yaratamiz.

### Asosiy Prinsiplar

1. **Iyerarxik Tuzilma:** Eng muhim ma'lumotlar (Google Sheets shablon, Gantt diagrammasi) yuqorida, qo'shimcha tafsilotlar pastda joylashadi.
2. **Vizual Aniqlik:** Har bir bo'lim o'z rang sxemasi va ikoni bilan ajratilgan, shuning uchun foydalanuvchilar tezda navigatsiya qila oladi.
3. **Interaktivlik:** Kartochkalar, tugmalar va animatsiyalar foydalanuvchini o'z yo'lida boshqaradi.
4. **Zamonaviy Estetika:** Yumshoq soyalar, aniq tipografiya va minimal dekoratsiyalar.

### Rang Filosofiyasi

- **Asosiy Rang:** Chuqur ko'k (`oklch(0.623 0.214 259.815)`) - ishonch, professional va barqarorlik
- **Ikkinchi Rang:** Yashil (`oklch(0.7 0.15 142)`) - muvaffaqiyat va bajarilgan vazifalar
- **Ogohlantirish Rang:** Apelsin (`oklch(0.7 0.15 45)`) - jarayonda vazifalar
- **Fon:** Oq (`oklch(1 0 0)`) - toza, aniq va o'qilishi oson
- **Matn:** Qora (`oklch(0.235 0.015 65)`) - yaxshi kontrast

### Tasvir Paradigmasi

- **Yuqori Qism:** Katta hero banner bilan kirish, "Ish Vazifalarini Boshqarish" asosiy sarlavhasi
- **Asosiy Kontent:** Uchta asosiy bo'lim (Google Sheets qo'llanma, Shablon, Taqqoslash) kartochkalar ko'rinishida
- **Pastki Qism:** Qo'shimcha resurslar va havolalar

### Imzoli Elementlar

1. **Kartochkalar:** Har bir bo'lim kartochka sifatida taqdim etiladi, hover effekti bilan
2. **Ikonlar:** Lucide-react ikonlar har bir bo'limni vizual tarzda identifikatsiya qiladi
3. **Animatsiyalar:** Yumshoq kirish animatsiyalari va hover effektlari

### Interaksiya Filosofiyasi

- Tugmalar hover qilinganda rang o'zgaradi va soyasi kuchayadi
- Kartochkalar hover qilinganda yuqoriga ko'tariladi (lift effect)
- Ro'yxatlar va jadvallar o'qilishi oson formatda taqdim etiladi

### Animatsiya

- **Kirish:** Yumshoq fade-in animatsiyasi (300ms)
- **Hover:** Kartochkalar yuqoriga ko'tariladi (transform: translateY(-4px))
- **Tugmalar:** Rang o'zgarishi va soyaning kuchayishi

### Tipografiya Tizimi

- **Sarlavhalar:** `Poppins` (bold, 700 weight) - zamonaviy va jozibador
- **Asosiy Matn:** `Inter` (regular, 400 weight) - o'qilishi oson
- **Kichik Matn:** `Inter` (medium, 500 weight) - tafsilotlar uchun
- **Iyerarxiya:** H1 (36px) → H2 (28px) → H3 (20px) → Body (16px)
