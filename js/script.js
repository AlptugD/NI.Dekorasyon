/* =========================================================
   HİZMET MODALI İŞLEMLERİ
   ========================================================= */

/* Hizmet kartına tıklanınca detay modalını açar */
function openService(type) {
  // Modal alanı seçilir
  const modal = document.getElementById("serviceModal");

  // Modal başlığı seçilir
  const title = document.getElementById("serviceTitle");

  // Galeri alanı seçilir
  const gallery = document.getElementById("serviceGallery");

  // Eğer bu elemanlar sayfada yoksa işlem yapılmaz
  if (!modal || !title || !gallery) return;

  // Eski galeri içeriği temizlenir
  gallery.innerHTML = "";

  // Modal görünür yapılır
  modal.style.display = "flex";

  // Hizmete göre kullanılacak görseller tutulur
  let images = [];

  // İç cephe boyama için başlık ve görseller
  if (type === "ic") {
    title.innerText = "İç Cephe Boyama";

    images = [
      "assets/images/hero-bg-painter-3.jpg",
      "assets/images/ic-cephe-boyalari_6d1df.jpg",
      "assets/images/istanbul-boya-badana-boya-ustalari-ve-fiyatlar-26dVKcGx-1.jpeg",
      "assets/images/images.jpg",
    ];
  }

  // Dış cephe boyama için başlık ve görseller
  if (type === "dis") {
    title.innerText = "Dış Cephe Boyama";

    images = [
      "assets/images/dis1.jpg",
      "assets/images/dis2.jpg",
      "assets/images/dis3.jpg",
    ];
  }

  // Kartonpiyer ve alçı için başlık ve görseller
  if (type === "karton") {
    title.innerText = "Kartonpiyer & Alçı";

    images = ["assets/images/karton1.jpg", "assets/images/karton2.jpg"];
  }

  // Görseller galeri alanına eklenir
  images.forEach((src) => {
    const img = document.createElement("img");

    // Görsel yolu atanır
    img.src = src;

    // Görsel için alternatif açıklama eklenir
    img.alt = title.innerText;

    // Tıklandığında tam ekran büyütme fonksiyonunu çağırır
    img.onclick = function() {
      openImageZoom(this.src);
    };

    // Görsel galeriye eklenir
    gallery.appendChild(img);
  });
}

/* Hizmet modalını kapatır */
function closeService() {
  // Modal seçilir
  const modal = document.getElementById("serviceModal");

  // Modal varsa kapatılır
  if (modal) {
    modal.style.display = "none";
  }
}

/* Tam ekran görsel modalını açar */
function openImageZoom(src) {
  const modal = document.getElementById("imageZoomModal");
  const zoomedImg = document.getElementById("zoomedImage");
  if (modal && zoomedImg) {
    zoomedImg.src = src;
    modal.style.display = "flex";
  }
}

/* Tam ekran görsel modalını kapatır */
function closeImageZoom() {
  const modal = document.getElementById("imageZoomModal");
  if (modal) {
    modal.style.display = "none";
  }
}

/* Hizmet galerisini sağa veya sola kaydırır */
function slideGallery(direction) {
  // Galeri alanı seçilir
  const gallery = document.getElementById("serviceGallery");

  // Galeri varsa sağa veya sola kaydırılır
  if (gallery) {
    gallery.scrollLeft += direction * 300;
  }
}

/* =========================================================
   MOBİL MENÜ İŞLEMLERİ
   ========================================================= */

/* Hamburger menüyü açıp kapatır */
function toggleMenu() {
  // Navbar seçilir
  const nav = document.getElementById("navbar");

  // Hamburger buton seçilir
  const hamburger = document.querySelector(".hamburger");

  // Navbar veya hamburger yoksa işlem yapılmaz
  if (!nav || !hamburger) return;

  // Navbar active class alır veya kaldırır
  nav.classList.toggle("active");

  // Hamburger active class alır veya kaldırır
  hamburger.classList.toggle("active");
}

/* =========================================================
   SAYFA YÜKLENDİKTEN SONRA ÇALIŞACAK İŞLEMLER
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  /* ---------------------------------------------------------
     HERO SLIDER
     --------------------------------------------------------- */

  // Aktif slider sırası
  let currentSlide = 0;

  // Tüm slider görselleri seçilir
  const slides = document.querySelectorAll(".hero-slide");

  // Bir sonraki slayda geçiş yapan fonksiyon
  function nextSlide() {
    // Eğer slayt yoksa işlem yapılmaz
    if (slides.length === 0) return;

    // Mevcut aktif slayttan active class kaldırılır
    slides[currentSlide].classList.remove("active");

    // Sıradaki slayt hesaplanır
    currentSlide = (currentSlide + 1) % slides.length;

    // Yeni slayta active class eklenir
    slides[currentSlide].classList.add("active");
  }

  // Slayt varsa 4 saniyede bir değiştirilir
  if (slides.length > 0) {
    setInterval(nextSlide, 4000);
  }

  /* ---------------------------------------------------------
     SCROLL ANİMASYONLARI
     --------------------------------------------------------- */

  // Fade-in animasyonuna sahip alanlar seçilir
  const sections = document.querySelectorAll(".fade-in-section");

  // Eğer animasyonlu bölüm varsa observer çalıştırılır
  if (sections.length > 0) {
    // Scroll animasyonu için gözlem ayarları
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
    };

    // Eleman ekranda görününce is-visible class eklenir
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        // Eleman görünür hale geldiyse
        if (entry.isIntersecting) {
          // Görünür class eklenir
          entry.target.classList.add("is-visible");

          // Animasyon bir kez çalışsın diye gözlemden çıkarılır
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Her animasyonlu alan gözleme alınır
    sections.forEach((section) => {
      observer.observe(section);
    });
  }

  /* ---------------------------------------------------------
     HİZMET MODALINI DIŞARI TIKLAYINCA KAPATMA
     --------------------------------------------------------- */

  // Hizmet modalı seçilir
  const serviceModal = document.getElementById("serviceModal");

  // Modal varsa dış alana tıklanınca kapatma işlemi eklenir
  if (serviceModal) {
    serviceModal.addEventListener("click", function (event) {
      // Sadece modalın dış koyu alanına tıklanınca kapanır
      if (event.target === serviceModal) {
        closeService();
      }
    });
  }

  /* ---------------------------------------------------------
     İLETİŞİM FORMUNU VERİTABANINA KAYDETME VE MAIL GÖNDERME
     --------------------------------------------------------- */

  // İletişim formu seçilir
  const contactForm = document.getElementById("contactForm");

  // Form mesaj alanı seçilir
  const contactMessage = document.getElementById("contactMessage");

  // Eğer bu sayfada iletişim formu yoksa işlem yapılmaz
  if (!contactForm) return;

  // Form gönderildiğinde çalışır
  contactForm.addEventListener("submit", async function (event) {
    // Sayfanın yenilenmesini engeller
    event.preventDefault();

    // Form alanları seçilir
    const fullnameInput = contactForm.querySelector('input[name="fullname"]');
    const phoneInput = contactForm.querySelector('input[name="phone"]');
    const emailInput = contactForm.querySelector('input[name="email"]');
    const locationInput = contactForm.querySelector('input[name="location"]');
    const messageInput = contactForm.querySelector('textarea[name="message"]');

    // Input değerleri alınır
    const fullname = fullnameInput.value.trim();
    const phone = phoneInput.value.trim();
    const email = emailInput.value.trim();
    const location = locationInput.value.trim();
    const message = messageInput.value.trim();

    // Zorunlu alanlar kontrol edilir
    if (!fullname || !email || !message) {
      contactMessage.style.color = "#ffdddd";
      contactMessage.textContent =
        "Lütfen ad, e-posta ve mesaj alanlarını doldurunuz.";
      return;
    }

    try {
      // Form verileri Node.js backend tarafına gönderilir
      const response = await fetch("/api/contact", {
        method: "POST",

        // Gönderilen verinin JSON olduğunu belirtir
        headers: {
          "Content-Type": "application/json",
        },

        // Form verileri JSON formatına çevrilir
        body: JSON.stringify({
          fullname,
          phone,
          email,
          location,
          message,
        }),
      });

      // Backend tarafından gelen cevap JSON olarak alınır
      const result = await response.json();

      // İşlem başarılıysa
      if (result.success) {
        contactMessage.style.color = "#d4ffd4";
        contactMessage.textContent = result.message;

        // Form temizlenir
        contactForm.reset();
      } else {
        // Backend hata mesajı döndürürse
        contactMessage.style.color = "#ffdddd";
        contactMessage.textContent = result.message;
      }
    } catch (error) {
      // Sunucuya ulaşılamazsa hata mesajı gösterilir
      contactMessage.style.color = "#ffdddd";
      contactMessage.textContent =
        "Sunucu bağlantı hatası. Projeyi npm start ile çalıştırdığından emin ol.";
    }
  });
});