import type { Locale } from '@/i18n/config'

/*
 * KVKK privacy notice (aydınlatma metni) and cookie policy texts.
 *
 * Paragraphs may contain links written as [label](href). The hosting provider is still a
 * placeholder and must be filled in once the site is deployed (see HOSTING).
 * The Turkish text is the binding one; the English version is a translation.
 */

/** Date shown as "last updated"; change it whenever the texts change. */
export const LEGAL_UPDATED = '2026-12-04'

/** Name of the hosting provider and where its servers are; fill in after deployment. */
const HOSTING: Record<Locale, string> = {
  tr: '[barındırma hizmeti sağlayıcısı ve sunucu konumu — yayına alındığında doldurulacak]',
  en: '[hosting provider and server location — to be completed at launch]',
}

export type LegalTable = { head: string[]; rows: string[][] }
/** a paragraph, a bullet list, or a table */
export type LegalBlock = string | string[] | LegalTable
export type LegalSection = { heading: string; body: LegalBlock[] }

export type LegalContext = {
  /** "Av. Berkay Dinçer ŞENYOL" */
  controller: string
  bar?: string | null
  address?: string | null
  email?: string | null
  phone?: string | null
  /** localized URLs of the two pages and the contact page */
  privacyHref: string
  cookiesHref: string
  contactHref: string
}

const GOOGLE_PRIVACY = 'https://policies.google.com/privacy'
const GOOGLE_COOKIES = 'https://policies.google.com/technologies/cookies'
const WHATSAPP_PRIVACY = 'https://www.whatsapp.com/legal/privacy-policy-eea'

const oneLine = (address?: string | null) => address?.replace(/\s*\n\s*/g, ', ').trim()

/* -------------------------------------------------------------------------- */
/*  KVKK aydınlatma metni                                                      */
/* -------------------------------------------------------------------------- */

export function privacyNotice(locale: Locale, c: LegalContext): LegalSection[] {
  const address = oneLine(c.address)
  const contactLines = (labels: { address: string; email: string; phone: string }) =>
    [
      address && `${labels.address}: ${address}`,
      c.email && `${labels.email}: [${c.email}](mailto:${c.email})`,
      c.phone && `${labels.phone}: ${c.phone}`,
    ].filter(Boolean) as string[]

  if (locale === 'en') {
    return [
      {
        heading: '1. Data controller',
        body: [
          `Under the Turkish Personal Data Protection Law No. 6698 (“KVKK”), your personal data is processed by ${c.controller}${c.bar ? ` (${c.bar})` : ''}, as data controller, within the scope explained below.`,
          contactLines({ address: 'Address', email: 'Email', phone: 'Phone' }),
        ],
      },
      {
        heading: '2. Scope of this notice',
        body: [
          'This notice applies to visitors of this website and to people who get in touch through the contact channels shown on it. When an attorney–client relationship is established, clients receive separate information about how their data is processed in that context.',
        ],
      },
      {
        heading: '3. Personal data processed',
        body: [
          [
            'Identity and contact details: your name, phone number and email address — only when you reach out by WhatsApp, email or phone.',
            'Content of your request: the subject, meeting preference and any information about your situation that you share in your message.',
            'Technical records: the IP address, date and time, requested page and browser details that the web server records automatically when you visit the site.',
          ],
          'The contact form on this site does not send what you type to the server and does not store it. It only turns your entries into a WhatsApp or email message on your own device, and it is up to you whether to send it.',
          'Please do not share special categories of personal data (such as health information or criminal records) in your first message unless necessary; if such information is relevant, it can be discussed during the meeting.',
        ],
      },
      {
        heading: '4. Purposes of processing',
        body: [
          [
            'Replying to your question or request and arranging an initial meeting or appointment',
            'Assessing your request for legal services',
            'Keeping the website secure and preventing misuse',
            'Complying with legal obligations and requests from authorized public bodies',
          ],
        ],
      },
      {
        heading: '5. Legal grounds',
        body: [
          'Your personal data is processed on the grounds set out in Article 5(2) KVKK: processing being directly related to the establishment or performance of a contract (c), compliance with a legal obligation (ç), the establishment, exercise or protection of a right (e), and the legitimate interests of the data controller, provided your fundamental rights and freedoms are not harmed (f). Special categories of personal data are processed only under the conditions in Article 6 KVKK.',
        ],
      },
      {
        heading: '6. How the data is collected',
        body: [
          'Data is collected electronically: through the messages, emails and calls you send yourself, and automatically through the records kept by the web server when you visit the site.',
        ],
      },
      {
        heading: '7. Transfers',
        body: [
          [
            'If you write on WhatsApp, your messages are carried by WhatsApp (Meta) infrastructure; if you send an email, by the email service providers involved.',
            `The website is hosted by ${HOSTING.en}.`,
            'When you open the contact page, your browser connects to Google to load the map embedded on it.',
            'Data may be shared with authorized public institutions where the law requires it.',
          ],
          'The servers of some of these services may be located outside Türkiye. Such transfers take place under the conditions set out in Article 9 KVKK. More information: [WhatsApp privacy policy](' +
            WHATSAPP_PRIVACY +
            '), [Google privacy policy](' +
            GOOGLE_PRIVACY +
            ').',
        ],
      },
      {
        heading: '8. Retention',
        body: [
          'Personal data is kept for as long as the purpose requires and for the periods laid down in the applicable legislation. At the end of these periods it is deleted, destroyed or anonymized.',
        ],
      },
      {
        heading: '9. Your rights',
        body: [
          'Under Article 11 KVKK you have the right to:',
          [
            'learn whether your personal data is processed;',
            'request information if it has been processed;',
            'learn the purpose of processing and whether it is used accordingly;',
            'know the third parties to whom it is transferred in Türkiye or abroad;',
            'request correction if it is incomplete or inaccurate;',
            'request its deletion or destruction under the conditions of Article 7 KVKK;',
            'request that third parties to whom it was transferred be notified of the correction, deletion or destruction;',
            'object to a result against you arising from analysis exclusively by automated systems;',
            'claim compensation if you suffer damage because of unlawful processing.',
          ],
        ],
      },
      {
        heading: '10. How to apply',
        body: [
          `You can send your request in writing to the address above, or by registered electronic mail (KEP), secure electronic signature, mobile signature, or from an email address you have previously provided${c.email ? ` to [${c.email}](mailto:${c.email})` : ''}, in line with the Communiqué on the Procedures and Principles of Applications to the Data Controller.`,
          'Your application should include your name and surname, signature (for written applications), Turkish ID number (or nationality and passport number for foreign nationals), address for notifications, email or phone number if any, and the subject of your request.',
          'Requests are answered free of charge within 30 days at the latest. If the response involves an additional cost, the fee set by the Personal Data Protection Board may be charged.',
        ],
      },
      {
        heading: '11. Cookies',
        body: [`How this site uses cookies and similar technologies is explained in the [cookie policy](${c.cookiesHref}).`],
      },
    ]
  }

  return [
    {
      heading: '1. Veri sorumlusu',
      body: [
        `6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca kişisel verileriniz, veri sorumlusu sıfatıyla ${c.controller}${c.bar ? ` (${c.bar})` : ''} tarafından aşağıda açıklanan kapsamda işlenmektedir.`,
        contactLines({ address: 'Adres', email: 'E-posta', phone: 'Telefon' }),
      ],
    },
    {
      heading: '2. Bu metnin kapsamı',
      body: [
        'Bu metin, web sitesini ziyaret eden ve sitede yer alan iletişim kanalları üzerinden iletişime geçen kişilere yöneliktir. Vekâlet ilişkisi kurulması hâlinde, müvekkillere bu ilişki kapsamında verilerinin nasıl işleneceğine dair ayrıca bilgi verilir.',
      ],
    },
    {
      heading: '3. İşlenen kişisel veriler',
      body: [
        [
          'Kimlik ve iletişim bilgileri: ad soyad, telefon numarası, e-posta adresi — yalnızca WhatsApp, e-posta veya telefon ile ulaştığınızda.',
          'Talep içeriği: mesajınızda paylaştığınız konu, görüşme tercihi ve hukuki durumunuza ilişkin bilgiler.',
          'Teknik kayıtlar: siteyi ziyaret ettiğinizde sunucu tarafından otomatik olarak tutulan IP adresi, tarih ve saat, ziyaret edilen sayfa ve tarayıcı bilgileri.',
        ],
        'Sitedeki iletişim formu, yazdıklarınızı sunucuya göndermez ve saklamaz. Girdiğiniz bilgiler yalnızca kendi cihazınızda WhatsApp veya e-posta mesajına dönüştürülür; mesajı gönderip göndermemek size kalmıştır.',
        'Lütfen ilk mesajınızda, gerekli olmadıkça sağlık bilgisi veya adli sicil kaydı gibi özel nitelikli kişisel verilerinizi paylaşmayın; bu tür bilgiler gerekiyorsa görüşme sırasında ele alınır.',
      ],
    },
    {
      heading: '4. İşleme amaçları',
      body: [
        [
          'Soru ve taleplerinize yanıt vermek, ön görüşme ve randevu planlamak',
          'Hukuki hizmet talebinizi değerlendirmek',
          'Sitenin güvenliğini sağlamak ve kötüye kullanımı önlemek',
          'Hukuki yükümlülükleri yerine getirmek ve yetkili kamu kurumlarının taleplerini karşılamak',
        ],
      ],
    },
    {
      heading: '5. Hukuki sebepler',
      body: [
        'Kişisel verileriniz KVKK’nın 5. maddesinin 2. fıkrasında yer alan; bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması (c), hukuki yükümlülüğün yerine getirilmesi (ç), bir hakkın tesisi, kullanılması veya korunması (e) ve temel hak ve özgürlüklerinize zarar vermemek kaydıyla veri sorumlusunun meşru menfaati (f) hukuki sebeplerine dayanılarak işlenir. Özel nitelikli kişisel veriler yalnızca KVKK’nın 6. maddesindeki şartlar çerçevesinde işlenir.',
      ],
    },
    {
      heading: '6. Toplama yöntemi',
      body: [
        'Kişisel veriler; sizin gönderdiğiniz mesaj, e-posta ve aramalar ile siteyi ziyaret ettiğinizde sunucu tarafından tutulan kayıtlar aracılığıyla elektronik ortamda toplanır.',
      ],
    },
    {
      heading: '7. Aktarım',
      body: [
        [
          'WhatsApp ile yazdığınızda mesajlarınız WhatsApp (Meta) altyapısı, e-posta gönderdiğinizde ilgili e-posta hizmet sağlayıcıları üzerinden iletilir.',
          `Site, ${HOSTING.tr} tarafından barındırılmaktadır.`,
          'İletişim sayfasını açtığınızda, sayfadaki gömülü haritanın yüklenmesi için tarayıcınız Google’a bağlanır.',
          'Kanunen yetkili kamu kurum ve kuruluşlarına, mevzuatın gerektirdiği hâllerde aktarım yapılabilir.',
        ],
        'Bu hizmetlerin bir kısmının sunucuları yurt dışında bulunabilir. Bu durumda aktarım KVKK’nın 9. maddesinde öngörülen şartlar çerçevesinde gerçekleşir. Ayrıntılı bilgi: [WhatsApp gizlilik ilkesi](' +
          WHATSAPP_PRIVACY +
          '), [Google gizlilik politikası](' +
          GOOGLE_PRIVACY +
          ').',
      ],
    },
    {
      heading: '8. Saklama süresi',
      body: [
        'Kişisel veriler, işleme amacının gerektirdiği süre ve ilgili mevzuatta öngörülen süreler boyunca saklanır; bu sürelerin sonunda silinir, yok edilir veya anonim hâle getirilir.',
      ],
    },
    {
      heading: '9. Haklarınız',
      body: [
        'KVKK’nın 11. maddesi uyarınca;',
        [
          'kişisel verilerinizin işlenip işlenmediğini öğrenme,',
          'işlenmişse buna ilişkin bilgi talep etme,',
          'işlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme,',
          'yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,',
          'eksik veya yanlış işlenmişse düzeltilmesini isteme,',
          'KVKK’nın 7. maddesindeki şartlar çerçevesinde silinmesini veya yok edilmesini isteme,',
          'düzeltme, silme veya yok etme işlemlerinin, verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,',
          'münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme,',
          'kanuna aykırı işlenmesi sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme',
        ],
        'haklarına sahipsiniz.',
      ],
    },
    {
      heading: '10. Başvuru yolu',
      body: [
        `Taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ uyarınca yukarıdaki adrese yazılı olarak ya da kayıtlı elektronik posta (KEP), güvenli elektronik imza, mobil imza veya daha önce bildirdiğiniz e-posta adresiniz aracılığıyla${c.email ? ` [${c.email}](mailto:${c.email}) adresine` : ''} iletebilirsiniz.`,
        'Başvurunuzda ad soyadınız, yazılı başvurularda imzanız, T.C. kimlik numaranız (yabancılar için uyruk ve pasaport numarası), tebligata esas adresiniz, varsa e-posta adresiniz veya telefon numaranız ve talep konunuz yer almalıdır.',
        'Başvurular en geç 30 gün içinde ücretsiz olarak sonuçlandırılır. İşlemin ayrıca bir maliyet gerektirmesi hâlinde Kişisel Verileri Koruma Kurulu tarafından belirlenen ücret alınabilir.',
      ],
    },
    {
      heading: '11. Çerezler',
      body: [`Sitede çerez ve benzeri teknolojilerin nasıl kullanıldığı [çerez politikasında](${c.cookiesHref}) açıklanmıştır.`],
    },
  ]
}

/* -------------------------------------------------------------------------- */
/*  Çerez politikası                                                           */
/* -------------------------------------------------------------------------- */

export function cookiePolicy(locale: Locale, c: LegalContext): LegalSection[] {
  if (locale === 'en') {
    return [
      {
        heading: 'What are cookies?',
        body: [
          'Cookies are small text files that a website saves in your browser. Similar technologies, such as the browser’s local storage, work in the same way. This policy covers both.',
        ],
      },
      {
        heading: 'What this site uses',
        body: [
          'This site does not set any cookies of its own. It uses only the following:',
          {
            head: ['Name', 'Type / provider', 'Purpose', 'Duration'],
            rows: [
              [
                'theme (local storage)',
                'First party · functional',
                'Remembers whether you chose the light or dark theme. It is saved only when you press the theme switch and is never sent to the server.',
                'Until you delete it',
              ],
              [
                'Google Maps cookies',
                'Third party · Google',
                'May be set by Google when the map on the contact page loads; used for the map to work and for Google’s own purposes.',
                'As set by Google',
              ],
            ],
          },
        ],
      },
      {
        heading: 'What this site does not use',
        body: [
          'There are no analytics, advertising or social media tracking cookies. Fonts are served from this site’s own server, so no request is made to Google Fonts. WhatsApp and email links connect to those services only when you click them.',
        ],
      },
      {
        heading: 'The map on the contact page',
        body: [
          'The contact page includes an embedded Google map. When the page loads, your browser connects to Google, which receives your IP address and may set cookies. The map is the only element of this site that involves third-party cookies; it does not appear on other pages.',
          'If you prefer to avoid this, you can block third-party cookies in your browser settings. The address and the “Get directions” link on the contact page work without the embedded map.',
          `How Google uses cookies: [Google cookie policy](${GOOGLE_COOKIES}), [Google privacy policy](${GOOGLE_PRIVACY}).`,
        ],
      },
      {
        heading: 'Managing cookies',
        body: [
          'You can delete cookies and local storage, or block them entirely, in your browser settings. If you delete the theme preference, the site follows your device’s light or dark setting.',
        ],
      },
      {
        heading: 'Changes',
        body: [
          'If a new cookie is added to the site, this page will be updated and, where required, your consent will be asked for before it is used.',
          `For how your personal data is processed, see the [privacy notice](${c.privacyHref}). For questions, use the details on the [contact page](${c.contactHref}).`,
        ],
      },
    ]
  }

  return [
    {
      heading: 'Çerez nedir?',
      body: [
        'Çerezler, bir web sitesinin tarayıcınıza kaydettiği küçük metin dosyalarıdır. Tarayıcının yerel depolama alanı gibi benzer teknolojiler de aynı şekilde çalışır. Bu politika ikisini birlikte kapsar.',
      ],
    },
    {
      heading: 'Bu sitede kullanılanlar',
      body: [
        'Bu site kendine ait hiçbir çerez kullanmaz. Yalnızca aşağıdakiler kullanılır:',
        {
          head: ['Ad', 'Tür / sağlayıcı', 'Amaç', 'Süre'],
          rows: [
            [
              'theme (yerel depolama)',
              'Birinci taraf · işlevsel',
              'Açık veya koyu tema tercihinizi hatırlar. Yalnızca tema düğmesine bastığınızda kaydedilir ve sunucuya gönderilmez.',
              'Siz silene kadar',
            ],
            [
              'Google Haritalar çerezleri',
              'Üçüncü taraf · Google',
              'İletişim sayfasındaki harita yüklendiğinde Google tarafından bırakılabilir; haritanın çalışması ve Google’ın kendi amaçları için kullanılır.',
              'Google’ın belirlediği süre',
            ],
          ],
        },
      ],
    },
    {
      heading: 'Kullanılmayanlar',
      body: [
        'Sitede analitik, reklam veya sosyal medya takip çerezi bulunmaz. Yazı tipleri sitenin kendi sunucusundan yüklenir, Google Fonts’a bağlanılmaz. WhatsApp ve e-posta bağlantıları yalnızca tıkladığınızda ilgili hizmete bağlanır.',
      ],
    },
    {
      heading: 'İletişim sayfasındaki harita',
      body: [
        'İletişim sayfasında gömülü bir Google haritası bulunur. Sayfa açıldığında tarayıcınız Google’a bağlanır; Google IP adresinizi alır ve çerez bırakabilir. Sitede üçüncü taraf çerezine yol açan tek öğe bu haritadır ve yalnızca iletişim sayfasında yer alır.',
        'Bunu istemiyorsanız tarayıcınızın ayarlarından üçüncü taraf çerezlerini engelleyebilirsiniz. İletişim sayfasındaki adres ve “Yol tarifi al” bağlantısı harita olmadan da kullanılabilir.',
        `Google’ın çerez kullanımı hakkında: [Google çerez politikası](${GOOGLE_COOKIES}), [Google gizlilik politikası](${GOOGLE_PRIVACY}).`,
      ],
    },
    {
      heading: 'Çerezleri yönetme',
      body: [
        'Tarayıcınızın ayarlarından çerezleri ve yerel depolamayı silebilir veya tamamen engelleyebilirsiniz. Tema tercihinizi silerseniz site, cihazınızın açık veya koyu mod ayarını kullanır.',
      ],
    },
    {
      heading: 'Değişiklikler',
      body: [
        'Siteye yeni bir çerez eklenirse bu sayfa güncellenir ve gerekiyorsa çerez kullanılmadan önce onayınız istenir.',
        `Kişisel verilerinizin işlenmesi hakkında [KVKK Aydınlatma Metni](${c.privacyHref})’ni inceleyebilir, sorularınız için [iletişim sayfasındaki](${c.contactHref}) bilgileri kullanabilirsiniz.`,
      ],
    },
  ]
}
