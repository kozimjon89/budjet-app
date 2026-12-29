# Tarixdagi yozuvga plus bilan summa qo'shish

Maqsad: yozilgan xarajatga (100 000) keyin yana summa (50 000) qo'shish, yangi qator ochmasdan.

Kiradi: chiqim va kirim yozuvini tahrirlash oynasi (`index.html`).
Kirmaydi: almashtirish, ochiq qarz, minusli yozuvlar, Apps Script kodi.

## Qabul mezonlari
1. 100 000 ga 50 000 qo'shilsa: summa 150 000, `expr` = `100000+50000`.
2. Maydon bo'sh bo'lsa: summa o'zgarmaydi, `expr` yuborilmaydi.
3. Probel va vergulli kasr tushuniladi: `10,5` + `2,25` = 12,75, `expr` = `10.5+2.25`.
4. Bir nechta plus: `20 000+30 000` qo'shsa bo'ladi.
5. Noto'g'ri qo'shimcha (harf, 0, minus): saqlanmaydi, xabar chiqadi.
6. Maydon faqat chiqim va kirimda ko'rinadi, almashtirishda yo'q.
7. Yozayotganda `100 000 + 50 000 = 150 000` ko'rinadi (qo'lda, 375px ekranda tekshiriladi).
8. Joylangandan keyin: bitta haqiqiy yozuvda jadvalda `=100000+50000` chiqishi tekshiriladi.

Test: `node --test test/*.test.mjs`
