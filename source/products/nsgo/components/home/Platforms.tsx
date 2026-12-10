// The hero's picture: every platform NSGo runs on as a tile in the shape of
// its device or surface, taking turns being lit with a line below naming what draws it.
import type { JSX } from '@solidjs/web';
import { createMemo, createSignal, For, onSettled, Show } from 'solid-js';
import { asSiteLang, type SiteLang } from '../../../../src/locales';
import { platformName, platforms } from '../../lib/platforms';
import Icon from '../../../../src/components/Icon';
import HeroField from './HeroField';

type PlatformWords = {
  runsOn: string;
  experimental: string;
  miniGame: string;
  harmonyos: string;
  drawsWith: [string, string];
};

const allWords: Record<SiteLang, PlatformWords> = {
  en: {
    runsOn: 'Runs on',
    experimental: 'Experimental: mini programs hold an app to 2 MB, which larger apps exceed for now.',
    miniGame: 'Experimental: as a mini program, held to 2 MB, which larger apps exceed for now, and as a mini game.',
    harmonyos: 'Experimental: ArkUI draws a first set of views, and you sign the package yourself to install it on a phone.',
    drawsWith: [' draws with ', ''],
  },
  zh: {
    runsOn: '运行于',
    experimental: '试验性：小程序限制应用在 2 MB 以内，较大的应用暂时会超出。',
    miniGame: '试验性：可做小程序，限制应用在 2 MB 以内，较大的应用暂时会超出；也可做小游戏。',
    harmonyos: '试验性：ArkUI 只绘制首批视图，安装包需要自行签名才能装到手机上。',
    drawsWith: [' 上由 ', ' 绘制'],
  },
  'zh-tw': {
    runsOn: '執行於',
    experimental: '實驗性：小程式限制應用在 2 MB 以內，較大的應用暫時會超出限制。',
    miniGame: '實驗性：可做小程式，限制應用在 2 MB 以內，較大的應用暫時會超出限制；也可做小遊戲。',
    harmonyos: '實驗性：ArkUI 僅繪製首批視圖，安裝包需自行簽章才能安裝到手機上。',
    drawsWith: [' 上由 ', ' 繪製'],
  },
  ja: {
    runsOn: '対応プラットフォーム',
    experimental: '実験的：ミニプログラムはアプリサイズの上限が 2 MB のため、大規模なアプリは現在超過します。',
    miniGame: '実験的：ミニプログラム（アプリサイズの上限が 2 MB のため、大規模なアプリは現在超過します）とミニゲームとして動作します。',
    harmonyos: '実験的：ArkUI が初期ビュー群を描画します。端末へインストールするにはパッケージへの自己署名が必要です。',
    drawsWith: [' は ', ' で描画'],
  },
  ko: {
    runsOn: '지원 플랫폼',
    experimental: '실험적: 미니 프로그램은 앱 크기를 2 MB로 제한하므로 큰 앱은 현재 이를 초과합니다.',
    miniGame: '실험적: 미니 프로그램(앱 크기를 2 MB로 제한하므로 큰 앱은 현재 이를 초과합니다)과 미니 게임으로 실행됩니다.',
    harmonyos: '실험적: ArkUI가 초기 뷰 집합을 그리며, 휴대전화에 설치하려면 패키지에 직접 서명해야 합니다.',
    drawsWith: ['에서는 ', ' 사용'],
  },
  es: {
    runsOn: 'Se ejecuta en',
    experimental: 'Experimental: los miniprogramas limitan la app a 2 MB, algo que las apps más grandes superan por ahora.',
    miniGame: 'Experimental: como miniprograma, limitado a 2 MB, algo que las apps más grandes superan por ahora, y como minijuego.',
    harmonyos: 'Experimental: ArkUI dibuja un primer conjunto de vistas y debes firmar el paquete tú mismo para instalarlo en un teléfono.',
    drawsWith: [' dibuja con ', ''],
  },
  fr: {
    runsOn: 'Fonctionne sur',
    experimental: 'Expérimental : les mini-programmes limitent une app à 2 Mo, ce que les plus grandes apps dépassent pour l’instant.',
    miniGame: 'Expérimental : en mini-programme, limité à 2 Mo, ce que les plus grandes apps dépassent pour l’instant, et en mini-jeu.',
    harmonyos: 'Expérimental : ArkUI dessine un premier ensemble de vues et vous devez signer vous-même le paquet pour l’installer sur un téléphone.',
    drawsWith: [' s’affiche avec ', ''],
  },
  de: {
    runsOn: 'Läuft auf',
    experimental: 'Experimentell: Mini-Programme begrenzen Apps auf 2 MB, was größere Apps derzeit überschreiten.',
    miniGame: 'Experimentell: als Mini-Programm, auf 2 MB begrenzt, was größere Apps derzeit überschreiten, und als Mini-Spiel.',
    harmonyos: 'Experimentell: ArkUI zeichnet eine erste Auswahl an Views; zum Installieren auf einem Telefon signierst du das Paket selbst.',
    drawsWith: [' zeichnet mit ', ''],
  },
  pt: {
    runsOn: 'Roda em',
    experimental: 'Experimental: miniprogramas limitam o app a 2 MB, o que apps maiores ultrapassam por enquanto.',
    miniGame: 'Experimental: como miniprograma, limitado a 2 MB, o que apps maiores ultrapassam por enquanto, e como minijogo.',
    harmonyos: 'Experimental: ArkUI desenha um primeiro conjunto de views e você mesmo assina o pacote para instalá-lo no celular.',
    drawsWith: [' desenha com ', ''],
  },
  ru: {
    runsOn: 'Работает на',
    experimental: 'Экспериментально: мини-программы ограничивают размер приложения до 2 МБ, что крупные приложения пока превышают.',
    miniGame: 'Экспериментально: как мини-программа с лимитом 2 МБ, который крупные приложения пока превышают, и как мини-игра.',
    harmonyos: 'Экспериментально: ArkUI отрисовывает первый набор представлений, а пакет для установки на телефон нужно подписывать самостоятельно.',
    drawsWith: [' рисует через ', ''],
  },
  it: {
    runsOn: 'Funziona su',
    experimental: 'Sperimentale: i mini-programmi limitano le app a 2 MB, soglia che le app più grandi al momento superano.',
    miniGame: 'Sperimentale: come mini-programma, limitato a 2 MB, soglia che le app più grandi al momento superano, e come mini-gioco.',
    harmonyos: 'Sperimentale: ArkUI disegna un primo insieme di viste e devi firmare tu il pacchetto per installarlo su un telefono.',
    drawsWith: [' disegna con ', ''],
  },
  vi: {
    runsOn: 'Chạy trên',
    experimental: 'Thử nghiệm: ứng dụng mini giới hạn dung lượng 2 MB, mà các ứng dụng lớn hiện đang vượt quá.',
    miniGame: 'Thử nghiệm: dưới dạng ứng dụng mini, giới hạn 2 MB mà các ứng dụng lớn hiện đang vượt quá, và dưới dạng mini game.',
    harmonyos: 'Thử nghiệm: ArkUI hiển thị tập giao diện đầu tiên và bạn cần tự ký gói cài đặt để đưa lên điện thoại.',
    drawsWith: [' vẽ bằng ', ''],
  },
  id: {
    runsOn: 'Berjalan di',
    experimental: 'Eksperimental: program mini membatasi ukuran aplikasi hingga 2 MB, yang saat ini masih terlampaui oleh aplikasi besar.',
    miniGame: 'Eksperimental: sebagai program mini, dibatasi 2 MB yang saat ini masih terlampaui oleh aplikasi besar, dan sebagai game mini.',
    harmonyos: 'Eksperimental: ArkUI menggambar himpunan tampilan awal, dan Anda perlu menandatangani paketnya sendiri untuk memasangnya di ponsel.',
    drawsWith: [' digambar dengan ', ''],
  },
  tr: {
    runsOn: 'Çalıştığı platformlar',
    experimental: 'Deneysel: mini programlar uygulamaları 2 MB ile sınırlar; daha büyük uygulamalar şimdilik bunu aşar.',
    miniGame: 'Deneysel: 2 MB ile sınırlı bir mini program olarak (daha büyük uygulamalar şimdilik bunu aşar) ve bir mini oyun olarak.',
    harmonyos: 'Deneysel: ArkUI ilk görünüm kümesini çizer; telefona yüklemek için paketi kendiniz imzalarsınız.',
    drawsWith: [' ', ' ile çizer'],
  },
};

type Shape = 'window' | 'browser' | 'phone' | 'clip' | 'watch' | 'tv' | 'capsule';
const tiles: Record<string, { shape: Shape; x: number; y: number; w: number; h: number; controls?: 'left' | 'right' }> = {
  macOS: { shape: 'window', controls: 'left', x: 0, y: 0, w: 196, h: 88 },
  Windows: { shape: 'window', controls: 'right', x: 0, y: 100, w: 196, h: 88 },
  Linux: { shape: 'window', controls: 'right', x: 0, y: 200, w: 196, h: 88 },
  iOS: { shape: 'phone', x: 210, y: 0, w: 96, h: 88 },
  HarmonyOS: { shape: 'phone', x: 210, y: 100, w: 96, h: 88 },
  Android: { shape: 'phone', x: 210, y: 200, w: 96, h: 88 },
  tvOS: { shape: 'tv', x: 320, y: 0, w: 212, h: 82 },
  watchOS: { shape: 'watch', x: 544, y: 0, w: 96, h: 88 },
  'App Clips': { shape: 'clip', x: 326, y: 100, w: 90, h: 88 },
  Web: { shape: 'browser', x: 432, y: 100, w: 208, h: 88 },
  WeChat: { shape: 'capsule', x: 320, y: 200, w: 154, h: 38 },
  QQ: { shape: 'capsule', x: 486, y: 200, w: 154, h: 38 },
  Alipay: { shape: 'capsule', x: 320, y: 250, w: 154, h: 38 },
  Douyin: { shape: 'capsule', x: 486, y: 250, w: 154, h: 38 },
};

export function Platforms(props: { lang: string }): JSX.Element {
  const lang = createMemo(() => asSiteLang(props.lang));
  const words = createMemo(() => allWords[lang()]);
  const [lit, setLit] = createSignal<number>(-1);
  let held = false;

  onSettled(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setLit(0);
      return;
    }
    let intervalId: number | undefined;
    const timeoutId = window.setTimeout(() => {
      setLit((prev) => (prev < 0 ? 0 : prev));
      intervalId = window.setInterval(() => {
        if (held) return;
        setLit((prev) => (prev + 1) % platforms.length);
      }, 2200);
    }, 900);
    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  });

  return (
    <>
      <HeroField />
      <div class="board">
        <ul class="tiles" aria-label={words().runsOn}>
          <For each={platforms}>
            {(platform, index) => {
              const tile = tiles[platform.name]!;
              const nameParts = () => platformName(platform, lang()).split(/(?=OS$)/);
              return (
                <li
                  class={{
                    tile: true,
                    [`tile--${tile.shape}`]: true,
                    [`tile--controls-${tile.controls}`]: Boolean(tile.controls),
                    'is-lit': lit() === index(),
                  }}
                  style={{
                    '--i': String(index()),
                    '--x': String(tile.x),
                    '--y': String(tile.y),
                    '--w': String(tile.w),
                    '--h': String(tile.h),
                  }}
                  tabindex={platform.experimental ? 0 : undefined}
                  aria-describedby={platform.experimental ? `tile-tip-${index()}` : undefined}
                  onPointerEnter={() => {
                    held = true;
                    setLit(index());
                  }}
                  onPointerLeave={() => {
                    held = false;
                  }}
                >
                  <Icon name={platform.icon} size={18} />
                  <span class="tile__name">
                    <For each={nameParts()}>
                      {(part, i) => (i() ? <><wbr />{part}</> : part)}
                    </For>
                  </span>
                  <Show when={platform.experimental}>
                    <span class="tile__mark" />
                    <span class="tile__tip" role="tooltip" id={`tile-tip-${index()}`}>
                      {platform.kind !== 'mini'
                        ? words().harmonyos
                        : platform.miniGame
                          ? words().miniGame
                          : words().experimental}
                    </span>
                  </Show>
                </li>
              );
            }}
          </For>
        </ul>
        <div class="board__lines" aria-hidden="true">
          <For each={platforms}>
            {(platform, index) => (
              <p class={{ board__line: true, 'is-lit': lit() === index() }}>
                <strong>{platformName(platform, lang())}</strong>
                {words().drawsWith[0]}
                <span>{platform.stack}</span>
                {words().drawsWith[1]}
              </p>
            )}
          </For>
        </div>
      </div>
    </>
  );
}

export default Platforms;
