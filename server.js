/* =========================================================
   MODÜLLER
   ========================================================= */

// .env dosyasındaki gizli bilgileri okumak için kullanılır
require("dotenv").config();

// Express, projeyi localhost üzerinde çalıştırmak için kullanılır
const express = require("express");

// Dosya yollarını düzenlemek için path modülü kullanılır
const path = require("path");

// Dosya okuma ve yazma işlemleri için fs modülü kullanılır
const fs = require("fs");

// sql.js, SQLite mantığında çalışan gömülü veritabanı sağlar
const initSqlJs = require("sql.js");

// Nodemailer, iletişim formundaki bilgileri e-posta olarak göndermek için kullanılır
const nodemailer = require("nodemailer");

/* =========================================================
   SUNUCU AYARLARI
   ========================================================= */

// Express uygulaması oluşturulur
const app = express();

// Sunucunun çalışacağı port numarası
const PORT = 3000;

// JSON formatındaki verileri okumak için kullanılır
app.use(express.json());

// Form verilerini okumak için kullanılır
app.use(express.urlencoded({ extended: true }));

// Projedeki HTML, CSS, JS ve görsel dosyalarını yayınlar
app.use(express.static(__dirname));

/* =========================================================
   E-POSTA AYARLARI
   ========================================================= */

// .env içindeki SMTP bilgileri ile e-posta gönderici oluşturulur
const mailTransporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

/* =========================================================
   VERİTABANI YOLLARI
   ========================================================= */

// database klasörünün yolu
const databaseFolder = path.join(__dirname, "database");

// SQLite dosyasının yolu
const databasePath = path.join(databaseFolder, "ni_dekorasyon.sqlite");

// Veritabanı değişkeni
let db;

/* =========================================================
   VERİTABANINI DOSYAYA KAYDETME
   ========================================================= */

// Bellekteki veritabanını fiziksel .sqlite dosyasına kaydeder
function saveDatabase() {
  // Veritabanı dışa aktarılır
  const data = db.export();

  // Veriler buffer formatına dönüştürülür
  const buffer = Buffer.from(data);

  // Veritabanı dosyasına yazılır
  fs.writeFileSync(databasePath, buffer);
}

/* =========================================================
   HTML GÜVENLİK FONKSİYONU
   ========================================================= */

// Mail içeriğine yazılacak metinlerde temel HTML karakterlerini temizler
function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

/* =========================================================
   VERİTABANI VE SUNUCU BAŞLATMA
   ========================================================= */

async function startServer() {
  // database klasörü yoksa oluşturulur
  if (!fs.existsSync(databaseFolder)) {
    fs.mkdirSync(databaseFolder);
  }

  // sql.js başlatılır
  const SQL = await initSqlJs({
    // sql.js wasm dosyasının yolu belirtilir
    locateFile: (file) => {
      return path.join(__dirname, "node_modules", "sql.js", "dist", file);
    },
  });

  // Daha önce veritabanı oluşmuşsa dosyadan okunur
  if (fs.existsSync(databasePath)) {
    const fileBuffer = fs.readFileSync(databasePath);
    db = new SQL.Database(fileBuffer);
  } else {
    // Veritabanı yoksa yeni veritabanı oluşturulur
    db = new SQL.Database();
  }

  // İletişim mesajları tablosu yoksa oluşturulur
  db.run(`
    CREATE TABLE IF NOT EXISTS contact_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      fullname TEXT NOT NULL,
      phone TEXT,
      email TEXT NOT NULL,
      location TEXT,
      message TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Tablo oluşturulduktan sonra veritabanı dosyaya kaydedilir
  saveDatabase();

  /* =========================================================
     SAYFA YÖNLENDİRMELERİ
     ========================================================= */

  // Ana sayfa isteğinde index.html gösterilir
  app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
  });

  /* =========================================================
     TEST E-POSTA GÖNDERME API
     ========================================================= */

  // Mail ayarlarının doğru çalışıp çalışmadığını test eder
  app.get("/api/test-mail", async (req, res) => {
    try {
      // Test maili gönderilir
      await mailTransporter.sendMail({
        from: `"Nİ Dekorasyon Test" <${process.env.SMTP_USER}>`,
        to: process.env.CONTACT_RECEIVER_EMAIL,
        subject: "Nİ Dekorasyon Test Maili",
        text: "Bu mail, Nİ Dekorasyon iletişim formu mail ayarlarını test etmek için gönderilmiştir.",
      });

      // Başarılı cevap döndürülür
      res.json({
        success: true,
        message: "Test maili başarıyla gönderildi.",
      });
    } catch (error) {
      // Hata terminale yazdırılır
      console.error("Test mail gönderme hatası:", error);

      // Hata cevabı döndürülür
      res.status(500).json({
        success: false,
        message: "Test maili gönderilemedi.",
        error: error.message,
      });
    }
  });

  /* =========================================================
     İLETİŞİM FORMU KAYIT VE E-POSTA API
     ========================================================= */

  // İletişim formundan gelen verileri veritabanına kaydeder ve mail gönderir
  app.post("/api/contact", async (req, res) => {
    // Formdan gelen veriler alınır
    const { fullname, phone, email, location, message } = req.body;

    // Zorunlu alan kontrolü
    if (!fullname || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Lütfen ad, e-posta ve mesaj alanlarını doldurunuz.",
      });
    }

    try {
      /* ---------------------------------------------------------
         1. VERİTABANINA KAYDETME
         --------------------------------------------------------- */

      // Veri ekleme sorgusu hazırlanır
      const statement = db.prepare(`
        INSERT INTO contact_messages
        (fullname, phone, email, location, message)
        VALUES (?, ?, ?, ?, ?);
      `);

      // Form verileri sorguya bağlanır
      statement.bind([
        fullname,
        phone || "",
        email,
        location || "",
        message,
      ]);

      // Sorgu çalıştırılır
      statement.step();

      // Sorgu temizlenir
      statement.free();

      // Yeni kayıt dosyaya kaydedilir
      saveDatabase();

      /* ---------------------------------------------------------
         2. E-POSTA GÖNDERME
         --------------------------------------------------------- */

      // Mail içeriği hazırlanır
      const mailOptions = {
        from: `"Nİ Dekorasyon İletişim Formu" <${process.env.SMTP_USER}>`,
        to: process.env.CONTACT_RECEIVER_EMAIL,
        replyTo: email,
        subject: "Yeni İletişim Formu Mesajı",
        html: `
          <h2>Yeni İletişim Mesajı</h2>
          <p><strong>Ad:</strong> ${escapeHtml(fullname)}</p>
          <p><strong>Telefon:</strong> ${escapeHtml(phone || "Belirtilmedi")}</p>
          <p><strong>E-posta:</strong> ${escapeHtml(email)}</p>
          <p><strong>Konum:</strong> ${escapeHtml(location || "Belirtilmedi")}</p>
          <p><strong>Mesaj:</strong></p>
          <p>${escapeHtml(message)}</p>
        `,
      };

      // Mail gönderilir
      await mailTransporter.sendMail(mailOptions);

      // Başarılı cevap gönderilir
      res.json({
        success: true,
        message: "Mesajınız kaydedildi ve e-posta olarak gönderildi.",
      });
    } catch (error) {
      // Hata terminale yazdırılır
      console.error("Kayıt veya e-posta gönderme hatası:", error);

      // Hata cevabı gönderilir
      res.status(500).json({
        success: false,
        message: "Mesaj kaydedilirken veya e-posta gönderilirken hata oluştu.",
        error: error.message,
      });
    }
  });

  /* =========================================================
     MESAJLARI LİSTELEME API
     ========================================================= */

  // Kaydedilen mesajları JSON olarak listeler
  app.get("/api/messages", (req, res) => {
    try {
      // Mesajlar sondan başa doğru çekilir
      const result = db.exec(`
        SELECT
          id,
          fullname,
          phone,
          email,
          location,
          message,
          created_at
        FROM contact_messages
        ORDER BY id DESC;
      `);

      // Kayıt yoksa boş dizi döndürülür
      if (result.length === 0) {
        return res.json([]);
      }

      // Kolon adları alınır
      const columns = result[0].columns;

      // Satır değerleri alınır
      const values = result[0].values;

      // SQLite sonucu JSON formatına çevrilir
      const messages = values.map((row) => {
        const item = {};

        columns.forEach((column, index) => {
          item[column] = row[index];
        });

        return item;
      });

      // Mesajlar gönderilir
      res.json(messages);
    } catch (error) {
      // Hata terminale yazdırılır
      console.error("Mesaj listeleme hatası:", error);

      // Hata cevabı gönderilir
      res.status(500).json({
        success: false,
        message: "Mesajlar listelenirken hata oluştu.",
      });
    }
  });

  /* =========================================================
     SUNUCUYU BAŞLATMA
     ========================================================= */

  // Sunucu başlatılır
  app.listen(PORT, () => {
    console.log(`Nİ Dekorasyon sunucusu çalışıyor: http://localhost:${PORT}`);
  });
}

// Sunucu ve veritabanı başlatılır
startServer();