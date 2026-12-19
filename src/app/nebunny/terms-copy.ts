import type { PolicyLanguage } from './privacy';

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

export const terms: Record<PolicyLanguage, Terms> = {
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
  de: {
    date: 'Aktualisiert am 19. Dezember 2026',
    summary:
      'Die ersten drei Planeten sind kostenlos. Mit einem einmaligen Kauf schalten Sie das gesamte Spiel frei. Es gibt kein Abo. Aktivieren Sie im Store die Bestätigung von Käufen, bevor Sie einem Kind das Gerät geben.',
    registration:
      'Tschechische Unternehmensnummer 01673459 · im tschechischen Gewerberegister eingetragen',
    country: 'Tschechien',
    sections: [
      {
        id: 'provider',
        title: 'Wer bietet das Spiel an?',
        body: [
          'Anbieter des Spiels Nebunny ist Daniel Vágner. Diese Bedingungen gelten für die Nutzung des Spiels auf Android und iOS. Kinder sollten mit Zustimmung eines Elternteils oder einer sorgeberechtigten Person spielen. Käufe und Anfragen an den Support sollten Erwachsene übernehmen.',
        ],
      },
      {
        id: 'license',
        title: 'Lizenz und Spielregeln',
        body: [
          'Sie erhalten eine nicht ausschließliche Lizenz, um das Spiel auf kompatiblen Geräten nach den Regeln des jeweiligen Stores privat und zu nicht kommerziellen Zwecken zu spielen. Die Rechte am Spiel, an den Grafiken, der Musik und den Sprachaufnahmen bleiben bei den jeweiligen Rechteinhabern.',
          'Ohne Erlaubnis dürfen Sie das Spiel weder weiterverkaufen noch Kopien verbreiten oder die kostenpflichtige Freischaltung umgehen. Gesetzliche Befugnisse bleiben unberührt. Für die Version aus dem App Store gilt der Standardlizenzvertrag von Apple. Diese Bedingungen ergänzen ihn.',
        ],
        links: [{ label: 'Standardlizenzvertrag von Apple', url: apple }],
      },
      {
        id: 'purchase',
        title: 'Kauf und Wiederherstellung der Vollversion',
        body: [
          'Ein einmaliger Kauf schaltet die Vollversion frei. Google Play oder der App Store zeigt Ihnen den Endpreis, die Währung und die Zahlungsbedingungen an, bevor Sie den Kauf bestätigen. Wer der Verkäufer ist, erfahren Sie im Store und auf dem Kaufbeleg.',
          'Melden Sie sich nach einer Neuinstallation im selben Store mit demselben Konto an und stellen Sie eine Internetverbindung her. Nutzen Sie unter iOS die Funktion zum Wiederherstellen von Käufen. Unter Android prüft das Spiel beim Verbinden mit dem Store, ob Sie die Vollversion bereits gekauft haben. Bei Problemen hilft der Support. Käufe werden nicht automatisch zwischen Google Play und dem App Store übertragen.',
        ],
      },
      {
        id: 'progress',
        title: 'Spielstand und Updates',
        body: [
          'Das Spiel speichert Ihren Fortschritt auf dem Gerät. Wenn Sie die App-Daten löschen oder das Spiel deinstallieren, kann der Spielstand verloren gehen. Die Wiederherstellung des Kaufs schaltet die bezahlten Inhalte wieder frei, stellt aber abgeschlossene Missionen nicht wieder her.',
          'Die Geräteanforderungen finden Sie im Store. Der Anbieter stellt dort Updates einschließlich notwendiger Fehlerbehebungen bereit. Installieren Sie die Updates, damit das Spiel zuverlässig und sicher funktioniert.',
        ],
      },
      {
        id: 'refunds',
        title: 'Widerruf und Erstattung',
        body: [
          'Verbraucherinnen und Verbraucher in der EU können einen Fernabsatzvertrag in der Regel innerhalb von 14 Tagen widerrufen. Bei kostenpflichtigen digitalen Inhalten kann das Widerrufsrecht erlöschen, sobald die Bereitstellung innerhalb dieser Frist beginnt. Voraussetzung ist, dass Sie dem vorzeitigen Beginn ausdrücklich zugestimmt, Ihre Kenntnis vom Verlust des Widerrufsrechts bestätigt und die vorgeschriebene Bestätigung erhalten haben.',
          'Für den Widerruf teilen Sie dem Verkäufer Ihren Entschluss in einer eindeutigen Erklärung mit. Sie können eine Erstattung auch über den Store beantragen, in dem Sie den Kauf getätigt haben. Ihre Rechte bei mangelhaften Inhalten bleiben unberührt.',
        ],
        links: [
          { label: 'Erstattung bei Apple', url: refund },
          { label: 'Erstattung bei Google Play', url: play + '?hl=de' },
        ],
      },
      {
        id: 'help',
        title: 'Reklamationen und Streitbeilegung',
        body: [
          'Wenn das Spiel nicht funktioniert oder die Vollversion nach dem Kauf gesperrt bleibt, wenden Sie sich an den Support. Nennen Sie das Gerätemodell und die Betriebssystemversion und beschreiben Sie das Problem. Senden Sie keine Passwörter, Kartendaten oder personenbezogenen Daten von Kindern.',
          'Richten Sie Reklamationen an den Verkäufer. Bei mangelhaften digitalen Inhalten können Sie Abhilfe verlangen und unter den gesetzlichen Voraussetzungen den Preis angemessen mindern oder den Vertrag beenden. Diese Bedingungen schränken die zwingenden Verbraucherschutzrechte in Ihrem Land nicht ein.',
          'Lässt sich eine Verbraucherstreitigkeit mit dem Anbieter nicht direkt klären, können Sie sich an die tschechische Handelsinspektion wenden (Česká obchodní inspekce, Ústřední inspektorát – oddělení ADR, Gorazdova 1969/24, 120 00 Praha 2, Tschechien).',
        ],
        links: [{ label: 'Außergerichtliche Streitbeilegung in Tschechien', url: adr }],
      },
    ],
  },
  es: {
    date: 'Actualizadas el 19 de diciembre de 2026',
    summary:
      'Los tres primeros planetas son gratuitos. Una sola compra desbloquea el juego completo sin suscripción. Activa la verificación de compras en la tienda antes de dejar el dispositivo a un menor.',
    registration:
      'Identificación empresarial checa 01673459 · inscrito en el registro checo de actividades empresariales',
    country: 'Chequia',
    sections: [
      {
        id: 'provider',
        title: '¿Quién ofrece el juego?',
        body: [
          'Daniel Vágner es el proveedor de Nebunny. Estas condiciones regulan el uso del juego en Android e iOS. Los menores deberían jugar con el permiso de su madre, padre o representante legal. Las compras y las consultas al servicio de asistencia deben quedar a cargo de una persona adulta.',
        ],
      },
      {
        id: 'license',
        title: 'Licencia y reglas del juego',
        body: [
          'La licencia no exclusiva te permite jugar en dispositivos compatibles para uso personal y no comercial, de acuerdo con las reglas de la tienda correspondiente. Los derechos sobre el juego, los gráficos, la música y el doblaje pertenecen a sus respectivos titulares.',
          'Sin autorización, no puedes revender el juego, distribuir copias ni eludir el desbloqueo de pago. Esto no afecta a los usos permitidos por ley. La versión del App Store se rige por el contrato de licencia estándar de Apple. Estas condiciones complementan ese contrato.',
        ],
        links: [{ label: 'Licencia estándar de Apple', url: apple }],
      },
      {
        id: 'purchase',
        title: 'Compra y restauración del juego completo',
        body: [
          'Una compra única desbloquea el juego completo. Antes de confirmar la compra, verás el precio final, la moneda y las condiciones de pago en Google Play o en el App Store. Puedes identificar al vendedor en la tienda y en el recibo de compra.',
          'Tras reinstalar el juego, inicia sesión con la misma cuenta en la misma tienda y conéctate a internet. En iOS, utiliza la opción de restaurar compras. En Android, el juego comprueba si ya has comprado la versión completa cuando se conecta a la tienda. Si necesitas ayuda, contacta con el servicio de asistencia. Las compras no se transfieren automáticamente entre Google Play y el App Store.',
        ],
      },
      {
        id: 'progress',
        title: 'Progreso guardado y actualizaciones',
        body: [
          'El juego guarda el progreso en tu dispositivo. Si borras los datos de la aplicación o desinstalas el juego, puedes perder el progreso. Restaurar la compra desbloquea el contenido de pago, pero no recupera las misiones completadas.',
          'Consulta los requisitos del dispositivo en la ficha del juego en la tienda. El proveedor distribuye las actualizaciones y las correcciones necesarias a través de la tienda. Instálalas para que el juego funcione correctamente y de forma segura.',
        ],
      },
      {
        id: 'refunds',
        title: 'Desistimiento y reembolsos',
        body: [
          'Por lo general, en la UE los consumidores disponen de 14 días para desistir de un contrato a distancia. En el caso de contenidos digitales de pago, puedes perder ese derecho si el suministro comienza dentro de ese plazo. Para ello, debes haber dado tu consentimiento expreso previo al inicio anticipado del suministro, haber reconocido que perderías el derecho de desistimiento y haber recibido la confirmación correspondiente.',
          'Para desistir del contrato, comunica tu decisión al vendedor mediante una declaración inequívoca. También puedes solicitar un reembolso en la tienda donde realizaste la compra. Tus derechos en caso de contenido defectuoso se mantienen intactos.',
        ],
        links: [
          { label: 'Reembolsos de Apple', url: refund },
          { label: 'Reembolsos de Google Play', url: play + '?hl=es' },
        ],
      },
      {
        id: 'help',
        title: 'Reclamaciones y resolución de litigios',
        body: [
          'Si el juego no funciona o la compra no desbloquea la versión completa, contacta con el servicio de asistencia. Indica el modelo del dispositivo y la versión del sistema operativo y describe el problema. No envíes contraseñas, datos de tarjetas ni datos personales de menores.',
          'Dirige las reclamaciones al vendedor. Si el contenido digital es defectuoso, puedes pedir que se subsane el problema y, cuando se cumplan los requisitos legales, solicitar una reducción proporcional del precio o la resolución del contrato. Estas condiciones no limitan los derechos irrenunciables de los consumidores en tu país.',
          'Si no puedes resolver un litigio de consumo directamente con el proveedor, puedes acudir a la Inspección Checa de Comercio (Česká obchodní inspekce, Ústřední inspektorát – oddělení ADR, Gorazdova 1969/24, 120 00 Praha 2, Chequia).',
        ],
        links: [{ label: 'Resolución extrajudicial de litigios en Chequia', url: adr }],
      },
    ],
  },
};
