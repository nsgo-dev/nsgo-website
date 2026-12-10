// Real screens of the gallery: desktop layout in a window and phone layout
// before it, in the page's language (zh or en) and both appearances.
import type { JSX } from '@solidjs/web';
import { createMemo, For } from 'solid-js';
import { asSiteLang, type SiteLang } from '../../../../src/locales';

const alts: Record<SiteLang, { desktop: string; phone: string }> = {
  en: {
    desktop: 'The NSGo gallery’s Stocks demo in its desktop layout, on the web backend',
    phone: 'The NSGo gallery’s components in its phone layout, on the web backend',
  },
  zh: {
    desktop: 'NSGo Gallery 的股票演示，桌面布局，运行在 Web 后端',
    phone: 'NSGo Gallery 的组件列表，手机布局，运行在 Web 后端',
  },
  'zh-tw': {
    desktop: 'NSGo Gallery 的股票示範，桌面版面，執行於 Web 後端',
    phone: 'NSGo Gallery 的元件清單，手機版面，執行於 Web 後端',
  },
  ja: {
    desktop: 'Web バックエンド上で動作する NSGo Gallery のデスクトップ版 Stocks デモ',
    phone: 'Web バックエンド上で動作する NSGo Gallery のモバイル版コンポーネント一覧',
  },
  ko: {
    desktop: '웹 백엔드에서 실행되는 NSGo Gallery 데스크톱 레이아웃의 Stocks 데모',
    phone: '웹 백엔드에서 실행되는 NSGo Gallery 모바일 레이아웃의 컴포넌트 목록',
  },
  es: {
    desktop: 'Demo de bolsa de NSGo Gallery en diseño de escritorio, sobre el backend web',
    phone: 'Componentes de NSGo Gallery en diseño móvil, sobre el backend web',
  },
  fr: {
    desktop: 'Démo Bourse de NSGo Gallery en disposition bureau, sur le backend web',
    phone: 'Composants de NSGo Gallery en disposition mobile, sur le backend web',
  },
  de: {
    desktop: 'Die Aktien-Demo der NSGo-Galerie im Desktop-Layout auf dem Web-Backend',
    phone: 'Die Komponenten der NSGo-Galerie im Mobil-Layout auf dem Web-Backend',
  },
  pt: {
    desktop: 'Demonstração de ações da galeria NSGo em layout desktop, no backend web',
    phone: 'Componentes da galeria NSGo em layout mobile, no backend web',
  },
  ru: {
    desktop: 'Демонстрация котировок в галерее NSGo для десктопа на веб-бэкенде',
    phone: 'Компоненты галереи NSGo в мобильной раскладке на веб-бэкенде',
  },
  it: {
    desktop: 'La demo Borsa della galleria NSGo in layout desktop, sul backend web',
    phone: 'I componenti della galleria NSGo in layout mobile, sul backend web',
  },
  vi: {
    desktop: 'Bản demo chứng khoán của NSGo Gallery ở bố cục máy tính, trên backend web',
    phone: 'Các thành phần của NSGo Gallery ở bố cục điện thoại, trên backend web',
  },
  id: {
    desktop: 'Demo Saham dari galeri NSGo dalam tata letak desktop, di backend web',
    phone: 'Komponen galeri NSGo dalam tata letak ponsel, di backend web',
  },
  tr: {
    desktop: 'Web arka ucunda masaüstü düzeninde NSGo galerisi Borsa demosu',
    phone: 'Web arka ucunda telefon düzeninde NSGo galerisi bileşenleri',
  },
};

const files = import.meta.glob<string>('../../assets/screens/*.jpg', { eager: true, import: 'default' });

export function Screens(props: { lang: string }): JSX.Element {
  const lang = createMemo(() => asSiteLang(props.lang));
  const assetLang = () => (lang() === 'zh' ? 'zh' : 'en');
  const alt = () => alts[lang()];

  const screens = (layout: 'desktop' | 'phone') =>
    (['light', 'dark'] as const).map((theme) => {
      const src = files[`../../assets/screens/${layout}-${assetLang()}-${theme}.jpg`];
      if (!src) throw new Error(`products/nsgo/assets/screens/${layout}-${assetLang()}-${theme}.jpg is missing: run \`bun run screenshots\``);
      return { theme, src };
    });

  return (
    <section class="section section--band screens">
      <div class="container">
        <div class="stage">
          <figure class="stage__desktop">
            <div class="stage__chrome" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div class="stage__viewport">
              <For each={screens('desktop')}>
                {({ theme, src }) => <img src={src} alt={alt().desktop} data-screen-theme={theme} loading="lazy" />}
              </For>
            </div>
          </figure>
          <figure class="stage__phone">
            <div class="stage__island" aria-hidden="true" />
            <div class="stage__phone-screen">
              <For each={screens('phone')}>
                {({ theme, src }) => <img src={src} alt={alt().phone} data-screen-theme={theme} loading="lazy" />}
              </For>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}

export default Screens;
