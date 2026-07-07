# NotesApi 📝

Node.js ve Express ile yazılmış basit bir **not (CRUD) REST API'si**. Temiz endpoint yapısı, doğrulama ve uygun HTTP durum kodları içerir.

## Özellikler

- 📋 Notları listeleme, oluşturma, güncelleme ve silme (tam CRUD)
- ✅ Girdi doğrulama (`title` zorunlu)
- 🔢 Uygun HTTP durum kodları (200, 201, 400, 404)
- 🧩 Modern ES Modules (`import`/`export`)
- 🪶 Tek bağımlılık (Express), veritabanı gerektirmez (bellek içi)

## Kullanılan Teknolojiler

- Node.js
- Express 4
- ES Modules

## Kurulum & Çalıştırma

```bash
npm install
npm start        # veya geliştirme için: npm run dev
# http://localhost:3000
```

## API Endpoint'leri

| Metod | Yol | Açıklama |
|-------|-----|----------|
| GET | `/api/notes` | Tüm notları listele |
| GET | `/api/notes/:id` | Tek notu getir |
| POST | `/api/notes` | Yeni not oluştur |
| PUT | `/api/notes/:id` | Notu güncelle |
| DELETE | `/api/notes/:id` | Notu sil |

### Örnek istek

```bash
# Not oluştur
curl -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"Alışveriş","body":"Süt, ekmek, yumurta"}'

# Notları listele
curl http://localhost:3000/api/notes
```

## Notlar

Veriler demo amaçlı bellekte tutulur; sunucu yeniden başlatılınca sıfırlanır. Gerçek bir projede bu katman PostgreSQL veya MongoDB gibi bir veritabanıyla değiştirilir.

---

Geliştiren: **Mert Kaya** · [github.com/Novxi](https://github.com/Novxi)
