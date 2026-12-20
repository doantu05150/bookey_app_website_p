# Bookey – Landing page

Trang giới thiệu Bookey: trang chủ, bảng giá, điều khoản sử dụng (`/terms`) và chính sách bảo mật (`/privacy`). Nuxt 4 có SSR, `@nuxtjs/i18n`: tiếng Anh ở `/`, tiếng Việt ở `/vi`. Chạy bằng yarn.

## Chạy

```bash
yarn install
yarn dev --port 3002
```

| Biến | Mặc định | Dùng cho |
|---|---|---|
| `NUXT_PUBLIC_ADMIN_URL` | `http://localhost:3001` | Nút "Sign up" và "Try it free" mở `<url>/sign-up` |
| `NUXT_PUBLIC_CONTACT_EMAIL` | `hello@bookeyapp.com` | Email ở chân trang, điều khoản và chính sách bảo mật |
| `NUXT_PUBLIC_I18N_BASE_URL` | (trống) | Địa chỉ đầy đủ cho thẻ canonical và hreflang |

## Kiểm tra

```bash
yarn lint
yarn typecheck
yarn build
```

## Điều khoản và chính sách bảo mật

Nội dung cả hai ngôn ngữ nằm trong `app/utils/legal.ts`. Văn bản mô tả đúng những gì hệ thống đang làm: dữ liệu nào được lưu, máy chủ đặt ở Singapore, dùng Sentry để theo dõi lỗi, backup giữ 14 ngày. Khi thêm dữ liệu mới hoặc thêm nhà cung cấp mới (email, SMS, Zalo), cập nhật văn bản và ngày cập nhật. Web đặt lịch và admin trỏ link tới hai trang này.

## Chạy ở production

`Dockerfile` build ra server Nitro (`node .output/server/index.mjs`) chạy bằng user không phải root, và có `GET /healthz` để kiểm tra. Cách deploy xem `deploy/README.md` ở repo chính.
