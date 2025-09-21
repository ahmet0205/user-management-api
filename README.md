# User Management API

Kullanıcı ekleme, silme, güncelleme ve listeleme işlemleri yapabilen basit bir REST API projesi.
Veriler users.json dosyasında saklanır, yani kalıcıdır.

🚀 Özellikler

👥 Tüm kullanıcıları listele (GET /api/users)

🔍 ID’ye göre kullanıcı bul (GET /api/users/:id)

🎯 Yaş filtresi

Belirtilenden büyük olanları getir (GET /api/getUsersOlderThan/:age)

Belirtilene eşit olanları getir (GET /api/getUsersAgeEqual/:age)

➕ Tek/çoklu kullanıcı ekleme (POST /api/users)

✏️ Kullanıcı güncelleme (PUT /api/users/:id)

🗑️ Kullanıcı silme (DELETE /api/users/:id)

📂 Veriler users.json dosyasında tutulur

📦 Kurulum

Bu projeyi klonla:

git clone https://github.com/kullaniciadi/proje-adi.git
cd proje-adi

Bağımlılıkları yükle:

npm install

Sunucuyu başlat:

node server.js

veya otomatik yeniden başlatma için:

npx nodemon server.js

Tarayıcıda aç:

http://localhost:4000/api/users

🛠 Kullanım
Tüm kullanıcıları getir
GET /api/users

ID’ye göre kullanıcı getir
GET /api/users/2

Yeni kullanıcı ekle
POST /api/users
Content-Type: application/json

[
{ "name": "Ali", "age": 25 },
{ "name": "Ayşe", "age": 30 }
]

Kullanıcı güncelle
PUT /api/users/2
Content-Type: application/json

{ "name": "Veli", "age": 40 }

Kullanıcı sil
DELETE /api/users/2

📖 Swagger Dokümantasyonu

Projenin otomatik API dokümantasyonuna buradan ulaşabilirsin:

👉 http://localhost:4000/api-docs

📂 Proje Yapısı
.
├── server.js # API sunucusu
├── users.json # Kullanıcı verileri
├── index.html # Basit frontend arayüzü
├── package.json
└── README.md

⚙️ Teknolojiler

Node.js

Express.js

Swagger (API dokümantasyonu)

JSON (veri depolama)

✨ Katkı

Hata bulursanız issue açabilirsiniz.

Yeni özellikler için pull request gönderebilirsiniz.
