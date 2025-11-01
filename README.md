# Drone Monitoring Panel

ระบบติดตามสถานะและบันทึกอุณหภูมิโดรนแบบเรียลไทม์ ด้วย React + Vite + TypeScript + Tailwind + TanStack Query

## Quick Start

1) ตั้งค่า environment

สร้างไฟล์ `.env` ที่ ./root โปรเจกต์:

```
VITE_API_BASE_URL=https://server-drone-66010474.vercel.app
VITE_DRONE_ID=66010474
```

2) ติดตั้งและรันในโหมดพัฒนา

```
npm install
npm run dev
```

เปิดเบราว์เซอร์ไปที่ `http://localhost:8080`

3) สร้าง production build

```
npm run build
npm run preview
```

## Tech Stack

- React 18 + TypeScript + Vite
- Tailwind CSS (+ tailwindcss-animate)
- TanStack Query (data fetching/caching)
- Axios (HTTP client)

## โครงสร้างโปรเจกต์

```
public/
  favicon.ico                 # ไอคอน

src/
  main.tsx                   # จุดเริ่มต้นของแอป (mount React)
  App.tsx                    # Provider ต่างๆ (QueryClientProvider, Router, Tooltip)
  index.css                  # Tailwind layers + design tokens

  pages/
    Index.tsx                # หน้าแรก รวม Header + Tabs และดึง drone config ด้วย useGetConfig

  components/
    DroneInfoTab.tsx         # แสดงข้อมูลโดรนจาก config
    TemperatureLogTab.tsx    # ฟอร์มบันทึกอุณหภูมิ (POST /logs)
    LogHistoryTab.tsx        # ตาราง/การ์ดประวัติ logs + pagination

    ui/                      # ชุด UI ขั้นพื้นฐานที่ใช้อยู่
      button.tsx
      input.tsx
      toast.tsx
      toaster.tsx
      tooltip.tsx

  api/
    axios.ts                 # axios instance (baseURL/headers/timeout)
    adapters/                # เรียก API แบบ low-level
      logs.adapter.ts        # GET /logs/:droneId?page&perPage, POST /logs
      config.adapter.ts      # GET /configs/:droneId
    operators/               # hooks (TanStack Query)
      logs.operater.ts       # useGetLogs, useCreateLog
      config.operater.ts     # useGetConfig

  types/
    generic.ts               # shared typing สำหรับ useQuery/useMutation options
    logs.type.ts             # TLogsResponse, TLogsQueryParams, TCreateLogPayload
    config.type.ts           # TConfigResponse, TConfigQueryParams

tailwind.config.ts           # คอนฟิก Tailwind + theme tokens
postcss.config.js            # PostCSS plugins
vite.config.ts               # Vite config + alias "@" => ./src
index.html                   # HTML หลัก + ลิงก์ favicon
```

## Flow การทำงาน

- ตั้งค่าโดรนด้วย `VITE_DRONE_ID` ใน `.env` (รหัสนักศึกษา)
- หน้า Index โหลด config ด้วย `useGetConfig({ droneId })` แล้วส่งต่อให้แท็บต่างๆ:
  - DroneInfoTab: แสดงข้อมูล `drone_id`, `drone_name`, `light`, `country`
  - TemperatureLogTab: กรอกอุณหภูมิแล้วเรียก `useCreateLog` (POST /logs) สำเร็จแล้วจะ invalidate cache ของ `getLogs`
  - LogHistoryTab: ใช้ `useGetLogs({ droneId, page, perPage })` ดึงประวัติ logs แบบแบ่งหน้า พร้อมตัวเลขหน้าและปุ่ม Previous/Next (ตรวจหน้าถัดไปด้วยการขอ `perPage+1`)

## API ที่ใช้งาน

- `GET /health` ตรวจสอบระบบ
- `GET /configs/:droneId` ดึงข้อมูลตั้งค่าโดรน
- `GET /logs/:droneId?page&perPage` ดึงลิสต์ logs
- `POST /logs` สร้าง log ใหม่ (body: `drone_id`, `drone_name`, `country`, `celsius`)

หมายเหตุ: `:droneId` ต้องเป็นรหัสนักศึกษา

## แนวทางเพิ่ม endpoints ใหม่

1) สร้าง type ใน `src/types`
2) เขียนฟังก์ชันเรียก API ใน `src/api/adapters/...`
3) ห่อเป็น hook ใน `src/api/operators/...` ด้วย TanStack Query
4) ใช้ hook ใน component/page ตามต้องการ

ตัวอย่าง:

```ts
// adapters/example.adapter.ts
export const getExample = async () => (await axiosInstance.get('/example')).data;

// operators/example.operater.ts
export const useGetExample = (options?: TQueryOptions<MyType[]>) =>
  useQuery({ queryKey: ['getExample'], queryFn: getExample, ...options });
```

## Scripts

- `npm run dev`    รัน dev server ที่พอร์ต 8080
- `npm run build`  บิลด์ production
- `npm run preview` พรีวิว production build
- `npm run lint`   รัน ESLint ตรวจโค้ด

## การตั้งค่าเพิ่มเติม

- Alias `@` ชี้ไปที่ `./src` (ดูใน `vite.config.ts`)
- สไตล์และธีมปรับใน `src/index.css` และ `tailwind.config.ts`
- Axios instance ปรับ header/timeout/baseURL ได้ที่ `src/api/axios.ts`

## หมายเหตุ

- ถ้า API ไม่พบ `droneId` หรือการเชื่อมต่อช้า อาจเห็นข้อความ error/ว่างชั่วคราวได้
- ตรวจสอบให้แน่ใจว่า `.env` ถูกตั้งค่า
