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
  miniGameBadge: string;
  harmonyos: string;
  drawsWith: [string, string];
};

const allWords: Record<SiteLang, PlatformWords> = {
  en: {
    runsOn: 'Runs on',
    experimental: 'Experimental: Go apps run as mini programs, with large apps automatically split across subpackages to fit the 2 MB main package.',
    miniGame: 'Experimental: runs as a mini program (automatically split across subpackages for the 2 MB main package) and as a mini game.',
    miniGameBadge: 'Games',
    harmonyos: 'Experimental: ArkUI draws a first set of views, and you sign the package yourself to install it on a phone.',
    drawsWith: [' draws with ', ''],
  },
  zh: {
    runsOn: '运行于',
    experimental: '试验性：Go 应用可作为小程序运行，较大应用会自动分包，不再受 2 MB 首包限制。',
    miniGame: '试验性：可做小程序（自动分包解决 2 MB 首包限制），也可做小游戏。',
    miniGameBadge: '小游戏',
    harmonyos: '试验性：ArkUI 只绘制首批视图，安装包需要自行签名才能装到手机上。',
    drawsWith: [' 上由 ', ' 绘制'],
  },
  'zh-tw': {
    runsOn: '執行於',
    experimental: '實驗性：Go 應用可作為小程式執行，較大的應用會自動分包，不再受 2 MB 主包限制。',
    miniGame: '實驗性：可做小程式（自動分包解決 2 MB 主包限制），也可做小遊戲。',
    miniGameBadge: '小遊戲',
    harmonyos: '實驗性：ArkUI 僅繪製首批視圖，安裝包需自行簽章才能安裝到手機上。',
    drawsWith: [' 上由 ', ' 繪製'],
  },
  ja: {
    runsOn: '対応プラットフォーム',
    experimental: '実験的：Go アプリをミニプログラムとして実行でき、大規模なアプリも自動サブパッケージ分割で 2 MB のメインパッケージ上限に収まります。',
    miniGame: '実験的：ミニプログラム（自動サブパッケージ分割で 2 MB のメインパッケージ上限に対応）とミニゲームの両方として動作します。',
    miniGameBadge: 'ゲーム',
    harmonyos: '実験的：ArkUI が初期ビュー群を描画します。端末へインストールするにはパッケージへの自己署名が必要です。',
    drawsWith: [' は ', ' で描画'],
  },
  ko: {
    runsOn: '지원 플랫폼',
    experimental: '실험적: Go 앱을 미니 프로그램으로 실행하며, 큰 앱도 자동 서브패키지 분할로 2 MB 메인 패키지 제한에 맞춥니다.',
    miniGame: '실험적: 미니 프로그램(자동 서브패키지 분할로 2 MB 메인 패키지 제한 해결)과 미니 게임으로 모두 실행됩니다.',
    miniGameBadge: '게임',
    harmonyos: '실험적: ArkUI가 초기 뷰 집합을 그리며, 휴대전화에 설치하려면 패키지에 직접 서명해야 합니다.',
    drawsWith: ['에서는 ', ' 사용'],
  },
  es: {
    runsOn: 'Se ejecuta en',
    experimental: 'Experimental: las apps en Go funcionan como miniprogramas y las más grandes se dividen automáticamente en subpaquetes para cumplir el límite de 2 MB del paquete principal.',
    miniGame: 'Experimental: funciona como miniprograma (con división automática en subpaquetes para el límite de 2 MB) y como minijuego.',
    miniGameBadge: 'Juegos',
    harmonyos: 'Experimental: ArkUI dibuja un primer conjunto de vistas y debes firmar el paquete tú mismo para instalarlo en un teléfono.',
    drawsWith: [' dibuja con ', ''],
  },
  fr: {
    runsOn: 'Fonctionne sur',
    experimental: 'Expérimental : les apps Go tournent en mini-programmes, et les plus grandes sont découpées automatiquement en sous-paquets pour respecter la limite de 2 Mo du paquet principal.',
    miniGame: 'Expérimental : fonctionne en mini-programme (découpage automatique en sous-paquets pour la limite de 2 Mo) et en mini-jeu.',
    miniGameBadge: 'Jeux',
    harmonyos: 'Expérimental : ArkUI dessine un premier ensemble de vues et vous devez signer vous-même le paquet pour l’installer sur un téléphone.',
    drawsWith: [' s’affiche avec ', ''],
  },
  de: {
    runsOn: 'Läuft auf',
    experimental: 'Experimentell: Go-Apps laufen als Mini-Programme; größere Apps werden automatisch auf Unterpakete aufgeteilt, um das 2-MB-Hauptpaket-Limit einzuhalten.',
    miniGame: 'Experimentell: läuft als Mini-Programm (mit automatischer Unterpaket-Aufteilung für das 2-MB-Limit) und als Mini-Spiel.',
    miniGameBadge: 'Spiele',
    harmonyos: 'Experimentell: ArkUI zeichnet eine erste Auswahl an Views; zum Installieren auf einem Telefon signierst du das Paket selbst.',
    drawsWith: [' zeichnet mit ', ''],
  },
  pt: {
    runsOn: 'Roda em',
    experimental: 'Experimental: apps em Go rodam como miniprogramas, e apps maiores são divididos automaticamente em subpacotes para caber no pacote principal de 2 MB.',
    miniGame: 'Experimental: roda como miniprograma (com divisão automática em subpacotes para o limite de 2 MB) e como minijogo.',
    miniGameBadge: 'Jogos',
    harmonyos: 'Experimental: ArkUI desenha um primeiro conjunto de views e você mesmo assina o pacote para instalá-lo no celular.',
    drawsWith: [' desenha com ', ''],
  },
  ru: {
    runsOn: 'Работает на',
    experimental: 'Экспериментально: приложения на Go работают как мини-программы, а крупные приложения автоматически разбиваются на подпакеты, чтобы уложиться в лимит 2 МБ основного пакета.',
    miniGame: 'Экспериментально: работает как мини-программа (с автоматическим разбиением на подпакеты для лимита 2 МБ) и как мини-игра.',
    miniGameBadge: 'Игры',
    harmonyos: 'Экспериментально: ArkUI отрисовывает первый набор представлений, а пакет для установки на телефон нужно подписывать самостоятельно.',
    drawsWith: [' рисует через ', ''],
  },
  it: {
    runsOn: 'Funziona su',
    experimental: 'Sperimentale: le app in Go girano come mini-programmi e le app più grandi vengono suddivise automaticamente in sottopacchetti per restare nel limite di 2 MB del pacchetto principale.',
    miniGame: 'Sperimentale: gira come mini-programma (con suddivisione automatica in sottopacchetti per il limite di 2 MB) e come mini-gioco.',
    miniGameBadge: 'Giochi',
    harmonyos: 'Sperimentale: ArkUI disegna un primo insieme di viste e devi firmare tu il pacchetto per installarlo su un telefono.',
    drawsWith: [' disegna con ', ''],
  },
  vi: {
    runsOn: 'Chạy trên',
    experimental: 'Thử nghiệm: ứng dụng Go chạy như ứng dụng mini, tự động tách gói phụ cho các ứng dụng lớn để đáp ứng giới hạn 2 MB của gói chính.',
    miniGame: 'Thử nghiệm: chạy như ứng dụng mini (tự động tách gói phụ cho giới hạn 2 MB của gói chính) và như mini game.',
    miniGameBadge: 'Game',
    harmonyos: 'Thử nghiệm: ArkUI hiển thị tập giao diện đầu tiên và bạn cần tự ký gói cài đặt để đưa lên điện thoại.',
    drawsWith: [' vẽ bằng ', ''],
  },
  id: {
    runsOn: 'Berjalan di',
    experimental: 'Eksperimental: aplikasi Go berjalan sebagai program mini, dengan pemecahan subpaket otomatis untuk aplikasi besar agar sesuai batas 2 MB paket utama.',
    miniGame: 'Eksperimental: berjalan sebagai program mini (dengan pemecahan subpaket otomatis untuk batas 2 MB paket utama) dan sebagai game mini.',
    miniGameBadge: 'Game',
    harmonyos: 'Eksperimental: ArkUI menggambar himpunan tampilan awal, dan Anda perlu menandatangani paketnya sendiri untuk memasangnya di ponsel.',
    drawsWith: [' digambar dengan ', ''],
  },
  tr: {
    runsOn: 'Çalıştığı platformlar',
    experimental: 'Deneysel: Go uygulamaları mini program olarak çalışır; büyük uygulamalar 2 MB ana paket sınırına uymak için otomatik olarak alt paketlere bölünür.',
    miniGame: 'Deneysel: 2 MB ana paket sınırı için otomatik alt paket bölmeli bir mini program olarak ve bir mini oyun olarak çalışır.',
    miniGameBadge: 'Oyun',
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
                  <Show when={platform.miniGame}>
                    <span class="tile__game">
                      <Icon name="gamepad" size={12} />
                      <span class="tile__game-text">{words().miniGameBadge}</span>
                    </span>
                  </Show>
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
