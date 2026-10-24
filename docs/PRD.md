# PRODUCT REQUIREMENTS DOCUMENT
## Washing Wizard Laundry Management SaaS

Aplikasi web manajemen laundry premium untuk admin/pemilik, sekaligus proyek pembelajaran integrasi Google Sign-In (OAuth) dan database cloud (BaaS).

| Key | Value |
| :--- | :--- |
| **Version** | v1.0 - Approved |
| **Date** | 23 Oktober 2026 |
| **Team** | Tim Washing Wizard (Group 1) |
| **Product Owner** | Admin Utama / Pemilik Proyek |
| **Client / Stakeholder** | Pemilik Toko Laundry Mandiri & Tim Pembelajaran Developer |
| **Status** | Approved |

---

## PART 1: PROBLEM, OBJECTIVES & SCOPE

### 1. Problem Statement

#### 1.1 Background & Context
Pemilik bisnis laundry independen seringkali kesulitan melacak status pengerjaan pakaian pelanggan secara akurat karena masih menggunakan nota kertas fisik. Hal ini menyulitkan pemantauan pendapatan harian dan efisiensi kerja karyawan secara real-time. Selain itu, transisi ke sistem digital sering terkendala biaya infrastruktur server yang mahal.

#### 1.2 Problem Statement
Admin/Pemilik laundry tidak dapat melacak status cucian pelanggan dan total pendapatan harian secara akurat karena pencatatan masih berbasis kertas manual, yang mengakibatkan risiko nota hilang, ketidakjelasan antrean pengerjaan, dan salah hitung keuangan bisnis.

#### 1.3 Who is Affected
- **Primary User (Admin/Kasir):** Kesulitan menghitung harga total layanan (terutama add-on ekspres) dan sering salah menuliskan status pengerjaan.
- **Secondary User (Pemilik Bisnis):** Tidak bisa memantau omzet harian secara instan tanpa merekap nota kertas satu per satu di akhir bulan.
- **Stakeholder (Pelanggan):** Merasakan dampak tidak langsung berupa ketidakpastian waktu selesai cucian akibat hilangnya nomor nota atau antrean yang berantakan.

---

### 2. Objectives

#### 2.1 Business Objectives
| # | Objective | Why it matters | Success indicator |
| :-: | :--- | :--- | :--- |
| **1** | Menyediakan platform manajemen operasional laundry berbasis cloud yang siap pakai dalam waktu 1 hari. | Mempercepat digitalisasi UMKM laundry tanpa proses development yang berbulan-bulan. | Sistem dapat diakses live di Vercel dan terkoneksi ke Supabase dalam $< 24$ jam. |
| **2** | Menghilangkan 100% penggunaan nota kertas (*paperless*) pada pencatatan pesanan baru. | Mengurangi biaya operasional pembelian buku nota fisik dan risiko kehilangan data. | Seluruh pesanan baru tercatat digital, rasio penggunaan kertas nota baru mencapai 0%. |
| **3** | Mengamankan data transaksi keuangan dan data pelanggan secara cloud. | Menghindari kehilangan riwayat pembukuan jika komputer kasir rusak. | Data tersimpan aman di infrastruktur PostgreSQL Supabase. |

#### 2.2 User Objectives
| Actor | What they need to accomplish | What stops them today |
| :--- | :--- | :--- |
| **Admin** | Memasukkan pesanan baru dan menghitung harga otomatis secara cepat. | Harus menghitung manual rumus: $(\text{Berat} \times \text{Harga}) + \text{Biaya Ekspres}$. |
| **Pemilik** | Melihat grafik atau kartu ringkasan total omzet laundry hari ini. | Harus menunggu laporan fisik akhir bulan dari kasir toko. |

---

### 3. Success Metrics

| Metric | Baseline (now) | Target (3 months) | How it is measured |
| :--- | :--- | :--- | :--- |
| **Waktu Input Pesanan** | 120 detik per pesanan | $< 20$ detik per pesanan | Session logs pengisian Formulir Tambah Order. |
| **Akurasi Perhitungan Harga** | 95% (ada potensi *human error*) | 100% Akurat | Audit komparasi data berat vs total bayar di database. |
| **Ketersediaan Data Omzet** | Tertunda 30 hari (akhir bulan) | 0 detik (Real-time) | Akses instan pada Kartu Metrik Dashboard Admin. |

---

### 4. Scope

#### 4.1 In Scope & Out of Scope (MVP)
| ✅ IN Scope (MVP) | ❌ OUT of Scope (v1) |
| :--- | :--- |
| Autentikasi Google Sign-In | Kirim pesan WhatsApp otomatis ke pelanggan (saat ini masih manual copas nomor). |
| Dashboard 4 Metrik Omzet & Pesanan | Cetak nota fisik menggunakan printer thermal (sistem 100% paperless). |
| CRUD Katalog Layanan | Manajemen akun multi-cabang (hanya mendukung 1 lokasi toko). |
| Form Order dengan Kalkulator Real-time | Integrasi Payment Gateway (pembayaran tetap cash/manual QRIS). |
| Tabel Status Orders dengan Dropdown Interaktif | Grafik analitik prediktif bulanan (hanya ringkasan hari ini). |

#### 4.2 Assumptions & Constraints
| Type | Description |
| :--- | :--- |
| **Assumption** | Admin dan Pemilik memiliki akun Google aktif untuk proses autentikasi. |
| **Assumption** | Toko laundry memiliki koneksi internet konstan agar aplikasi berbasis cloud dapat berjalan lancar. |
| **Constraint** | **Gaya Desain:** UI Startup Premium & Minimalis (Biru Muda & Putih, rounded, minimalis). |
| **Constraint** | **Framework Frontend:** Next.js (App Router) dipadukan dengan Tailwind CSS, Shadcn UI, dan Lucide Icons. |
| **Constraint** | **Backend-as-a-Service (BaaS):** Supabase PostgreSQL & Supabase Auth dengan Google Provider (OAuth). |
| **Constraint** | **Spesifikasi Responsif:** Responsif penuh untuk layar Desktop dan Mobile browser. |

---

## PART 2: FUNCTIONAL REQUIREMENTS & WORKFLOWS

### 5. Functional Requirements

#### 5.1 FR Table: Admin
| FR ID | Actor | The system shall… | Condition / Trigger | Priority | MoSCoW |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **FR-001** | Admin | Menampilkan tombol login Google OAuth dan membuat baris data baru di tabel `users` jika email belum terdaftar. | Ketika user mengklik "Sign in with Google". | High | Must Have |
| **FR-002** | Admin | Memblokir akses ke halaman Dashboard jika session login Google tidak terdeteksi. | Ketika rute `/dashboard` dibuka tanpa auth. | High | Must Have |
| **FR-003** | Admin | Menampilkan kalkulasi harga instan dengan rumus $(\text{Berat} \times \text{Harga Layanan}) + \text{Ekspres}$ sebelum tombol simpan diklik. | Ketika input berat atau jenis layanan berubah di formulir. | High | Must Have |
| **FR-004** | Admin | Mengubah kolom status di tabel orders cloud database secara instan. | Ketika dropdown status di baris tabel dipilih oleh Admin. | High | Must Have |
| **FR-005** | Admin | Menyaring baris tabel secara real-time tanpa memuat ulang (*reload*) halaman. | Ketika teks diketik di kolom Live Search Nama. | Med | Should Have |

#### 5.2 MoSCoW Reference
- **M (Must Have):** Fitur utama wajib ada. Produk tidak dapat dirilis tanpa ini.
- **S (Should Have):** Bernilai tinggi, sangat diharapkan untuk ada.
- **C (Could Have):** Fitur tambahan jika waktu dan sumber daya mencukupi.
- **W (Won't Have):** Ditunda untuk versi v1 ini.

---

### 6. User Workflows

#### 6.1 Workflow: Alur Hidup Data Pesanan (Order Lifecycle)
- **Actor:** Admin
- **Goal:** Menyelesaikan pencatatan laundry dari pakaian masuk hingga diambil pelanggan.
- **FRs covered:** FR-003, FR-004, FR-005.

##### Ideal Path
1. Admin membuka aplikasi web, melakukan login menggunakan Google Sign-In, dan diarahkan masuk ke Dashboard.
2. Admin membuka Modal "Tambah Order", memasukkan nama pelanggan, nomor WhatsApp, memilih jenis layanan, memasukkan berat (kg), lalu menekan tombol "Simpan".
3. Sistem menghitung total harga secara real-time, memunculkan pesan sukses (Toast), dan memasukkan pesanan ke tabel dengan status awal `Diproses`.
4. Seiring pakaian dikerjakan, Admin mengubah status di tabel secara berkala melalui menu dropdown (`Diproses` $\rightarrow$ `Dicuci` $\rightarrow$ `Disetrika` $\rightarrow$ `Selesai`).
5. Pelanggan datang mengambil pakaian, melakukan pembayaran, lalu Admin memperbarui status akhir menjadi `Diambil`. Siklus berakhir dan metrik omzet di dashboard bertambah otomatis.

##### Decision Points
| Decision Point | YES / Success path | NO / Error path |
| :--- | :--- | :--- |
| **Apakah pelanggan memilih layanan ekspres?** | **YES:** Sistem otomatis menambahkan biaya ekspres per kg ke total harga formulir. | **NO:** Sistem hanya menghitung $\text{Berat} \times \text{Harga Layanan}$. |
| **Apakah Admin memasukkan format No. WA dengan benar?** | **YES:** Data disimpan ke database, sistem menampilkan Toast Sukses. | **NO:** Form menolak disubmit, muncul teks peringatan: *"Format nomor WhatsApp tidak valid!"* |

##### Edge Cases
- **Edge Case 1 (Katalog Kosong):** Jika Admin menghapus semua layanan di katalog, maka dropdown formulir "Tambah Order" akan mendeteksi data kosong. **Solusi Sistem:** Sistem harus mengunci tombol "Simpan Pesanan" dan menampilkan pesan eror: *"Harap buat minimal 1 layanan di Katalog terlebih dahulu!"*
- **Edge Case 2 (Input Angka Minus):** Admin tidak sengaja mengetik berat cucian $-2.5\text{ kg}$ atau $0\text{ kg}$. **Solusi Sistem:** Form validasi Shadcn UI akan menolak input, memberi garis merah, dan memunculkan alert: *"Berat cucian wajib lebih dari 0 kg!"*

---

#### 6.2 Workflow: Autentikasi dan Registrasi Pengguna Baru
- **Actor:** Admin / Pengguna Baru
- **Goal:** Masuk ke dalam sistem aplikasi secara aman menggunakan akun Google.
- **FRs covered:** FR-001, FR-002

##### Ideal Path
1. Pengguna membuka URL utama aplikasi dan melihat Halaman Login.
2. Pengguna mengklik tombol "Sign in with Google".
3. Sistem membuka jendela pop-up persetujuan OAuth Google.
4. Pengguna memilih akun Google yang ingin digunakan.
5. Jendela pop-up menutup, sistem mendeteksi token auth, dan mengarahkan pengguna ke halaman Dashboard.

##### Decision Points
| Decision Point | YES / Success path | NO / Error path |
| :--- | :--- | :--- |
| **Apakah email Google pengguna sudah terdaftar di database?** | **YES:** Sistem langsung mengambil data profil lama dan memberikan akses masuk ke Dashboard. | **NO:** Supabase Auth secara otomatis menangkap data profil (Nama, Email, Avatar) dan menyimpannya sebagai baris data baru di tabel `users`. |
| **Apakah pengguna membatalkan proses pop-up login Google?** | **YES:** Pengguna diarahkan kembali ke layar utama Dashboard jika sudah terautentikasi. | **NO (Membatalkan):** Jendela pop-up menutup sendiri dan halaman web memunculkan notifikasi eror: *"Proses login dibatalkan oleh pengguna."* |

##### Edge Cases
- **Akses Rute Ilegal (Tanpa Login):** Jika seseorang mencoba mengetik langsung URL `/dashboard` atau `/services` di browser tanpa login terlebih dahulu. **Solusi Sistem:** Middleware proteksi rute mendeteksi ketiadaan session aktif, langsung memblokir akses halaman, dan melempar (*redirect*) paksa user kembali ke halaman `/login`.

---

## PART 3: ARCHITECTURE & DATABASE SCHEMA

### 7. Struktur Tabel Database (Supabase / PostgreSQL)

```sql
-- ======================================================================
-- MULTI-TENANT LAUNDRY SAAS - WASHING WIZARD (HARDENED VERSI FINAL)
-- Jalankan SEKALI di Supabase SQL Editor pada project yang masih bersih.
-- Butuh PostgreSQL 15+ (default Supabase).
-- ======================================================================

-- 1. TABEL PUBLIC USERS
CREATE TABLE public.users (
    id         UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email      TEXT,
    full_name  TEXT,
    avatar_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_users_name_len   CHECK (full_name IS NULL OR char_length(full_name) <= 100),
    CONSTRAINT chk_users_avatar     CHECK (avatar_url IS NULL OR (avatar_url ~ '^https://' AND char_length(avatar_url) <= 500))
);

-- 2. TABEL SERVICES (KATALOG LAYANAN)
CREATE TABLE public.services (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id            UUID NOT NULL DEFAULT auth.uid() REFERENCES public.users(id) ON DELETE CASCADE,
    service_name       TEXT NOT NULL,
    price_per_kg       NUMERIC(12,2) NOT NULL,
    express_fee_per_kg NUMERIC(12,2) NOT NULL DEFAULT 0,
    created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_services_price      CHECK (price_per_kg > 0 AND price_per_kg <= 100000000),
    CONSTRAINT chk_services_express    CHECK (express_fee_per_kg >= 0 AND express_fee_per_kg <= 100000000),
    CONSTRAINT chk_services_name       CHECK (char_length(btrim(service_name)) BETWEEN 1 AND 100),
    CONSTRAINT services_id_user_unique UNIQUE (id, user_id)
);

-- 3. TABEL ORDERS (TRANSAKSI PESANAN)
CREATE TABLE public.orders (
    id            BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id       UUID NOT NULL DEFAULT auth.uid() REFERENCES public.users(id) ON DELETE CASCADE,
    customer_name TEXT NOT NULL,
    whatsapp      TEXT NOT NULL,
    service_id    BIGINT,
    weight        NUMERIC(8,2) NOT NULL,
    is_express    BOOLEAN NOT NULL DEFAULT FALSE,
    total_price   NUMERIC(14,2) NOT NULL DEFAULT 0,
    status        TEXT NOT NULL DEFAULT 'Diproses',
    created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT orders_service_fk
        FOREIGN KEY (service_id, user_id)
        REFERENCES public.services (id, user_id)
        ON DELETE SET NULL (service_id),
    CONSTRAINT chk_orders_status   CHECK (status IN ('Diproses','Dicuci','Disetrika','Selesai','Diambil')),
    CONSTRAINT chk_orders_weight   CHECK (weight > 0 AND weight <= 1000),
    CONSTRAINT chk_orders_total    CHECK (total_price >= 0),
    CONSTRAINT chk_orders_name     CHECK (char_length(btrim(customer_name)) BETWEEN 1 AND 100),
    CONSTRAINT chk_orders_whatsapp CHECK (whatsapp ~ '^\+?[0-9]{8,15}$')
);

-- INDEXING
CREATE INDEX idx_services_user_id          ON public.services (user_id);
CREATE INDEX idx_orders_user_created       ON public.orders (user_id, created_at DESC);
CREATE INDEX idx_orders_user_status        ON public.orders (user_id, status);
CREATE INDEX idx_orders_service_fk         ON public.orders (service_id, user_id);

-- ROW LEVEL SECURITY (RLS)
ALTER TABLE public.users    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders   ENABLE ROW LEVEL SECURITY;

CREATE POLICY "users_select_own" ON public.users FOR SELECT TO authenticated USING ((SELECT auth.uid()) = id);
CREATE POLICY "users_update_own" ON public.users FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = id) WITH CHECK ((SELECT auth.uid()) = id);

CREATE POLICY "services_own_all" ON public.services FOR ALL TO authenticated USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY "orders_own_all" ON public.orders FOR ALL TO authenticated USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);

-- GRANT PERMISSIONS (DEFENSE IN DEPTH)
REVOKE ALL ON public.users, public.services, public.orders FROM anon, authenticated;
GRANT SELECT ON public.users TO authenticated;
GRANT UPDATE (full_name, avatar_url) ON public.users TO authenticated;

GRANT SELECT, DELETE ON public.services TO authenticated;
GRANT INSERT (service_name, price_per_kg, express_fee_per_kg) ON public.services TO authenticated;
GRANT UPDATE (service_name, price_per_kg, express_fee_per_kg) ON public.services TO authenticated;

GRANT SELECT, DELETE ON public.orders TO authenticated;
GRANT INSERT (customer_name, whatsapp, service_id, weight, is_express) ON public.orders TO authenticated;
GRANT UPDATE (customer_name, whatsapp, service_id, weight, is_express, status) ON public.orders TO authenticated;

-- FUNCTIONS & TRIGGERS
CREATE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql SET search_path = '' AS $$
BEGIN
    NEW.updated_at := NOW();
    RETURN NEW;
END;
$$;

CREATE TRIGGER trg_users_updated_at    BEFORE UPDATE ON public.users    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_services_updated_at BEFORE UPDATE ON public.services FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_orders_updated_at   BEFORE UPDATE ON public.orders   FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- TENANT QUOTA ENFORCEMENT
CREATE FUNCTION public.enforce_tenant_quota()
RETURNS TRIGGER LANGUAGE plpgsql SET search_path = '' AS $$
DECLARE
    v_count BIGINT;
    v_max   BIGINT := TG_ARGV[0]::BIGINT;
BEGIN
    EXECUTE format('SELECT count(*) FROM %I.%I WHERE user_id = $1', TG_TABLE_SCHEMA, TG_TABLE_NAME)
        INTO v_count USING NEW.user_id;
    IF v_count >= v_max THEN
        RAISE EXCEPTION 'Batas % untuk akun ini tercapai (maks % data)', TG_TABLE_NAME, v_max
            USING ERRCODE = 'check_violation';
    END IF;
    RETURN NEW;
END;
$$;

CREATE TRIGGER trg_services_quota BEFORE INSERT ON public.services FOR EACH ROW EXECUTE FUNCTION public.enforce_tenant_quota(50);
CREATE TRIGGER trg_orders_quota BEFORE INSERT ON public.orders FOR EACH ROW EXECUTE FUNCTION public.enforce_tenant_quota(10000);

-- ORDERS GUARD TRIGGER (CALCULATE PRICE + STATUS RULE)
CREATE FUNCTION public.orders_guard()
RETURNS TRIGGER LANGUAGE plpgsql SET search_path = '' AS $$
DECLARE
    v_steps    TEXT[] := ARRAY['Diproses','Dicuci','Disetrika','Selesai','Diambil'];
    v_price    NUMERIC;
    v_express  NUMERIC;
    v_recalc   BOOLEAN;
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.status := 'Diproses';
        v_recalc := TRUE;
    ELSE
        IF NEW.user_id IS DISTINCT FROM OLD.user_id THEN
            RAISE EXCEPTION 'user_id tidak boleh diubah';
        END IF;
        NEW.created_at := OLD.created_at;
        
        IF NEW.status IS DISTINCT FROM OLD.status
           AND array_position(v_steps, NEW.status) < array_position(v_steps, OLD.status) THEN
            RAISE EXCEPTION 'Status tidak boleh mundur dari % ke %', OLD.status, NEW.status;
        END IF;

        v_recalc := NEW.weight     IS DISTINCT FROM OLD.weight
                 OR NEW.is_express IS DISTINCT FROM OLD.is_express
                 OR (NEW.service_id IS DISTINCT FROM OLD.service_id AND NEW.service_id IS NOT NULL);

        IF v_recalc AND OLD.status IN ('Selesai','Diambil') THEN
            RAISE EXCEPTION 'Order yang sudah selesai tidak boleh diubah berat/layanan/express';
        END IF;
    END IF;

    IF v_recalc THEN
        SELECT s.price_per_kg, s.express_fee_per_kg
          INTO v_price, v_express
          FROM public.services s
         WHERE s.id = NEW.service_id
           AND s.user_id = NEW.user_id;

        IF NOT FOUND THEN
            RAISE EXCEPTION 'Layanan tidak valid';
        END IF;

        NEW.total_price := ROUND(NEW.weight * (v_price + CASE WHEN NEW.is_express THEN v_express ELSE 0 END), 2);
    ELSE
        NEW.total_price := OLD.total_price;
    END IF;

    RETURN NEW;
END;
$$;

CREATE TRIGGER trg_orders_guard BEFORE INSERT OR UPDATE ON public.orders FOR EACH ROW EXECUTE FUNCTION public.orders_guard();

-- AUTOMATIC AUTH USER PROFILE CREATION
CREATE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
    INSERT INTO public.users (id, email, full_name, avatar_url)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NULLIF(left(btrim(NEW.raw_user_meta_data->>'full_name'), 100), ''), 'Owner'),
        CASE
            WHEN NEW.raw_user_meta_data->>'avatar_url' ~ '^https://'
             AND char_length(NEW.raw_user_meta_data->>'avatar_url') <= 500
            THEN NEW.raw_user_meta_data->>'avatar_url'
            ELSE NULL
        END
    )
    ON CONFLICT (id) DO NOTHING;
    RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- EMAIL SYNC TRIGGER
CREATE FUNCTION public.sync_user_email()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
    UPDATE public.users SET email = NEW.email WHERE id = NEW.id;
    RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_email_changed
    AFTER UPDATE OF email ON auth.users
    FOR EACH ROW
    WHEN (OLD.email IS DISTINCT FROM NEW.email)
    EXECUTE FUNCTION public.sync_user_email();

-- REVOKE DIRECT EXECUTION ON INTERNAL FUNCTIONS
REVOKE EXECUTE ON FUNCTION public.handle_new_user()      FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.sync_user_email()      FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.orders_guard()         FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.enforce_tenant_quota() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.set_updated_at()       FROM PUBLIC, anon, authenticated;
```

---

### 8. Revision History

| Version | Date | Author | Changes |
| :--- | :--- | :--- | :--- |
| **v0.1** | 22 Oktober 2026 | Tim Washing Wizard | Draft awal spesifikasi produk. |
| **v1.0** | 23 Oktober 2026 | Product Owner | Versi disetujui. Rebranding ke Washing Wizard, penguatan skema SQL multi-tenant, dan penetapan metrik real-time. |