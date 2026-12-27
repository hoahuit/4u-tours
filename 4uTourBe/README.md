# 4U Retreat Backend API Service — LoopBack 4 (LB4) + MySQL / PostgreSQL

Dự án Backend API chính thức dành cho hệ thống **4U Retreat System**, xây dựng dựa trên Framework **Node.js LoopBack 4 (LB4)** kết hợp **Prisma ORM** kết nối đến **MySQL** (hoặc **PostgreSQL**) (`Database: traveltour4u`).

---

## 🛠️ Hướng Dẫn Cài Đặt & Khởi Chạy

### 1. Cấu Hình Biến Môi Trường (`.env`)
File `.env` nằm tại gốc thư mục `backend-4u`:
```env
PORT=3001
HOST=127.0.0.1
NODE_ENV=development

# MySQL Connection String:
DATABASE_URL="mysql://root:password@127.0.0.1:3306/traveltour4u"

# Fallback Individual DB Config:
DB_CONNECTOR=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=traveltour4u
DB_USER=root
DB_PASSWORD=password
DB_SSL=false
```

### 2. Cài Đặt Dependencies & Sinh Prisma Client
```bash
cd backend-4u
npm install
npx prisma generate
```

### 3. Tạo Bảng & Seed Dữ Liệu Ban Đầu
Tự động đồng bộ toàn bộ bảng vào MySQL và nạp dữ liệu mẫu:
```bash
npx prisma db push
npm run migrate
```

### 4. Biên Dịch & Khởi Chạy Máy Chủ API
```bash
npm run build
npm start
```

---

## 🔄 CẨM NANG ĐỒNG BỘ DATABASE & MIGRATE DỮ LIỆU (QUAN TRỌNG)

### 1. Khi Thêm Field Mới Hoặc Tạo Table Mới
Mỗi khi bạn chỉnh sửa model trong `prisma/schema.prisma` hoặc `src/models/*.model.ts`:
1. **Đẩy thay đổi cấu trúc bảng xuống PostgreSQL:**
   ```bash
   npx prisma db push
   ```
2. **Cập nhật lại Prisma Client & Build TypeScript:**
   ```bash
   npx prisma generate
   npm run build
   ```

---

### 2. Khi Cần Nạp / Làm Mới Dữ Liệu (Seed Data)

* **Nạp dữ liệu mẫu bình thường** (chỉ nạp các bảng đang trống):
  ```bash
  npm run migrate
  ```
* **Xóa sạch toàn bộ DB và nạp lại từ đầu** (Rebuild Clean Database):
  ```bash
  npm run migrate -- --rebuild
  # hoặc
  npm run migrate -- --clean
  ```

---

### 3. Xem & Chỉnh Sửa Trực Quan Database Bằng Giao Diện Web (Prisma Studio)
Chạy lệnh sau trên terminal:
```bash
npx prisma studio
```
👉 Trình duyệt sẽ mở giao diện quản lý bảng tại `http://localhost:5555` giúp bạn xem, thêm, sửa, xóa dữ liệu nhanh như Excel.

---

## 📋 BẢNG TỔNG HỢP CÁC LỆNH THƯỜNG DÙNG

| Mục đích | Lệnh thực thi |
| :--- | :--- |
| **Đồng bộ field/bảng mới xuống PostgreSQL** | `npx prisma db push` |
| **Sinh mã Prisma Client** | `npx prisma generate` |
| **Nạp dữ liệu mẫu (Tours, Menus, Products, Admin)** | `npm run migrate` |
| **Reset sạch dữ liệu & nạp lại từ đầu** | `npm run migrate -- --rebuild` |
| **Biên dịch TypeScript** | `npm run build` |
| **Chạy máy chủ API** | `npm start` |
| **Mở giao diện Web quản lý DB** | `npx prisma studio` |
| **Giải phóng cổng 3001 khi bị chiếm (PowerShell)** | `Get-Process -Id (Get-NetTCPConnection -LocalPort 3001).OwningProcess -ErrorAction SilentlyContinue \| Stop-Process -Force` |

---

## 🔑 THÔNG TIN TÀI KHOẢN QUẢN TRỊ MẶC ĐỊNH

* **Username:** `admin` *(hoặc `admin@4uretreat.vn` / `admin@4utours.com`)*
* **Password:** `123`
* **Role:** `superadmin` (Quản trị viên tối cao)

---

## 🌐 Danh Sách API Endpoints & Giao Diện OpenAPI Explorer (Swagger)

Khi máy chủ khởi chạy thành công tại `http://127.0.0.1:3001`:
* 👉 **OpenAPI Explorer (Swagger UI)**: [http://127.0.0.1:3001/explorer](http://127.0.0.1:3001/explorer)
* 👉 **Health Check Endpoint**: [http://127.0.0.1:3001/ping](http://127.0.0.1:3001/ping)

### 📌 Danh Sách RESTful API Modules:
- **Tours**: `GET /tours`, `GET /tours/{id}`, `GET /tours/slug/{slug}`, `POST /tours`, `PATCH /tours/{id}`, `DELETE /tours/{id}`
- **Products**: `GET /products`, `GET /products/{id}`, `GET /products/slug/{slug}`, `POST /products`, `PATCH /products/{id}`, `DELETE /products/{id}`
- **Bookings**: `GET /bookings`, `POST /bookings`, `PATCH /bookings/{id}`, `DELETE /bookings/{id}`
- **Tour Bookings**: `GET /tour-bookings`, `POST /tour-bookings`, `PATCH /tour-bookings/{id}`, `DELETE /tour-bookings/{id}`
- **Shop Orders**: `GET /shop-orders`, `POST /shop-orders`, `PATCH /shop-orders/{id}`, `DELETE /shop-orders/{id}`
- **Consultations**: `GET /consultations`, `POST /consultations`, `PATCH /consultations/{id}`, `DELETE /consultations/{id}`
- **Custom Tour Requests**: `GET /custom-tour-requests`, `POST /custom-tour-requests`, `PATCH /custom-tour-requests/{id}`, `DELETE /custom-tour-requests/{id}`
- **Menu Categories**: `GET /menu-categories`, `POST /menu-categories`, `PATCH /menu-categories/{id}`, `DELETE /menu-categories/{id}`
- **Blogs**: `GET /blogs`, `POST /blogs`, `PATCH /blogs/{id}`, `DELETE /blogs/{id}`
- **Destinations**: `GET /destinations`, `POST /destinations`, `PATCH /destinations/{id}`, `DELETE /destinations/{id}`
- **FAQs**: `GET /faqs`, `POST /faqs`, `PATCH /faqs/{id}`, `DELETE /faqs/{id}`
- **Partners**: `GET /partners`, `POST /partners`, `PATCH /partners/{id}`, `DELETE /partners/{id}`
- **Promotions**: `GET /promotions`, `POST /promotions`, `PATCH /promotions/{id}`, `DELETE /promotions/{id}`
- **Services**: `GET /services`, `POST /services`, `PATCH /services/{id}`, `DELETE /services/{id}`
- **Team Members**: `GET /team-members`, `POST /team-members`, `PATCH /team-members/{id}`, `DELETE /team-members/{id}`
- **Testimonials**: `GET /testimonials`, `POST /testimonials`, `PATCH /testimonials/{id}`, `DELETE /testimonials/{id}`
- **About**: `GET /about`, `PATCH /about`
- **Settings**: `GET /settings`, `PATCH /settings`
- **Users (Auth/SuperAdmin)**: `POST /auth/login`, `GET /auth/me`, `GET /users`, `POST /users`, `PUT /users/{id}`, `DELETE /users/{id}`
- **Landing Section Templates**: `GET /landing-section-templates`, `POST /landing-section-templates`, `PUT /landing-section-templates/{id}`, `DELETE /landing-section-templates/{id}`
- **File Upload**: `POST /upload`
