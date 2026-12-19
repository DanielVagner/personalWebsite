interface Terms {
  date: string;
  summary: string;
  registration: string;
  country: string;
  sections: {
    id: string;
    title: string;
    body: string[];
    links?: { label: string; url: string }[];
  }[];
}

const apple = 'https://www.apple.com/legal/macapps/stdeula/';
const refund = 'https://reportaproblem.apple.com/';
const play = 'https://support.google.com/googleplay/answer/2479637';
const adr = 'https://coi.gov.cz/mimosoudni-reseni-spotrebitelskych-sporu-adr/';

export const terms: Record<'cs' | 'en', Terms> = {
  cs: {
    date: 'Aktualizováno 19. prosince 2026',
    summary:
      'První tři planety jsou zdarma. Celou hru můžete odemknout jedním nákupem bez předplatného. Než dáte zařízení dítěti, nastavte v obchodě ověřování nákupů.',
    registration: 'IČO 01673459 · zapsán v živnostenském rejstříku',
    country: 'Česko',
    sections: [
      {
        id: 'provider',
        title: 'Kdo hru poskytuje',
        body: [
          'Poskytovatelem hry Nebunny je Daniel Vágner. Tyto podmínky upravují používání hry na Androidu a iOS. Děti by měly hrát se souhlasem rodiče nebo zákonného zástupce. Nákup a komunikaci s podporou nechte na dospělém.',
        ],
      },
      {
        id: 'license',
        title: 'Licence a pravidla hraní',
        body: [
          'Hru můžete používat pro osobní, nekomerční hraní na kompatibilních zařízeních podle pravidel příslušného obchodu. Licence je nevýhradní. Práva ke hře, grafice, hudbě a dabingu zůstávají jejich držitelům.',
          'Bez svolení nesmíte hru dále prodávat, šířit její kopie ani obcházet placené odemčení. Tím nejsou dotčena oprávnění, která vám dává zákon. Pro aplikaci z App Storu platí standardní licenční smlouva Apple. Tyto podmínky ji doplňují.',
        ],
        links: [{ label: 'Standardní licence Apple', url: apple }],
      },
      {
        id: 'purchase',
        title: 'Nákup a obnovení hry',
        body: [
          'Plnou verzi odemkne jednorázový nákup. Konečnou cenu, měnu a podmínky platby uvidíte v Google Play nebo App Storu před potvrzením. Kdo je prodávajícím, zjistíte v obchodě a na dokladu o nákupu.',
          'Po přeinstalaci se přihlaste ke stejnému účtu ve stejném obchodě a připojte se k internetu. Na iOS použijte obnovení nákupů, na Androidu hra nákup ověří po připojení k obchodu. Při potížích kontaktujte podporu. Nákup se automaticky nepřenáší mezi Google Play a App Storem.',
        ],
      },
      {
        id: 'progress',
        title: 'Herní postup a aktualizace',
        body: [
          'Postup se ukládá do zařízení. Smazáním dat nebo odinstalováním hry o něj můžete přijít. Obnovení nákupu zpřístupní placený obsah, ale neobnoví odehrané mise.',
          'Požadavky na zařízení najdete v obchodě. Poskytovatel vydává aktualizace včetně potřebných oprav prostřednictvím obchodu. Instalujte je, aby hra fungovala správně a bezpečně.',
        ],
      },
      {
        id: 'refunds',
        title: 'Odstoupení a vrácení peněz',
        body: [
          'V EU má spotřebitel při uzavření smlouvy na dálku zpravidla 14 dnů na odstoupení. U placeného digitálního obsahu může toto právo zaniknout po zahájení dodání před uplynutím lhůty, pokud jste s tím výslovně předem souhlasili, vzali na vědomí ztrátu práva a dostali příslušné potvrzení.',
          'Odstoupení oznamte prodávajícímu jednoznačným prohlášením. O vrácení peněz můžete požádat i přes obchod, ve kterém jste nakoupili. Vaše práva z vadného plnění tím nejsou dotčena.',
        ],
        links: [
          { label: 'Vrácení peněz u Apple', url: refund },
          { label: 'Vrácení peněz na Google Play', url: play + '?hl=cs' },
        ],
      },
      {
        id: 'help',
        title: 'Reklamace a řešení sporů',
        body: [
          'Pokud hra nefunguje nebo se nákup neodemkl, napište na podporu. Uveďte zařízení, verzi systému a popis problému. Neposílejte hesla, údaje o kartě ani osobní údaje dítěte.',
          'Reklamaci uplatněte u prodávajícího. U vadného digitálního obsahu můžete požadovat nápravu a při splnění zákonných podmínek také přiměřenou slevu nebo odstoupení od smlouvy. Tyto podmínky neomezují závazná spotřebitelská práva platná ve vaší zemi.',
          'Pokud se spotřebitelský spor s poskytovatelem nepodaří vyřešit přímo, můžete se obrátit na Českou obchodní inspekci, Ústřední inspektorát – oddělení ADR, Gorazdova 1969/24, 120 00 Praha 2.',
        ],
        links: [{ label: 'Mimosoudní řešení sporů u ČOI', url: adr }],
      },
    ],
  },
  en: {
    date: 'Updated 19 December 2026',
    summary:
      'The first three planets are free. A single purchase unlocks the full game with no subscription. Turn on purchase authentication in the store before handing the device to a child.',
    registration: 'Czech business ID 01673459 · registered in the Czech Trade Register',
    country: 'Czechia',
    sections: [
      {
        id: 'provider',
        title: 'Who provides the game',
        body: [
          'Daniel Vágner provides the game Nebunny. These terms cover the use of the game on Android and iOS. Children should play with permission from a parent or legal guardian. Please leave purchases and support requests to an adult.',
        ],
      },
      {
        id: 'license',
        title: 'Licence and rules of play',
        body: [
          'You have a non-exclusive licence to play for personal, non-commercial use on compatible devices under the rules of the relevant store. The rights to the game, artwork, music and voice recordings remain with their respective owners.',
          'Unless permitted by law, you may not resell the game, distribute copies or bypass the paid unlock without permission. The Apple Standard EULA applies to the App Store version. These terms supplement that licence.',
        ],
        links: [{ label: 'Apple Standard EULA', url: apple }],
      },
      {
        id: 'purchase',
        title: 'Buying and restoring the game',
        body: [
          'A one-time purchase unlocks the full game. Google Play or the App Store shows the final price, currency and payment terms before you confirm. The store and your receipt identify the seller.',
          'After reinstalling, sign in with the same account in the same store and connect to the internet. Use the restore purchases option on iOS. On Android the game checks for purchases when it connects to the store. Contact support if you need help. Purchases do not transfer automatically between Google Play and the App Store.',
        ],
      },
      {
        id: 'progress',
        title: 'Saved progress and updates',
        body: [
          'The game saves progress on your device. Clearing app data or uninstalling the game may erase it. Restoring a purchase unlocks paid content but does not restore completed missions.',
          'Check the store listing for device requirements. The provider distributes updates, including necessary fixes, through the store. Install them to keep the game working properly and securely.',
        ],
      },
      {
        id: 'refunds',
        title: 'Withdrawal and refunds',
        body: [
          'EU consumers generally have 14 days to withdraw from a distance contract. For paid digital content, you may lose this right once delivery starts within that period if you expressly agreed in advance, acknowledged that you would lose this right and received the required confirmation.',
          'To withdraw, send the seller a clear statement of your decision. You can also request a refund through the store where you purchased the game. Your rights regarding faulty content remain unaffected.',
        ],
        links: [
          { label: 'Apple refunds', url: refund },
          { label: 'Google Play refunds', url: play + '?hl=en' },
        ],
      },
      {
        id: 'help',
        title: 'Complaints and disputes',
        body: [
          'If the game fails or a purchase does not unlock, contact support with your device model, operating system version and a description of the problem. Leave out passwords, card details and personal information about children.',
          'Contact the seller to make a claim. If digital content is faulty, you can request a fix and, where the law allows, a proportionate price reduction or termination of the contract. These terms do not limit mandatory consumer rights in your country.',
          'If you cannot resolve a consumer dispute directly with the provider, you can contact the Czech Trade Inspection Authority, Central Inspectorate, ADR Department, Gorazdova 1969/24, 120 00 Prague 2, Czechia.',
        ],
        links: [{ label: 'Out-of-court dispute resolution in Czechia', url: adr }],
      },
    ],
  },
};
