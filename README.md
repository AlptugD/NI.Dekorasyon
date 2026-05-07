# Nİ.DEKORASYON Web Sitesi

Bu proje, **Nİ.DEKORASYON** firması için hazırlanmış modern, responsive ve işlevsel bir tanıtım web sitesidir.

Proje içerisinde ana sayfa, hizmetler bölümü, hakkımızda bölümü, iletişim sayfası, SQLite mantığında çalışan gömülü veritabanı kaydı ve Nodemailer ile e-posta gönderimi bulunmaktadır.

---

## Proje Amacı

Bu projenin amacı, dekorasyon ve boya hizmeti sunan bir firma için sade, anlaşılır ve kullanıcı dostu bir web sitesi oluşturmaktır.

Kullanıcılar site üzerinden firmanın sunduğu hizmetleri görüntüleyebilir, firma hakkında bilgi alabilir ve iletişim formu aracılığıyla mesaj gönderebilir.

İletişim formundan gönderilen bilgiler:

- SQLite mantığında çalışan yerel veritabanına kaydedilir.
- Nodemailer ile belirlenen e-posta adresine gönderilir.

---

## Kullanılan Teknolojiler

- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- sql.js
- SQLite mantığında gömülü veritabanı
- Nodemailer
- Dotenv

---

## Proje Özellikleri

- Modern ve responsive tasarım
- Sabit navbar yapısı
- Ana sayfa görsel slider alanı
- Hizmetler bölümü
- Hizmet detay modal yapısı
- Hakkımızda bölümü
- WhatsApp iletişim butonu
- İletişim formu
- Form bilgilerinin veritabanına kaydedilmesi
- Form bilgilerinin e-posta olarak gönderilmesi
- SQLite tabanlı gömülü veritabanı dosyası
- `.env` dosyası ile e-posta ayarlarının yönetilmesi
- Node.js tabanlı backend yapısı

---

## Klasör Yapısı

```text
Nİ.DEKORASYON
│
├── assets
│   ├── images
│   │   ├── boyalar.png
│   │   ├── hero-bg-painter-2.jpg
│   │   ├── hero-bg-painter-3.jpg
│   │   ├── hero-bg-painter-4.webp
│   │   ├── logo.png
│   │   └── ni_dekorasyon_logo_1770725699421.svg
│   │
│   └── screenshots
│       ├── ana-sayfa.png
│       ├── iletisim.png
│       └── erd-diyagrami.png
│
├── css
│   └── style.css
│
├── database
│   └── ni_dekorasyon.sqlite
│
├── js
│   └── script.js
│
├── .env
├── .gitignore
├── index.html
├── iletisim.html
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

---

## Sayfalar

Bu bölümde projeye ait temel sayfaların ekran görüntüleri yer almaktadır.

## Canlı Demo

Projeyi canlı olarak görüntülemek için aşağıdaki bağlantıyı kullanabilirsiniz:

[Projeyi Görüntüle](https://alptugd.github.io/NI.Dekorasyon/)

### Ana Sayfa

Ana sayfada firma logosu, sabit navbar, arka plan görsel sliderı, hizmetler bölümü ve hakkımızda alanı bulunmaktadır.

![Ana Sayfa](assets/screenshots/ana-sayfa.png)

---

### İletişim Sayfası

İletişim sayfasında kullanıcıdan ad, telefon, e-posta, konum ve mesaj bilgileri alınmaktadır.

Gönderilen bilgiler SQLite veritabanına kaydedilir ve Nodemailer ile belirlenen e-posta adresine gönderilir.

![İletişim Sayfası](assets/screenshots/iletisim.png)

---

## Veritabanı Yapısı

Projede SQLite mantığında çalışan `sql.js` kullanılmıştır.

Veritabanı dosyası proje içerisinde `database` klasörü altında tutulmaktadır.

```text
database/ni_dekorasyon.sqlite
```

İletişim formundan gelen kullanıcı mesajları `contact_messages` tablosunda saklanmaktadır.

### Tablo: `contact_messages`

```sql
CREATE TABLE IF NOT EXISTS contact_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    fullname TEXT NOT NULL,
    phone TEXT,
    email TEXT NOT NULL,
    location TEXT,
    message TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
```

### Tablo Alanları

| Alan Adı | Veri Tipi | Zorunlu Mu? | Açıklama |
|---|---|---|---|
| `id` | INTEGER | Evet | Her mesaj için otomatik artan benzersiz ID değeridir. Primary Key olarak kullanılır. |
| `fullname` | TEXT | Evet | İletişim formunu dolduran kullanıcının ad bilgisidir. |
| `phone` | TEXT | Hayır | Kullanıcının telefon numarası bilgisidir. Boş bırakılabilir. |
| `email` | TEXT | Evet | Kullanıcının e-posta adresidir. Formda zorunlu alandır. |
| `location` | TEXT | Hayır | Kullanıcının konum bilgisidir. Boş bırakılabilir. |
| `message` | TEXT | Evet | Kullanıcının iletişim formuna yazdığı mesaj içeriğidir. |
| `created_at` | TEXT | Otomatik | Mesajın sisteme kaydedildiği tarih ve saat bilgisidir. Varsayılan olarak `CURRENT_TIMESTAMP` değeri atanır. |

---

## ER Diyagramı

Aşağıdaki ER diyagramı, projedeki iletişim formu, SQLite veritabanı kaydı ve e-posta gönderim sürecini göstermektedir.

![ER Diyagramı](assets/screenshots/erd-diyagrami.png)

### ER Diyagramı Açıklaması

Bu diyagramda ziyaretçi, iletişim formu üzerinden mesaj gönderir. Gönderilen mesaj bilgileri `contact_messages` tablosunda saklanır. Aynı mesaj bilgileri e-posta bildirimi olarak belirlenen alıcıya gönderilir.

Temel akış şu şekildedir:

```text
Ziyaretçi
↓
İletişim Formu
↓
İletişim Mesajı
↓
SQLite Veritabanı
↓
E-posta Bildirimi
```

---

## Kurulum

Projeyi çalıştırmak için bilgisayarda Node.js kurulu olmalıdır.

Öncelikle proje klasörüne girilir:

```powershell
cd "Nİ.DEKORASYON"
```

Gerekli paketler yüklenir:

```powershell
npm install
```

Proje başlatılır:

```powershell
npm start
```

Sunucu başarılı şekilde çalıştığında terminalde şu çıktı görülür:

```text
Nİ Dekorasyon sunucusu çalışıyor: http://localhost:3000
```

---

## Projeyi Açma

Ana sayfa:

```text
http://localhost:3000
```

İletişim sayfası:

```text
http://localhost:3000/iletisim.html
```

Kaydedilen mesajları görüntüleme:

```text
http://localhost:3000/api/messages
```

E-posta gönderimini test etme:

```text
http://localhost:3000/api/test-mail
```

---

## `.env` Dosyası

E-posta gönderimi için proje ana dizininde `.env` dosyası bulunmalıdır.

Bu dosya, e-posta kullanıcı bilgilerini ve uygulama şifresini saklar.

Örnek `.env` yapısı:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=ornekmail@gmail.com
SMTP_PASS=GOOGLE_UYGULAMA_SIFRESI
CONTACT_RECEIVER_EMAIL=ornekmail@gmail.com
```

---

## API Uç Noktaları

### `POST /api/contact`

İletişim formundan gelen bilgileri veritabanına kaydeder ve e-posta olarak gönderir.

Örnek gönderilen veri:

```json
{
  "fullname": "Örnek Kullanıcı",
  "phone": "0555 555 55 55",
  "email": "ornek@example.com",
  "location": "Zonguldak",
  "message": "Web sitesi üzerinden iletişim mesajı gönderildi."
}
```

Başarılı cevap:

```json
{
  "success": true,
  "message": "Mesajınız kaydedildi ve e-posta olarak gönderildi."
}
```

---

### `GET /api/messages`

Veritabanına kaydedilen tüm iletişim mesajlarını JSON formatında listeler.

---

### `GET /api/test-mail`

SMTP ayarlarının doğru çalışıp çalışmadığını test etmek için kullanılır.

Başarılı cevap:

```json
{
  "success": true,
  "message": "Test maili başarıyla gönderildi."
}
```

---

## İletişim Formu Çalışma Mantığı

İletişim formunun çalışma süreci aşağıdaki gibidir:

```text
Kullanıcı iletişim formunu doldurur
↓
script.js form verilerini alır
↓
server.js içindeki /api/contact adresine gönderir
↓
Mesaj SQLite veritabanına kaydedilir
↓
Nodemailer ile belirlenen e-posta adresine gönderilir
```

---

## Geliştirici Notları

Bu proje başlangıç seviyesinde bir firma tanıtım sitesi olarak hazırlanmıştır.

İlerleyen aşamalarda projeye şu özellikler eklenebilir:

- Admin paneli
- Mesaj silme işlemi
- Mesajları tablo halinde görüntüleme
- Hizmet ekleme ve güncelleme paneli
- Görsel yönetim paneli
- Kullanıcı giriş sistemi
- Daha gelişmiş form doğrulama kontrolleri

---
## Projeyi Hazırlayanlar

| Ad Soyad |
|---|
| Furkan Mehmet Salgın |
| Ekrem Ali Yıldırım |
| Alptuğ Dursun |

## Lisans

Bu proje eğitim ve geliştirme amacıyla hazırlanmıştır.
