/*
  Yıl kartı (tarot year card). /yil-karti hesaplayıcı; her kartın yıl anlamı /tema-karti/<kart>#yil-karti bölümünde.
  Yöntem (Mary K. Greer, Tarot for Your Self): doğum ayı + doğum günü + içinde bulunulan yıl tam sayı olarak
  toplanır, sonuç 22'den büyükse rakamları toplanır; 22 = Joker. Örnek: 15 Mart, 2027: 3 + 15 + 2027 = 2045,
  2+0+4+5 = 11, Adalet.
*/
import { KARTLAR } from '@/lib/temaKarti'

export const YIL_METNI: Record<number, string> = {
  0: 'Joker yılı bir sıfırlama yılı. Yeni bir şehre, yeni bir işe, yeni bir hobiye ya da yeni bir ilişkiye adım atmak için uygun bir dönem. Her şeyi önceden planlamaya çalışmak yerine merakını takip et; bu yıl en güzel sürprizler, "neden olmasın" dediğin anlardan gelebilir.',
  1: 'Büyücü yılı harekete geçme yılı. Yıllardır kafanda dönen fikri hayata geçirmek, bir projeye başlamak ya da kendini yeni bir alanda göstermek için güçlü bir dönem. Elindeki imkânlar sandığından fazla; yeter ki odağını dağıtma.',
  2: 'Azize yılı içe dönme ve sezgilerini dinleme yılı. Büyük hamlelerden çok sessiz farkındalıkların yılı olabilir. Okumak, öğrenmek, rüyalarına ve iç sesine kulak vermek sana iyi gelir; acele etmeden gözlemlemek doğru kararları getirir.',
  3: 'İmparatoriçe yılı bereket ve büyüme yılı. Yaratıcı işler, ev ve yuva, ilişkiler ve kendine bakım ön plana çıkar. Ektiğin tohumların filizlendiğini görebileceğin, hayatın güzelliklerini daha çok fark edeceğin bir dönem.',
  4: 'İmparator yılı düzen kurma yılı. Kariyer, para, ev ya da günlük rutin; hayatının bir alanına sağlam bir zemin oturtmak için uygun bir dönem. Sorumluluk almak ve planlı ilerlemek bu yıl karşılığını verir.',
  5: 'Aziz yılı öğrenme ve değerlerle buluşma yılı. Bir eğitime başlamak, bir ustadan öğrenmek, aileyle bağları güçlendirmek ya da hayatını resmîleştirecek adımlar atmak bu yılın temaları arasında olabilir.',
  6: 'Aşıklar yılı önemli seçimlerin yılı. İlişkiler ön planda: yeni bir aşk, var olan bir bağı derinleştirmek ya da kalbinle aklının uyuştuğu bir karar. Bu yıl ne istediğini netleştirip onu seçme cesareti göstermen bekleniyor.',
  7: 'Araba yılı ilerleme ve hedeflere koşma yılı. Bir hedefe kilitlenip yol almak, rekabet etmek, belki de taşınmak ya da seyahat etmek gündemde olabilir. Kararlılığın engelleri aşmana yeter.',
  8: 'Güç yılı içsel gücünü keşfetme yılı. Sabır ve şefkat bu yılın anahtarları. Zorlu bir durumu kaba kuvvetle değil, sakinlik ve kararlılıkla yönetebileceğini göreceksin. Kendine güvenin artar.',
  9: 'Ermiş yılı iç yolculuk yılı. Kalabalıktan biraz uzaklaşıp ne istediğini düşünmek, bir döngüyü değerlendirmek ve bilgelik biriktirmek için uygun bir dönem. Yalnız kalmak bu yıl bir kayıp değil, bir kazanç.',
  10: 'Kader Çarkı yılı değişim ve fırsat yılı. Beklenmedik kapılar açılabilir, işler hızla yer değiştirebilir. Doğru zamanlamayı yakalamak ve değişime direnmek yerine onunla birlikte dönmek bu yılın sırrı.',
  11: 'Adalet yılı denge ve hesaplaşma yılı. Sözleşmeler, resmî işler, hak ve sorumluluklar gündemde olabilir. Dürüst kararlar ve verdiğin emeğin karşılığını aldığın bir dönem; hayatındaki dengesizlikleri düzeltmek için uygun.',
  12: 'Asılan Adam yılı duraklama ve bakış açısı değiştirme yılı. Her şey istediğin hızda ilerlemeyebilir, ama bu bekleyiş sana yeni bir perspektif kazandırır. Kontrolü biraz bırakmak bu yıl beklenmedik çözümler getirir.',
  13: 'Ölüm yılı dönüşüm yılı. Artık sana hizmet etmeyen bir alışkanlığı, ilişkiyi ya da düzeni geride bırakıp yenisine yer açmak için güçlü bir dönem. Korkutucu görünen değişimler, yılın sonunda seni yenilenmiş hissettirir.',
  14: 'Denge yılı uyum ve iyileşme yılı. Aşırılıklardan uzaklaşıp ortayı bulmak, sağlığına ve iç huzuruna yatırım yapmak için uygun bir dönem. Sabırla, adım adım ilerlediğinde en iyi sonuçları alırsın.',
  15: 'Şeytan yılı tutku ve yüzleşme yılı. Arzuların güçlü, çekimlerin yoğun olabilir. Aynı zamanda seni tutsak eden bir alışkanlık ya da döngüyle yüzleşip zincirlerini gevşetmek için de uygun bir yıl.',
  16: 'Yıkılan Kule yılı sarsılma ve uyanış yılı. Sağlam sandığın bir şey değişebilir; ama bu sarsıntı gerçeği ortaya çıkarır ve daha sağlam bir temel kurmana yol açar. Esnek kalmak bu yılın en büyük gücü.',
  17: 'Yıldız yılı umut ve ilham yılı. Zor bir dönemin ardından iyileşme, yeni hayaller ve iyimserlik gelir. Yaratıcılığın güçlenir, insanlar sana ilham kaynağı olarak bakabilir. Hayallerine doğru küçük ama kararlı adımlar at.',
  18: 'Ay yılı sezgi ve belirsizlik yılı. Her şey net olmayabilir; bu yıl mantıktan çok sezgilerine güvenmen gerekebilir. Rüyalar, sanat ve iç dünya ön plana çıkar. Endişelerine değil, gerçeklere bakmayı unutma.',
  19: 'Güneş yılı neşe ve başarı yılı. Tarotun en parlak kartlarından biri: görünür olmak, kendini ifade etmek, kutlamak ve hayatın tadını çıkarmak için harika bir dönem. Enerjin yüksek, çevren de bunu hissediyor.',
  20: 'Mahkeme yılı uyanış ve yeniden doğuş yılı. Geçmişle yüzleşmek, affetmek ve içindeki çağrıya cevap vermek için uygun bir dönem. Ertelediğin bir karar ya da hayalin bu yıl seni yeniden çağırabilir.',
  21: 'Dünya yılı tamamlanma yılı. Uzun süredir uğraştığın bir döngüyü kapatmak, bir hedefe ulaşmak ve emeklerinin karşılığını görmek için güçlü bir dönem. Seyahatler ve dünyaya açılmak da bu yılın temaları arasında.',
}

export const YILLAR = [2026, 2027, 2028]
export const VARSAYILAN_YIL = 2027

const rakamToplami = (n: number) => String(n).split('').reduce((t, c) => t + Number(c), 0)

/** Greer yöntemi: ay + gün + yıl, sonra 22'ye kadar indirgeme. */
export function yilKartiHesapla(ay: number, gun: number, yil: number) {
  const toplam = ay + gun + yil
  const adimlar = [toplam]
  let n = toplam
  while (n > 22) { n = rakamToplami(n); adimlar.push(n) }
  const no = n === 22 ? 0 : n
  return { toplam, adimlar, kart: KARTLAR[no], metin: YIL_METNI[no] }
}
