export const privacyUpdated = '2026-12-19';

const sources = {
  unity: 'https://docs.unity.com/en-us/iap/privacy-and-consent/overview',
  player: 'https://unity.com/legal/game-player-and-app-user-privacy-policy',
  apple: 'https://www.apple.com/legal/privacy/data/en/app-store/',
  google: 'https://policies.google.com/privacy',
  hosting: 'https://vercel.com/legal/privacy-notice',
  vercelTransfers: 'https://vercel.com/legal/dpa',
  googleTransfers: 'https://policies.google.com/privacy/frameworks',
  unityTransfers: 'https://unity.com/legal/unity-data-processing-addendum-dpa',
  authority: 'https://uoou.gov.cz/',
};

type Section = {
  id: string;
  title: string;
  paragraphs: string[];
  links?: [string, string][];
};

type Policy = {
  title: string;
  updated: string;
  kids: string;
  summary: string;
  controller: string;
  introduction: string;
  registration: string;
  country: string;
  contents: string;
  sections: Section[];
  back: string;
};

export type PolicyLanguage = 'cs' | 'en' | 'de' | 'es';
export const privacy: Record<PolicyLanguage, Policy> = {
  cs: {
    title: 'Zásady ochrany soukromí',
    updated: 'Aktualizováno 19. prosince 2026',
    kids: 'Pro malé hráče',
    summary:
      'Hrát můžeš bez účtu. Hra si v telefonu nebo tabletu pamatuje, kam jsi došel. Nikomu nemusíš říkat své jméno ani kde bydlíš. Pokud potřebuješ pomoc nebo chceš odemknout celou hru, popros dospělého.',
    controller: 'Kdo za údaje odpovídá',
    introduction:
      'Vývojářem hry Nebunny a správcem osobních údajů pro hru, web daniel-vagner.dev/nebunny a podporu je Daniel Vágner. Rodiče se na něj mohou obrátit s dotazy o soukromí, včetně dotazů na služby, které hra využívá.',
    registration: 'IČO 01673459 · zapsán v živnostenském rejstříku',
    country: 'Česko',
    contents: 'Na této stránce',
    sections: [
      {
        id: 'game',
        title: 'Hraní a uložený postup',
        paragraphs: [
          'Už při spuštění se verze pro Android připojuje k serverům Unity pro konfiguraci a sběr provozních údajů (config.uca.cloud.unity3d.com a cdp.cloud.unity3d.com). Unity při spojení vidí IP adresu zařízení. Ke spojení dochází i bez nákupu.',
          'Nebunny nevyžaduje registraci. Ve hře nejsou reklamy, chat ani veřejné profily. Hra nepotřebuje přístup ke kontaktům, mikrofonu, fotoaparátu ani přesné poloze zařízení.',
          'Hra si přímo v zařízení ukládá postup v misích, odměny, vybrané oblečení, vzhled lodi, nastavení zvuku, ovládání, jazyka a obtížnosti i informaci o odemčení plné hry. Díky tomu můžete pokračovat tam, kde jste skončili. Správce neukládá herní postup na vlastní server.',
          'Místní údaje zůstanou v zařízení do jejich přepsání nebo smazání. Na Androidu můžete vymazat úložiště aplikace, na iOS aplikaci smazat. Tím přijdete o místní postup. Systémové zálohy spravujete u Googlu nebo Applu a mohou data obnovit. Smazání hry nezruší nákup v obchodě.',
        ],
      },
      {
        id: 'purchases',
        title: 'Nákup a obnovení plné hry',
        paragraphs: [
          'Plnou hru může dospělý odemknout jednorázovým nákupem přes Google Play nebo App Store. Pokud hra nemá uložené odemčení, může se už v hlavní nabídce připojit k obchodu a ověřit dřívější nákup. Samotné ověření nic neúčtuje.',
          'Platbu a účet spravuje Google nebo Apple podle vlastních zásad. Obchod správci nepředává číslo platební karty ani heslo k účtu. Hra přes Unity In-App Purchasing (Unity IAP) pracuje s označením produktu, stavem nákupu, potvrzením a identifikátorem transakce. Slouží k ověření, odemčení a obnovení hry.',
          'Při zpracování nákupu může Unity získat také identifikátory zařízení, instalace a relace, model zařízení, verzi systému, jazyk a zemi odvozenou z IP adresy. Unity zajišťuje spojení s obchodem, brání duplicitnímu zpracování a vytváří přehledy tržeb. Pro tyto technické služby je zpracovatelem. Pro vlastní vyúčtování, kontroly a zákonné povinnosti jedná jako samostatný správce.',
          'Unity uchovává provozní záznamy IAP 30 dní. Údaje o transakci včetně jejího identifikátoru drží po dobu potřebnou pro provoz služby, kontrolu duplicit a přehledy tržeb. Záznamy ve vašem účtu v obchodě se řídí pravidly příslušného obchodu.',
        ],
        links: [
          ['Unity IAP', sources.unity],
          ['Soukromí hráčů u Unity', sources.player],
          ['Google', sources.google],
          ['App Store', sources.apple],
        ],
      },
      {
        id: 'children',
        title: 'Soukromí dětí a možnosti rodičů',
        paragraphs: [
          'Hra je určena i malým dětem. Hra od dětí nevyžaduje další osobní údaje jako podmínku hraní. Správce osobní údaje neprodává, nepronajímá ani nepoužívá pro cílenou reklamu. Hra neumožňuje dětem zveřejňovat údaje nebo posílat zprávy jiným hráčům.',
          'Správce používá technické identifikátory pouze k navázání spojení, zabezpečení a ověření odemčení hry. Nespojuje je se záznamy podpory, nevytváří z nich profily dětí a nepoužívá je ke kontaktování dětí ani ke sledování napříč službami.',
          'Podpora je určena dospělým. Neposílejte údaje o dítěti. Pokud správce zjistí, že dítě poslalo podpoře osobní údaje, bez zbytečného odkladu je smaže a nepoužije je k další komunikaci. Šestiměsíční lhůta pro běžnou podporu se na ně nevztahuje.',
          'Rodič nebo zákonný zástupce může na uvedeném e-mailu požádat o přehled údajů dítěte, jejich opravu či výmaz a odmítnout další sběr nebo použití. Uveďte prosím jen službu a okolnosti, podle kterých může správce údaje dohledat. Před zpřístupněním údajů správce přiměřeně ověří vaše oprávnění. Kde zákon vyžaduje ověřitelný souhlas rodiče, je nutný předem. Otevření rodičovské části hry ho nenahrazuje.',
        ],
      },
      {
        id: 'support',
        title: 'Zprávy podpoře',
        paragraphs: [
          'Formulář odešle podpoře vaši e-mailovou adresu, téma, zprávu a jazyk stránky. Při přímém kontaktu e-mailem obdrží podpora i údaje, které připojí váš poštovní program. Poštu zpracovává Google prostřednictvím Gmailu. Správce obsah zpráv nezveřejňuje ani nepoužívá k marketingu.',
          'Kontakt je dobrovolný. Aby vám podpora mohla odpovědět, vyplňte ve formuláři e-mailovou adresu a popis problému. Neposílejte hesla, údaje o platební kartě ani celé účtenky.',
          'Správce maže běžnou korespondenci nejpozději do 6 měsíců od vyřešení dotazu. Do té doby může podpora navázat na předchozí řešení, pokud se problém vrátí. Při konkrétním sporu nebo zákonné povinnosti správce ponechá jen nezbytné záznamy do skončení sporu nebo uplynutí zákonné lhůty.',
        ],
      },
      {
        id: 'website',
        title: 'Web Nebunny a zabezpečení',
        paragraphs: [
          'Hosting webu a formuláře zajišťuje společnost Vercel Inc. Při načtení stránky, videa nebo odeslání formuláře přijímá Vercel IP adresu, čas, požadovanou adresu a údaje o prohlížeči a systému. Slouží k doručení obsahu, řešení chyb a ochraně před zneužitím. Spojení s webem je šifrované přes HTTPS.',
          'Na stránce podpory kontroluje Vercel BotID Basic technické údaje prohlížeče, hlavičky požadavku a výsledek automatické kontroly proti spamu. Pokud formulář zprávu zablokuje, můžete kontaktovat podporu přímo e-mailem. Počítadlo pokusů podle IP adresy v paměti serveru vyprší po 10 minutách bez dalšího pokusu.',
          'Provozní záznamy dostupné v přehledech Vercelu mají podle tarifu a druhu záznamu různou dobu uchování, až 30 dní. Vercel může samostatně uchovat bezpečnostní záznamy pro šetření incidentu.',
          'Web Nebunny nepoužívá reklamní ani analytické cookies, Vercel Analytics ani Speed Insights. Ručně zvolený světlý nebo tmavý režim si prohlížeč ukládá pod klíčem dv.theme, dokud volbu nezměníte nebo nesmažete data webu. Jazyk určuje parametr lang v adrese. Video se přehrává přímo z webu.',
        ],
        links: [['Zásady Vercelu', sources.hosting]],
      },
      {
        id: 'grounds',
        title: 'Právní důvody a předávání údajů',
        paragraphs: [
          'Podle čl. 6 odst. 1 písm. b) GDPR správce zpracovává údaje nutné pro plnění smlouvy s kupujícím, zejména pro dodání a obnovu nákupu a související podporu. Zákonné povinnosti, například vyřízení žádosti o výkon práv, plní správce podle písm. c).',
          'Podle písm. f) má správce oprávněný zájem zajistit funkční a bezpečnou službu, ověřit existující odemčení, zabránit duplicitám a spamu, odpovědět na běžné dotazy a hájit právní nároky. O tento právní základ se správce opírá jen tehdy, pokud nepřevažují vaše práva a zájmy, zejména práva dítěte.',
          'Poskytovatelé uvedení výše mohou zpracovávat údaje i mimo Evropský hospodářský prostor, zejména v USA. U přenosů, za které odpovídá správce, se podle příjemce uplatní rozhodnutí Evropské komise o odpovídající ochraně včetně rámce EU–USA pro certifikované příjemce, nebo standardní smluvní doložky Evropské komise a případná doplňková opatření. O informace a kopii příslušných záruk můžete správce požádat e-mailem.',
        ],
        links: [
          ['Vercel', sources.vercelTransfers],
          ['Google', sources.googleTransfers],
          ['Unity', sources.unityTransfers],
        ],
      },
      {
        id: 'rights',
        title: 'Vaše práva',
        paragraphs: [
          'Můžete požádat o přístup a kopii údajů, opravu, výmaz nebo omezení zpracování. U automatizovaného zpracování založeného na smlouvě nebo souhlasu můžete za podmínek GDPR požádat o přenositelnost údajů, které jste poskytli. Udělený souhlas lze kdykoli odvolat, aniž to ovlivní zákonnost dřívějšího zpracování.',
          'Správce o vás nečiní rozhodnutí s právními nebo obdobně významnými účinky výhradně na základě automatizovaného zpracování. Na výše uvedenou adresu můžete posílat i žádosti týkající se údajů, které pro správce zpracovávají další poskytovatelé služeb. Podle GDPR správce odpoví do jednoho měsíce. Pokud bude kvůli složitosti nebo počtu žádostí potřeba až o dva měsíce více, během prvního měsíce vám správce sdělí důvod.',
          'Stížnost můžete podat u příslušného dozorového úřadu, například v místě svého bydliště, práce nebo údajného porušení. V Česku je jím Úřad pro ochranu osobních údajů.',
        ],
        links: [['Úřad pro ochranu osobních údajů', sources.authority]],
      },
      {
        id: 'objection',
        title: 'Právo vznést námitku',
        paragraphs: [
          'Proti zpracování založenému na oprávněném zájmu můžete kdykoli vznést námitku z důvodů své konkrétní situace. Stačí napsat správci. Správce zpracování ukončí, ledaže doloží závažné oprávněné důvody, které převažují nad vašimi právy a zájmy, nebo údaje potřebuje k určení, výkonu nebo obhajobě právních nároků.',
        ],
      },
    ],
    back: 'Zpět ke kontaktům',
  },
  es: {
    title: 'Política de privacidad',
    updated: 'Actualizada el 19 de diciembre de 2026',
    kids: 'Para los más pequeños',
    summary:
      'Puedes jugar sin crear una cuenta. El juego recuerda hasta dónde has llegado en tu móvil o tableta. No tienes que decirle a nadie tu nombre ni dónde vives. Si necesitas ayuda o quieres desbloquear el juego completo, pídeselo a una persona adulta.',
    controller: '¿Quién es responsable de tus datos?',
    introduction:
      'Daniel Vágner es el desarrollador de Nebunny y el responsable del tratamiento de los datos personales del juego, del sitio daniel-vagner.dev/nebunny y del servicio de asistencia. El responsable responde a las consultas de las familias sobre privacidad, incluidas las relativas a los servicios que usa el juego.',
    registration:
      'Identificación empresarial checa 01673459 · inscrito en el registro checo de actividades empresariales',
    country: 'Chequia',
    contents: 'En esta página',
    back: 'Volver a los datos de contacto',
    sections: [
      {
        id: 'game',
        title: 'El juego y el progreso guardado',
        paragraphs: [
          'Al iniciarse, la versión para Android se conecta a los servidores de Unity para la configuración y la recopilación de datos operativos (config.uca.cloud.unity3d.com y cdp.cloud.unity3d.com). Unity ve la dirección IP del dispositivo al conectarse, incluso sin realizar una compra.',
          'Nebunny no requiere registro y no tiene anuncios, chat ni perfiles públicos. Para jugar no hace falta acceder a los contactos, al micrófono, a la cámara ni a la ubicación precisa.',
          'Para que puedas continuar la partida, el juego guarda en tu dispositivo el progreso de las misiones, las recompensas, la ropa, el aspecto de la nave, los ajustes de sonido, los controles, el idioma, la dificultad y el desbloqueo del juego completo. El responsable no guarda una copia del progreso en servidores propios.',
          'Los datos locales se conservan hasta que se sustituyen o se borran. Al borrar los datos de la aplicación en Android o eliminarla en iOS se pierde el progreso local. Las copias de seguridad de Google o Apple pueden restaurarlo. Puedes gestionarlas con el proveedor correspondiente. Eliminar el juego no cancela la compra.',
        ],
      },
      {
        id: 'purchases',
        title: 'Compra y restauración del juego completo',
        paragraphs: [
          'Una persona adulta puede desbloquear el juego mediante una compra única en Google Play o el App Store. Si no consta el desbloqueo, el juego puede conectarse a la tienda desde el menú principal para comprobar si ya se compró. Esta consulta es gratuita.',
          'Google o Apple gestiona la cuenta y el pago según su propia política. El responsable no recibe el número de tarjeta ni la contraseña. El juego usa Unity In-App Purchasing (Unity IAP) para tratar el identificador del producto, el estado de la compra, el recibo y el identificador de la transacción y así verificar, desbloquear y restaurar el juego.',
          'Durante la compra, Unity también puede recibir identificadores del dispositivo, la instalación y la sesión, el modelo, la versión del sistema, el idioma y el país deducido de la IP. Unity facilita la conexión con la tienda, evita duplicados y genera informes de ingresos. Es encargado del tratamiento para estos servicios técnicos y responsable independiente para su propia facturación, auditorías y obligaciones legales.',
          'Unity conserva los registros operativos de IAP durante 30 días y los datos de la transacción, incluido su identificador, mientras sean necesarios para prestar el servicio, evitar duplicados e informar de los ingresos. Los registros de la cuenta en la tienda se rigen por la política de cada tienda.',
        ],
        links: [
          ['Unity IAP', sources.unity],
          ['Privacidad de los jugadores en Unity', sources.player],
          ['Google', sources.google],
          ['App Store', sources.apple],
        ],
      },
      {
        id: 'children',
        title: 'Privacidad infantil y opciones de las familias',
        paragraphs: [
          'Nebunny está pensado también para niños pequeños. El juego no exige a los menores más información personal de la necesaria para jugar. El responsable no vende ni alquila datos personales ni los usa para publicidad dirigida. El juego no permite publicar información ni enviar mensajes a otros jugadores.',
          'El responsable usa los identificadores técnicos de conexión, seguridad y comprobación del desbloqueo solo para esas funciones. No los vincula a consultas de asistencia ni los utiliza para crear perfiles de menores, contactar con ellos o seguirlos entre distintos servicios.',
          'La asistencia es para personas adultas. No envíes datos personales de menores. Si el responsable detecta que un menor ha enviado datos personales al servicio de asistencia, los elimina sin demora indebida y no los utiliza para volver a contactar con él. En este caso no se aplica el plazo de seis meses de las consultas ordinarias.',
          'Los padres o tutores legales pueden escribir por correo electrónico para revisar, rectificar o eliminar los datos de sus hijos y rechazar que se sigan recopilando o utilizando. Indica solo el servicio y lo necesario para localizar los registros. El responsable comprobará de forma proporcionada tu legitimación antes de facilitar información. Si la ley exige el consentimiento parental verificable, debe obtenerse de antemano. Abrir la sección para padres no equivale a dar ese consentimiento.',
        ],
      },
      {
        id: 'support',
        title: 'Mensajes de asistencia',
        paragraphs: [
          'El formulario envía al servicio de asistencia tu correo electrónico, el tema, el mensaje y el idioma de la página. Los correos directos incluyen también los datos que añade tu aplicación de correo. Google gestiona el correo mediante Gmail. El responsable no publica los mensajes ni los usa para marketing.',
          'Contactar es voluntario. El servicio de asistencia necesita tu dirección y una descripción del problema para responder por medio del formulario. No envíes contraseñas, datos de tarjetas ni recibos completos.',
          'El responsable elimina los mensajes ordinarios en un plazo máximo de 6 meses desde la resolución de la consulta. Así el servicio de asistencia puede retomar la solución anterior si el problema se repite. En caso de litigio concreto u obligación legal, el responsable conserva solo los registros necesarios hasta que termine el litigio o venza el plazo legal.',
        ],
      },
      {
        id: 'website',
        title: 'Sitio web y seguridad',
        paragraphs: [
          'Vercel Inc. aloja la web y el formulario. Al visitar el sitio, reproducir un vídeo o enviar el formulario, Vercel recibe la dirección IP, la hora, la URL solicitada y datos del navegador y del sistema. Esto permite entregar el contenido, diagnosticar errores y prevenir abusos. La conexión se cifra mediante HTTPS.',
          'En la página de asistencia, Vercel BotID Basic verifica señales técnicas del navegador, cabeceras de la solicitud y el resultado de una prueba automática para evitar el spam. Si se bloquea tu mensaje, puedes contactar con el servicio de asistencia directamente por correo. El contador de intentos por IP en la memoria del servidor caduca tras 10 minutos sin nuevos intentos.',
          'Los registros operativos visibles en los paneles de Vercel se conservan hasta 30 días según el plan y el tipo de registro. Vercel puede guardar registros de seguridad por separado para investigar incidentes.',
          'Las páginas de Nebunny no utilizan cookies publicitarias ni analíticas, Vercel Analytics ni Speed Insights. Tu navegador guarda la elección manual del modo claro u oscuro en dv.theme hasta que la cambies o borres los datos del sitio. El parámetro lang de la URL selecciona el idioma. Los vídeos se reproducen desde este sitio.',
        ],
        links: [['Privacidad de Vercel', sources.hosting]],
      },
      {
        id: 'grounds',
        title: 'Bases jurídicas y transferencias internacionales',
        paragraphs: [
          'Según el artículo 6.1.b del RGPD, el responsable trata los datos necesarios para cumplir el contrato con la persona que compra, en particular para entregar y restaurar la compra y dar asistencia relacionada. La letra c cubre obligaciones legales como responder al ejercicio de derechos.',
          'Conforme a la letra f, el responsable tiene intereses legítimos en mantener el servicio seguro y operativo, verificar desbloqueos previos, evitar duplicados y spam, responder a consultas generales y defender reclamaciones. Solo se basa en ellos si no prevalecen tus derechos e intereses, en especial los de los menores.',
          'Los proveedores indicados pueden tratar datos fuera del Espacio Económico Europeo, en particular en Estados Unidos. En las transferencias a cargo del responsable del tratamiento se aplican, según el destinatario, decisiones de adecuación de la Comisión Europea, como el Marco de Privacidad de Datos UE-EE. UU. para entidades certificadas, o cláusulas contractuales tipo de la Comisión y medidas adicionales cuando proceda. Puedes solicitar al responsable información y una copia de las garantías aplicables.',
        ],
        links: [
          ['Vercel', sources.vercelTransfers],
          ['Google', sources.googleTransfers],
          ['Unity', sources.unityTransfers],
        ],
      },
      {
        id: 'rights',
        title: 'Tus derechos',
        paragraphs: [
          'Puedes pedir acceso, una copia, rectificación, supresión o limitación del tratamiento. En las condiciones del RGPD puedes solicitar la portabilidad de los datos que hayas facilitado para un tratamiento automatizado basado en contrato o consentimiento. Puedes retirar tu consentimiento en cualquier momento sin afectar a la licitud del tratamiento anterior.',
          'El responsable no toma decisiones exclusivamente automatizadas que produzcan efectos jurídicos o similares de importancia. Usa los datos de contacto anteriores también para solicitudes relativas a los encargados del tratamiento. Según el RGPD, el responsable responderá en un mes. Si la complejidad o el número de solicitudes exige hasta dos meses más, te explicará el motivo durante el primer mes.',
          'Puedes reclamar ante una autoridad de protección de datos competente, por ejemplo donde resides, trabajas o se haya producido la presunta infracción. En Chequia es la Oficina de Protección de Datos Personales.',
        ],
        links: [['Autoridad checa de protección de datos', sources.authority]],
      },
      {
        id: 'objection',
        title: 'Derecho de oposición',
        paragraphs: [
          'Puedes oponerte en cualquier momento al tratamiento basado en intereses legítimos por motivos relacionados con tu situación particular. Para ello, escribe al responsable. Este dejará de tratar los datos salvo que demuestre motivos legítimos imperiosos que prevalezcan sobre tus derechos e intereses o que los necesite para formular, ejercer o defender reclamaciones.',
        ],
      },
    ],
  },
  de: {
    title: 'Datenschutzerklärung',
    updated: 'Aktualisiert am 19. Dezember 2026',
    kids: 'Für Kinder',
    summary:
      'Du kannst ohne Konto spielen. Das Spiel merkt sich auf deinem Handy oder Tablet, wie weit du gekommen bist. Du musst niemandem deinen Namen sagen oder verraten, wo du wohnst. Wenn du Hilfe brauchst oder das ganze Spiel freischalten möchtest, frag einen Erwachsenen.',
    controller: 'Wer ist verantwortlich?',
    introduction:
      'Daniel Vágner entwickelt Nebunny und ist für die Verarbeitung personenbezogener Daten im Spiel, auf daniel-vagner.dev/nebunny und beim Support verantwortlich. Er beantwortet Fragen von Eltern zum Datenschutz, auch zu den im Spiel eingesetzten Diensten.',
    registration:
      'Tschechische Unternehmensnummer 01673459 · im tschechischen Gewerberegister eingetragen',
    country: 'Tschechien',
    contents: 'Auf dieser Seite',
    back: 'Zurück zu den Kontaktdaten',
    sections: [
      {
        id: 'game',
        title: 'Spielen und Spielstand',
        paragraphs: [
          'Schon beim Start verbindet sich die Android-Version mit Unity-Servern für die Konfiguration und die Erfassung von Betriebsdaten (config.uca.cloud.unity3d.com und cdp.cloud.unity3d.com). Dabei sieht Unity die IP-Adresse des Geräts. Die Verbindung erfolgt auch ohne Kauf.',
          'Nebunny hat keine Registrierung, Werbung, Chats oder öffentlichen Profile. Das Spiel braucht keinen Zugriff auf Kontakte, Mikrofon, Kamera oder genauen Standort.',
          'Damit Sie weiterspielen können, speichert Nebunny den Fortschritt in den Missionen, Belohnungen, Kleidung, Aussehen des Raumschiffs, Ton, Steuerung, Sprache, Schwierigkeitsgrad und Freischaltung auf Ihrem Gerät. Der Entwickler speichert den Spielstand nicht auf eigenen Servern.',
          'Die lokalen Daten bleiben erhalten, bis sie überschrieben oder gelöscht werden. Wenn Sie unter Android die App-Daten löschen oder unter iOS die App löschen, geht der lokale Spielstand verloren. Sicherungskopien bei Apple oder Google können ihn wiederherstellen. Die Sicherungen verwalten Sie beim jeweiligen Anbieter. Das Löschen der App macht den Kauf nicht rückgängig.',
        ],
      },
      {
        id: 'purchases',
        title: 'Vollversion kaufen und wiederherstellen',
        paragraphs: [
          'Erwachsene können das Spiel durch einen einmaligen Kauf bei Google Play oder im App Store freischalten. Ist keine Freischaltung gespeichert, kann das Spiel bereits im Hauptmenü beim Store nach einem früheren Kauf fragen. Diese Prüfung ist kostenlos.',
          'Google oder Apple verwaltet Konto und Zahlung nach eigenen Datenschutzregeln. Der Entwickler erhält weder Kartennummer noch Passwort. Das Spiel verarbeitet über Unity In-App Purchasing (Unity IAP) Produktkennung, Kaufstatus, Beleg und Transaktionsnummer, um den Kauf zu prüfen, das Spiel freizuschalten und Käufe wiederherzustellen.',
          'Beim Kauf kann Unity auch Geräte-, Installations- und Sitzungskennungen, Gerätemodell, Betriebssystemversion, Sprache und das aus der IP-Adresse abgeleitete Land erhalten. Unity stellt die Verbindung zum Store her, verhindert Doppelbuchungen und erstellt Umsatzberichte. Dabei handelt Unity als Auftragsverarbeiter, bei eigenen Abrechnungen, Prüfungen und gesetzlichen Pflichten als eigenständig Verantwortlicher.',
          'Unity speichert IAP-Protokolle 30 Tage lang. Transaktionsdaten einschließlich der Transaktionsnummer bleiben so lange gespeichert, wie es für den Betrieb des Dienstes, die Vermeidung von Doppelbuchungen und Umsatzberichte nötig ist. Für das Konto im Store gelten die Speicherfristen des Anbieters.',
        ],
        links: [
          ['Unity IAP', sources.unity],
          ['Datenschutz für Spieler bei Unity', sources.player],
          ['Google', sources.google],
          ['App Store', sources.apple],
        ],
      },
      {
        id: 'children',
        title: 'Datenschutz für Kinder und Rechte der Eltern',
        paragraphs: [
          'Nebunny richtet sich auch an kleine Kinder. Kinder müssen keine zusätzlichen persönlichen Angaben machen, um mitzuspielen. Der Verantwortliche verkauft oder vermietet keine personenbezogenen Daten und verwendet sie nicht für gezielte Werbung. Im Spiel können Kinder keine Daten veröffentlichen oder anderen Spielern Nachrichten schicken.',
          'Der Verantwortliche verwendet technische Kennungen nur für die Verbindung, die Sicherheit und die Prüfung der Freischaltung. Er verknüpft sie nicht mit Supportanfragen und nutzt sie weder zur Profilbildung noch zur Kontaktaufnahme mit Kindern oder zur Verfolgung über mehrere Dienste hinweg.',
          'Der Support ist für Erwachsene bestimmt. Bitte schicken Sie keine persönlichen Angaben über Kinder. Erfährt der Verantwortliche, dass ein Kind dem Support personenbezogene Daten geschickt hat, löscht er diese unverzüglich und nutzt sie nicht für weitere Kontakte. Die sechsmonatige Frist für reguläre Anfragen gilt hier nicht.',
          'Eltern oder Sorgeberechtigte können per E-Mail Auskunft, Berichtigung oder Löschung verlangen und die weitere Erhebung oder Nutzung ablehnen. Nennen Sie bitte nur den Dienst und die zur Suche nötigen Umstände. Vor einer Auskunft prüft der Verantwortliche Ihre Berechtigung in angemessener Weise. Ist eine überprüfbare Einwilligung der Eltern gesetzlich vorgeschrieben, muss sie vorher vorliegen. Das Öffnen des Elternbereichs ersetzt sie nicht.',
        ],
      },
      {
        id: 'support',
        title: 'Nachrichten an den Support',
        paragraphs: [
          'Über das Formular erhält der Support Ihre E-Mail-Adresse, das Thema, die Nachricht und die Seitensprache. Bei direkten E-Mails erhält er auch Angaben Ihres E-Mail-Programms. Google verarbeitet die Post über Gmail. Der Verantwortliche veröffentlicht die Nachrichten nicht und nutzt sie nicht für Werbung.',
          'Die Kontaktaufnahme ist freiwillig. Ohne E-Mail-Adresse und Beschreibung kann der Support Ihre Anfrage nicht beantworten. Bitte schicken Sie keine Passwörter, Kartendaten oder vollständigen Kaufbelege.',
          'Der Verantwortliche löscht reguläre Nachrichten spätestens 6 Monate nach Klärung der Anfrage. So kann der Support bei erneutem Auftreten des Problems an die frühere Lösung anknüpfen. Bei einem konkreten Streitfall oder einer gesetzlichen Pflicht bewahrt der Verantwortliche nur nötige Unterlagen bis zum Ende des Streits oder der gesetzlichen Aufbewahrungsfrist auf.',
        ],
      },
      {
        id: 'website',
        title: 'Website und Sicherheit',
        paragraphs: [
          'Vercel Inc. betreibt die Website und das Formular. Beim Besuch, beim Abspielen eines Videos oder beim Absenden des Formulars erhält Vercel IP-Adresse, Zeitpunkt, aufgerufene Adresse sowie Browser- und Systeminformationen. Sie dienen der Auslieferung, Fehlersuche und Abwehr von Missbrauch. Die Verbindung ist über HTTPS verschlüsselt.',
          'Auf der Supportseite prüft Vercel BotID Basic technische Browsersignale, Anfrage-Header und das Ergebnis einer automatischen Prüfung zum Schutz vor Spam. Bei einer Sperre können Sie dem Support direkt eine E-Mail schicken. Der Zähler für Anfragen pro IP-Adresse im Arbeitsspeicher läuft nach 10 Minuten ohne weiteren Versuch ab.',
          'Die in den Vercel-Übersichten verfügbaren Betriebsdaten bleiben je nach Tarif und Art bis zu 30 Tage erhalten. Vercel kann gesonderte Sicherheitsprotokolle für die Untersuchung eines Vorfalls aufbewahren.',
          'Die Nebunny-Seiten verwenden keine Werbe- oder Analyse-Cookies, Vercel Analytics oder Speed Insights. Der Browser speichert Ihre manuelle Wahl des hellen oder dunklen Modus unter dv.theme, bis Sie sie ändern oder die Websitedaten löschen. Der Parameter lang in der Adresse bestimmt die Sprache. Videos kommen direkt von dieser Website.',
        ],
        links: [['Datenschutz bei Vercel', sources.hosting]],
      },
      {
        id: 'grounds',
        title: 'Rechtsgrundlagen und internationale Übermittlung',
        paragraphs: [
          'Nach Art. 6 Abs. 1 Buchst. b DSGVO verarbeitet der Verantwortliche Daten zur Erfüllung des Vertrags mit dem Käufer, insbesondere für Freischaltung, Wiederherstellung und zugehörigen Support. Buchst. c gilt für gesetzliche Pflichten wie die Bearbeitung von Anträgen zur Ausübung Ihrer Rechte.',
          'Nach Buchst. f hat der Verantwortliche berechtigte Interessen am sicheren und zuverlässigen Betrieb, der Prüfung bestehender Freischaltungen, der Vermeidung von Doppelbuchungen und Spam, der Beantwortung allgemeiner Anfragen und der Rechtsverteidigung. Er stützt sich nur darauf, wenn Ihre Interessen und Rechte, insbesondere die eines Kindes, nicht überwiegen.',
          'Die genannten Anbieter können Daten außerhalb des Europäischen Wirtschaftsraums verarbeiten, insbesondere in den USA. Für Übermittlungen durch den Verantwortlichen gelten je nach Empfänger Angemessenheitsbeschlüsse der Europäischen Kommission einschließlich des EU-US-Datenschutzrahmens für zertifizierte Empfänger oder Standardvertragsklauseln der Kommission mit gegebenenfalls ergänzenden Maßnahmen. Informationen und eine Kopie der Garantien erhalten Sie auf Anfrage.',
        ],
        links: [
          ['Vercel', sources.vercelTransfers],
          ['Google', sources.googleTransfers],
          ['Unity', sources.unityTransfers],
        ],
      },
      {
        id: 'rights',
        title: 'Ihre Rechte',
        paragraphs: [
          'Sie können Auskunft, eine Kopie, Berichtigung, Löschung oder Einschränkung der Verarbeitung verlangen. Unter den Voraussetzungen der DSGVO können Sie für bereitgestellte Daten bei automatisierter Verarbeitung auf Grundlage eines Vertrags oder einer Einwilligung Datenübertragbarkeit verlangen. Eine Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen.',
          'Der Verantwortliche trifft keine ausschließlich automatisierten Entscheidungen mit rechtlicher oder ähnlich erheblicher Wirkung. Nutzen Sie die obigen Kontaktdaten auch für Anfragen zu seinen Auftragsverarbeitern. Nach der DSGVO antwortet der Verantwortliche innerhalb eines Monats. Falls Anzahl oder Komplexität der Anträge bis zu zwei weitere Monate erfordern, begründet er dies innerhalb des ersten Monats.',
          'Sie können sich bei einer zuständigen Datenschutzbehörde beschweren, etwa an Ihrem Wohnort, Arbeitsort oder am Ort des mutmaßlichen Verstoßes. In Tschechien ist dies das Amt für den Schutz personenbezogener Daten.',
        ],
        links: [['Tschechische Datenschutzbehörde', sources.authority]],
      },
      {
        id: 'objection',
        title: 'Widerspruchsrecht',
        paragraphs: [
          'Sie können aus Gründen Ihrer besonderen Situation jederzeit der Verarbeitung auf Grundlage berechtigter Interessen widersprechen. Schreiben Sie dazu dem Verantwortlichen eine E-Mail. Er stellt die Verarbeitung ein, es sei denn, er weist zwingende schutzwürdige Gründe nach, die Ihre Interessen und Rechte überwiegen, oder benötigt die Daten zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen.',
        ],
      },
    ],
  },
  en: {
    title: 'Privacy policy',
    updated: 'Updated 19 December 2026',
    kids: 'For young players',
    summary:
      'You can play without an account. The game remembers how far you got on your phone or tablet. You don’t have to tell anyone your name or where you live. If you need help or want the full game, ask a grown-up.',
    controller: 'Who is responsible for your data?',
    introduction:
      'Daniel Vágner develops Nebunny and is the data controller for the game, the website at daniel-vagner.dev/nebunny and player support. Parents can contact him about privacy, including questions about services the game uses.',
    registration: 'Czech business ID 01673459 · registered in the Czech Trade Register',
    country: 'Czechia',
    contents: 'On this page',
    back: 'Back to contact details',
    sections: [
      {
        id: 'game',
        title: 'Playing and saving progress',
        paragraphs: [
          'On startup, the Android version connects to Unity servers for configuration and operational data collection (config.uca.cloud.unity3d.com and cdp.cloud.unity3d.com). Unity sees the device IP address when it connects, even without a purchase.',
          'Nebunny has no sign-up, ads, chat or public profiles. Playing does not require access to your contacts, microphone, camera or precise location.',
          'The game saves mission progress, rewards, outfits, ship appearance, sound, controls, language, difficulty and unlock status on your device so you can pick up where you left off. The game does not upload your progress to the developer’s servers.',
          'Local data stays until overwritten or deleted. Clear app storage on Android or delete the app on iOS to remove local progress. Your Apple or Google backups may restore this data. Manage backups with the respective provider. Deleting the game does not cancel a purchase.',
        ],
      },
      {
        id: 'purchases',
        title: 'Purchasing and restoring the full game',
        paragraphs: [
          'An adult can unlock the full game with a one-time purchase through Google Play or the App Store. If no unlock is saved, the game may contact the store from the main menu to check for a previous purchase. This check is free.',
          'Google or Apple manages your account and payment under its own policy. The developer does not receive your card number or password. Through Unity In-App Purchasing (Unity IAP), the game uses the product ID, purchase status, receipt and transaction ID to verify, unlock and restore the game.',
          'When processing a purchase, Unity may also receive device, installation and session identifiers, device model, operating system version, language and country inferred from the IP address. Unity connects the game to the store, prevents duplicate processing and produces revenue reports. It acts as a processor for these technical services and as a separate controller for its own billing, audits and legal obligations.',
          'Unity keeps IAP service logs for 30 days and transaction data, including the transaction ID, as long as needed for service operation, deduplication and revenue reports. Records in your store account follow that store’s retention policy.',
        ],
        links: [
          ['Unity IAP', sources.unity],
          ['Unity player privacy', sources.player],
          ['Google', sources.google],
          ['App Store', sources.apple],
        ],
      },
      {
        id: 'children',
        title: 'Children’s privacy and parental choices',
        paragraphs: [
          'Nebunny is for families, including young children. The game does not require children to share more personal information than necessary to play. The controller does not sell or rent personal data or use it for targeted advertising. Players cannot post information publicly or message other players in the game.',
          'The controller uses technical identifiers only to establish connections, maintain security and verify unlocks. The controller does not link these identifiers to support records or use them to profile children, contact them or track them across services.',
          'Support is for adults. Please leave out personal details about children. As soon as the controller becomes aware that a child has sent personal information to support, that information is deleted without undue delay and is never used to contact the child again. The six-month retention period for ordinary support does not apply.',
          'A parent or legal guardian can email the controller to review, correct or delete their child’s information and refuse further collection or use. Please identify only the service and circumstances needed to locate records. The controller takes reasonable steps to verify your authority before sharing information. Where the law requires verifiable parental consent, it must be obtained in advance. Opening the parents’ area does not provide that consent.',
        ],
      },
      {
        id: 'support',
        title: 'Support messages',
        paragraphs: [
          'The form sends your email address, topic, message and page language to Nebunny support. Direct emails also include details added by your email app. Google handles the mail through Gmail. The controller does not publish messages or use them for marketing.',
          'Contact is optional. To reply to a form submission, Nebunny support needs your email address and a description of the issue. Leave out passwords, card details and full receipts.',
          'The controller deletes routine correspondence within 6 months of resolving the request. This lets support follow up on a previous solution if the problem returns. For a specific dispute or legal duty, the controller keeps only the necessary records until the dispute ends or the legal retention period expires.',
        ],
      },
      {
        id: 'website',
        title: 'Website and security',
        paragraphs: [
          'Vercel Inc. hosts the site and support form. When you visit, play a video or send the form, Vercel receives your IP address, request time, requested URL and browser and operating system information. These help deliver content, diagnose problems and prevent abuse. The website uses HTTPS encryption.',
          'On the support page Vercel BotID Basic checks browser signals, request headers and the result of an automatic challenge to prevent spam. If your message is blocked, you can email support directly. The server’s in-memory counter per IP expires after 10 minutes without another attempt.',
          'Operational records visible in Vercel dashboards are kept for up to 30 days depending on plan and record type. Vercel may retain separate security records to investigate incidents.',
          'The Nebunny pages do not use advertising or analytics cookies, Vercel Analytics or Speed Insights. Your browser stores your manual light or dark preference under dv.theme until you change it or clear site data. The lang parameter in the URL selects the language. Videos play directly from this site.',
        ],
        links: [['Vercel privacy notice', sources.hosting]],
      },
      {
        id: 'grounds',
        title: 'Legal bases and international transfers',
        paragraphs: [
          'Under Article 6(1)(b) GDPR, the controller processes data needed to perform the contract with the purchaser, including providing and restoring the purchase and related support. Article 6(1)(c) covers legal obligations such as responding to requests to exercise your rights.',
          'Under Article 6(1)(f), the controller has legitimate interests in running a reliable and secure service, checking existing unlocks, preventing duplicates and spam, answering general questions and defending legal claims. These interests justify processing only where your interests and rights, especially a child’s, do not override them.',
          'The providers listed above may process data outside the European Economic Area, particularly in the United States. For transfers made by the controller, safeguards depend on the recipient. They include European Commission adequacy decisions such as the EU–US Data Privacy Framework for certified recipients, or the Commission’s standard contractual clauses and supplementary measures where needed. Contact the controller for details and a copy of the relevant safeguards.',
        ],
        links: [
          ['Vercel', sources.vercelTransfers],
          ['Google', sources.googleTransfers],
          ['Unity', sources.unityTransfers],
        ],
      },
      {
        id: 'rights',
        title: 'Your rights',
        paragraphs: [
          'You may request access, a copy, correction, erasure or restriction of processing. Under the conditions of the GDPR, you may request portability of data you supplied for automated processing based on contract or consent. You may withdraw any consent at any time without affecting the lawfulness of earlier processing.',
          'The controller does not make solely automated decisions with legal or similarly significant effects on you. Use the contacts above to exercise your rights, including for data handled by the controller’s processors. Under the GDPR, the controller responds within one month. If the number or complexity of requests requires up to two extra months, the controller will explain why within the first month.',
          'You can complain to a competent data protection authority, for example where you live or work or where the alleged infringement occurred. In Czechia this is the Office for Personal Data Protection.',
        ],
        links: [['Czech Office for Personal Data Protection', sources.authority]],
      },
      {
        id: 'objection',
        title: 'Right to object',
        paragraphs: [
          'You may object at any time to processing based on legitimate interests for reasons relating to your particular situation. Email the controller to object. Processing will stop unless the controller demonstrates compelling legitimate grounds that override your rights and interests or needs the information to establish, exercise or defend legal claims.',
        ],
      },
    ],
  },
};
