# Supabase e-posta şablonları (The Cultiva)

Supabase → Authentication → Emails → Templates. Şablonlar ancak **özel SMTP** (ör. Resend) bağlandıktan sonra düzenlenebiliyor.

Gönderen: `The Cultiva <merhaba@thecultiva.com>` (Resend'de thecultiva.com alan adı doğrulanmalı)

---

## Confirm sign up (Kayıt doğrulama)

**Konu:** The Cultiva'ya hoş geldin, e-postanı doğrula

```html
<div style="background:#f5efe6;padding:32px 16px;font-family:Georgia,'Times New Roman',serif;color:#2a1f18">
  <div style="max-width:520px;margin:0 auto;background:#ffffff;border-radius:14px;padding:36px 32px;border:1px solid #e4ddd1">
    <p style="margin:0 0 24px;font-style:italic;font-size:22px;color:#8b2635">The Cultiva</p>
    <h1 style="margin:0 0 16px;font-size:24px;font-weight:normal;line-height:1.3">Aramıza hoş geldin</h1>
    <p style="margin:0 0 16px;font-size:16px;line-height:1.7;font-family:Arial,Helvetica,sans-serif;color:#4a3f36">
      Sanat, yaşam ve seyahat üzerine yazılarımızı ve testlerimizi seninle paylaşmak için sabırsızlanıyoruz.
      Üyeliğini tamamlamak için e-posta adresini doğrulaman yeterli.
    </p>
    <p style="margin:28px 0;text-align:center">
      <a href="{{ .SiteURL }}/auth/callback?token_hash={{ .TokenHash }}&type=email&next=/panel" style="display:inline-block;background:#8b2635;color:#ffffff;text-decoration:none;padding:14px 28px;border-radius:999px;font-family:Arial,Helvetica,sans-serif;font-size:15px">E-postamı doğrula</a>
    </p>
    <p style="margin:0 0 8px;font-size:14px;line-height:1.7;font-family:Arial,Helvetica,sans-serif;color:#7d7264">
      Doğruladıktan sonra test sonuçların profiline kaydedilecek ve bilgi testlerinde şampiyonluk tablosuna girebileceksin.
    </p>
    <p style="margin:24px 0 0;font-size:12px;line-height:1.6;font-family:Arial,Helvetica,sans-serif;color:#a39a8f">
      Bu kaydı sen yapmadıysan bu e-postayı yok sayabilirsin.<br>
      The Cultiva · <a href="https://www.thecultiva.com" style="color:#a39a8f">thecultiva.com</a>
    </p>
  </div>
</div>
```

---

## Reset password (Şifre sıfırlama)

**Konu:** The Cultiva şifreni sıfırla

```html
<div style="background:#f5efe6;padding:32px 16px;font-family:Georgia,'Times New Roman',serif;color:#2a1f18">
  <div style="max-width:520px;margin:0 auto;background:#ffffff;border-radius:14px;padding:36px 32px;border:1px solid #e4ddd1">
    <p style="margin:0 0 24px;font-style:italic;font-size:22px;color:#8b2635">The Cultiva</p>
    <h1 style="margin:0 0 16px;font-size:24px;font-weight:normal">Şifreni sıfırla</h1>
    <p style="margin:0 0 16px;font-size:16px;line-height:1.7;font-family:Arial,Helvetica,sans-serif;color:#4a3f36">
      Hesabın için bir şifre sıfırlama isteği aldık. Yeni şifre belirlemek için aşağıdaki düğmeye bas.
    </p>
    <p style="margin:28px 0;text-align:center">
      <a href="{{ .SiteURL }}/auth/callback?token_hash={{ .TokenHash }}&type=recovery&next=/sifre-yenile" style="display:inline-block;background:#8b2635;color:#ffffff;text-decoration:none;padding:14px 28px;border-radius:999px;font-family:Arial,Helvetica,sans-serif;font-size:15px">Yeni şifre belirle</a>
    </p>
    <p style="margin:24px 0 0;font-size:12px;line-height:1.6;font-family:Arial,Helvetica,sans-serif;color:#a39a8f">
      Bu isteği sen yapmadıysan bu e-postayı yok sayabilirsin, şifren değişmeyecek.<br>
      The Cultiva · <a href="https://www.thecultiva.com" style="color:#a39a8f">thecultiva.com</a>
    </p>
  </div>
</div>
```

---

## Resend + Supabase SMTP kurulumu

1. resend.com'da hesap aç (ücretsiz plan: ayda 3.000, günde 100 e-posta).
2. Domains → Add domain → `thecultiva.com`. Resend'in verdiği DNS kayıtlarını (SPF/DKIM, MX) alan adının DNS'ine ekle (Vercel → Domains → thecultiva.com → DNS Records). Doğrulama birkaç dakika sürer.
3. API Keys → yeni anahtar oluştur (yalnızca "Sending access").
4. Supabase → Authentication → Emails → SMTP Settings → Enable custom SMTP:
   - Sender email: `merhaba@thecultiva.com`
   - Sender name: `The Cultiva`
   - Host: `smtp.resend.com`
   - Port: `465`
   - Username: `resend`
   - Password: Resend API anahtarı (**bunu kullanıcı kendisi girer**)
5. Templates'te yukarıdaki iki şablonu yapıştır.
6. Rate Limits'te e-posta limitini yükselt (varsayılan saatte birkaç e-posta).
