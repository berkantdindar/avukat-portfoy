/*
 * Corrections to Payload's Turkish panel texts.
 * "Locale" is translated as "yerel ayar / yerel hafıza", which means nothing to the user: in this
 * panel a locale is simply a language version (Türkçe / English) of the content.
 */
export const PANEL_TRANSLATIONS_TR = {
  authentication: {
    // "Force unlock" was "Hesabı Etkinleştir", as if the account were disabled; it only lifts
    // the lock set after too many failed sign-ins
    forceUnlock: 'Giriş kilidini kaldır',
    login: 'Giriş yap', // sign-in button, was just "Giriş"
  },
  error: {
    localesNotSaved_one: 'Şu dil kaydedilemedi:',
    localesNotSaved_other: 'Şu diller kaydedilemedi:',
  },
  fields: {
    // image fields: "Yeni oluştur veya Daha önce yüklenenlerden seç veya bir dosya sürükleyin"
    chooseFromExisting: 'Daha önce yüklenenlerden seç',
  },
  general: {
    or: 'veya', // left in English ("Or") by Payload's Turkish translation
    allLocales: 'Tüm diller',
    fallbackToDefaultLocale: 'Boşsa Türkçe metni göster',
    locale: 'Dil',
  },
  localization: {
    cannotCopySameLocale: 'Bir dil kendi üzerine kopyalanamaz.',
    copyFrom: 'Kaynak dil',
    copyFromTo: 'Kopyalanıyor: {{from}} → {{to}}',
    copyTo: 'Hedef dil',
    copyToLocale: 'Başka dile kopyala',
    localeToPublish: 'Yayınlanacak dil',
    // only used after "Çoğalt" ("Duplicate Selected Locales"): reads "Çoğalt (yalnızca seçilen diller)"
    selectedLocales: '(yalnızca seçilen diller)',
    selectLocaleToCopy: 'Kopyalanacak dili seçin',
    selectLocaleToDuplicate: 'Çoğaltılacak dilleri seçin',
  },
  version: {
    publishAllLocales: 'Tüm dilleri yayınla',
    publishIn: '{{locale}} sürümünü yayınla',
    selectLocales: 'Görüntülenecek dilleri seçin',
    showLocales: 'Gösterilecek diller:',
    unpublishIn: '{{locale}} sürümünü yayından kaldır',
  },
}
