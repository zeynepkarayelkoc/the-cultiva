#!/bin/bash
# Vercel "Ignored Build Step" (vercel.json -> ignoreCommand).
# Çıkış 0 = derlemeyi ATLA, 1 = derle.
#
# Neden: commit'lerin yaklaşık üçte biri yalnızca scripts/ (yazı HTML/JSON'ları,
# test üreten betikler), .md notları ya da .sql dosyalarını değiştiriyor. Bunlar
# sitenin koduna girmiyor (yazılar API ile veritabanına yükleniyor), ama her
# deploy hem derleme süresi harcıyor hem sayfa önbelleğini sıfırlayıp Vercel ISR
# yazma kotasını tüketiyordu.
#
# Karşılaştırma son başarılı deploy'a göre (VERCEL_GIT_PREVIOUS_SHA); yoksa bir
# önceki commit'e göre. Git karşılaştıramazsa (sığ klon vb.) güvenli tarafta
# kalıp derler.

ONCEKI="${VERCEL_GIT_PREVIOUS_SHA:-HEAD^}"

git diff --quiet "$ONCEKI" HEAD -- . \
  ':(exclude)scripts' \
  ':(exclude)*.md' \
  ':(exclude)*.sql' \
  ':(exclude)wordpress_posts.json' \
  ':(exclude)fix_content.mjs' \
  ':(exclude)import_posts.mjs' \
  ':(exclude)yedekler' \
  ':(exclude).gitignore'
durum=$?

if [ $durum -eq 0 ]; then
  echo "Yalnızca içerik/not dosyaları değişmiş: derleme atlanıyor."
  exit 0
fi
echo "Kod değişmiş (ya da karşılaştırılamadı): derleniyor."
exit 1
