const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");
const fs = require("fs");
const path = require("path");
const app = express();

// Swagger tanımı
const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Mini Fullstack API",
      version: "1.0.0",
    },
  },
  apis: ["./server.js"],
};
const swaggerSpec = swaggerJsdoc(options);
app.use(express.json());
// Hafızadaki kullanıcılar  
const usersFilePath = path.join(__dirname, "users.json");

// Dosya varsa oku, yoksa boş dizi
let users = [];
if (fs.existsSync(usersFilePath)) {
  const fileData = fs.readFileSync(usersFilePath, "utf-8");
  try {
    users = JSON.parse(fileData);
  } catch (err) {
    console.log("users.json okunamadı veya JSON hatalı:", err);
    users = [];
  }
}
//users dizisine ekleme veya silme işlemlerinden sonra dosyayı güncelle
function saveUsersToFile() {
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2)); 
  // null, 2 → JSON'u güzel formatlı yazar
}


/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Tüm kullanıcıları getirir
 *     responses:
 *       200:
 *         description: Kullanıcı listesi
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   name:
 *                     type: string
 *                   age:
 *                     type: integer
 */
app.get("/api/users", (req, res) => res.json(users));
//app.get("/api/getUsersOlderThan/:age", (req, res) =>  console.log("yas="+req.params.age));
app.get("/api/getUsersOlderThan/:age", (req, res) => {
  const age = Number(req.params.age);
  const filteredUsers = users.filter(u => u.age > age);
  res.json(filteredUsers);
});
app.get("/api/getUsersAgeEqual/:age", (req, res) => {
  const age = Number(req.params.age);
  const filteredUsers = users.filter(u => u.age === age);
  res.json(filteredUsers);
});

app.get("/api/getUsersidNumber/:id", (req, res) => {
  const id = Number(req.params.id);
  const filteredUsers = users.filter(u => u.id == id);
  res.json(filteredUsers);
});

/**
 * @swagger
 * /api/users:
 *   post:
 *     summary: Tek veya birden fazla kullanıcı ekler
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: array
 *             items:
 *               type: object
 *               properties:
 *                 name:
 *                   type: string
 *                 age:
 *                   type: integer
 *     responses:
 *       201:
 *         description: Kullanıcılar başarıyla oluşturuldu
 */
app.post("/api/users", (req, res) => {
  const newUsers = req.body;
  if (!Array.isArray(newUsers) || newUsers.length === 0) {
    return res.status(400).json({ error: "Array gönderilmeli" });
  }
  const addedUsers = newUsers.map(u => {
    const id = users.length ? Math.max(...users.map(u => u.id)) + 1 : 1;
    const user = { id, name: u.name, age: Number(u.age) };
    users.push(user);
    saveUsersToFile();//dosyadan okuması için eklendi 
    return user;
    });
  console.log("Yeni kullanıcı(lar) eklendi:", addedUsers);
    res.status(201).json(addedUsers);
});

/**
 * @swagger
 * /api/users/{id}:
 *   delete:
 *     summary: Belirtilen id'ye sahip kullanıcıyı siler
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *     responses:
 *       200:
 *         description: Kullanıcı başarıyla silindi
 *       404:
 *         description: Kullanıcı bulunamadı
 */
app.delete("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return res.status(404).json({ error: "Kullanıcı bulunamadı" });
  const deleted = users.splice(index, 1)[0];
  res.json(deleted);
  saveUsersToFile();
});

// Frontend dosyaları
app.use(express.static(path.join(__dirname, "public")));

// Swagger UI
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const PORT = 4000;
app.listen(PORT, () => console.log(`Server ${PORT} portunda çalışıyor...`));

// Test endpoint
app.get("/api/hello", (req, res) => {
  console.log("Bir istek geldi!");
  res.send("Merhaba Dünya");
});