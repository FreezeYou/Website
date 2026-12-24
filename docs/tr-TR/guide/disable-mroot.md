# NoRoot Modunu Devre Dışı Bırak
NoRoot modu etkinken `FreezeYou`, Cihaz Sahibi (Device Owner / DPM) veya Profil Sahibi (Profile Owner) iznine sahiptir. NoRoot modunu kullanmayı bırakmak, başka bir moda geçmek veya `FreezeYou` uygulamasını kaldırmak istiyorsanız önce bu izni iptal edin.

::: warning Başlamadan Önce
NoRoot modu iznini iptal etmeden önce `FreezeYou` içindeki tüm dondurulmuş uygulamaların **dondurmasını kaldırdığınızdan** emin olun. Aksi takdirde izin iptal edildikten sonra bu uygulamalar gizli kalmaya devam eder.

Daha sonra `FreezeYou` uygulamasını kaldırıp yeniden yüklemeyi planlıyor ve listelerinizi, ayarlarınızı veya zamanlanmış görevlerinizi korumak istiyorsanız önce `Ayarlar` → `Yedekleme ve geri yükleme` bölümünden yedek alın.
:::

## Cihaz Sahibi (Device Owner / DPM) İznini İptal Etme
1. `FreezeYou` uygulamasını açın ve dondurulmuş tüm uygulamaların dondurmasının kaldırıldığından emin olun.
2. Menüyü açın ve `Ayarlar` → `Tehlikeli Bölge` yoluna gidin.
3. `Root yok modunun iznini serbest bırakın` seçeneğine dokunun.
4. Onay penceresinde `Evet` seçeneğine dokunun ve `Başarı` bildirimini bekleyin.

## Profil Sahibi (Profile Owner) İznini İptal Etme
1. `FreezeYou` uygulamasını açın ve dondurulmuş tüm uygulamaların dondurmasının kaldırıldığından emin olun.
2. Menüyü açın ve `Ayarlar` → `Tehlikeli Bölge` yoluna gidin.
3. `Profil sahibi iznini serbest bırak` seçeneğine dokunun (Android 7.0+).
4. Onay penceresinde `Evet` seçeneğine dokunun ve `Başarı` bildirimini bekleyin.

* `FreezeYou`, ayrı bir İş Profili (yönetilen profil) içinde Profil Sahibi olarak etkinleştirildiyse, söz konusu İş Profilini doğrudan Android sistem ayarlarından da kaldırabilirsiniz. **Uyarı:** İş Profilini kaldırmak, bu profildeki tüm uygulamaları ve yerel verileri siler. Cihazınız bir kuruluş tarafından yönetiliyorsa önce yöneticinizle iletişime geçin. Profili kaldırmadan önce, FreezeYou yedeği dahil saklamanıza izin verilen verilere profil dışından erişebildiğinizi doğrulayın.

## İzni İptal Ettikten Sonra
* Yalnızca NoRoot modunu devre dışı bırakıp `FreezeYou` kullanmaya devam etmek istiyorsanız (örneğin Shizuku veya Root moduna geçmek için), işlem tamamdır.
* `FreezeYou` uygulamasını kaldırmak da istiyorsanız `Ayarlar` → `Tehlikeli Bölge` içindeki `Kaldır` seçeneğine dokunun veya uygulamayı başlatıcıdan ya da Android sistem `Ayarlar` → `Uygulamalar` bölümünden normal şekilde kaldırın.
* Cihaz Sahibi veya Profil Sahibi iznini iptal ettikten sonra sistemdeki `Kaldır` düğmesi hâlâ devre dışıysa, Android sistem `Ayarlar` → `Cihaz yöneticisi uygulamaları` (konum cihaza göre değişir; genellikle `Güvenlik` veya `Uygulamalar` → `Özel uygulama erişimi` altındadır) bölümüne gidip `FreezeYou` uygulamasını devre dışı bırakın ve tekrar deneyin.

## Sorun Giderme
### FreezeYou bulunamıyor veya açılamıyor
* `FreezeYou` başlatıcı simgesini gizlediyseniz, Android sistem `Ayarlar` → `Uygulamalar` → `FreezeYou` → `Depolama` bölümüne gidin ve `Alanı yönet` seçeneğine dokunarak doğrudan `FreezeYou` `Ayarlar` ekranını açın.
* `FreezeYou` `Ayarlar` ekranını ADB ile doğrudan da açabilirsiniz:

```shell bash:no-line-numbers
adb shell am start -n cf.playhi.freezeyou/.ui.SettingsActivity
```

### İzin iptal edilemiyor
* Önce `FreezeYou` uygulamasını en son sürüme güncelleyin ve tekrar deneyin → [Download](../download/)
* Not: `adb shell dpm remove-active-admin` komutu `FreezeYou` uygulamasının normal kararlı sürümlerinde çalışmaz; çünkü Android bu komuta yalnızca `testOnly` hata ayıklama uygulamaları için izin verir. Cihaz Sahibi veya Profil Sahibi iznini her zaman `FreezeYou` içinden (`Ayarlar` → `Tehlikeli Bölge`) iptal edin.
* Root erişimi olmayan bir cihazda `FreezeYou` güncellendikten sonra bile açılamıyorsa, etkin bir Cihaz Sahibini temizlemenin son çaresi fabrika ayarlarına sıfırlamadır. **Uyarı:** Fabrika ayarlarına sıfırlama, kişisel ve iş verileri dahil tüm cihazdaki yerel verileri siler. Sıfırlamadan önce gerekli verileri yedekleyin ve geri yükleyebildiğinizi doğrulayın.

### İzni iptal etmeden önce uygulamaların dondurmasını kaldırmayı unuttunuz
* NoRoot modunu iptal ettikten sonra bazı uygulamalar hâlâ gizliyse, NoRoot modunu yeniden etkinleştirin ve `FreezeYou` içinde dondurmalarını kaldırın → [Enable NoRoot](./enable-mroot.md)

## More Info
* [Enable NoRoot](./enable-mroot.md)
* [NoRoot Faq](../faq/mroot.md)

## Need Help
- [Contact Us](../about/contactUs.md)
