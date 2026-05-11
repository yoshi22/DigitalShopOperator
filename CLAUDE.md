# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

**店舗デジタル店長AI** — 美容室・飲食店などリアル店舗向けB2B SaaSのUIプロトタイプ。Googleマップ・SNS・口コミ運用代行をAIで支援するサービス。

## 起動方法

ビルド不要。`index.html` をブラウザで直接開く。

```bash
open "/Users/muroiyousuke/Projects/ DigitalShopOperator/index.html"
```

`file://` プロトコルで Babel が外部 `.jsx` を XHR 取得するため、**通常の macOS Chrome / Safari では問題なく動作する**。Puppeteer (headless) でテストする場合は `--allow-file-access-from-files --disable-web-security` フラグが必要。

## アーキテクチャ

### 技術スタック
- React 18.3.1 + ReactDOM (unpkg CDN)
- Babel-standalone 7.29.0 (実行時コンパイル)
- `<script type="text/babel" src="...">` で各 `.jsx` を遅延ロード
- ビルドツール・パッケージマネージャ・TypeScript なし

### ファイル読み込み順 (index.html が固定)

```
design-canvas.jsx   → DCSection / DCArtboard (Figma風キャンバス)
ios-frame.jsx       → IOSDevice (iOSフレーム)
tweaks-panel.jsx    → TweaksPanel / useTweaks / TweakRadio など
shared.jsx          → 全共通コンポーネント + useLocalState フック
screens/*.jsx       → 各画面 (lp, diagnostic, operator, store-detail, review-reply,
                       calendar, approval, report, templates, extras, mobile)
app-shell.jsx       → AppShell (サイドバー付きシェル)
inline <script>     → App コンポーネント + ReactDOM.createRoot
```

各ファイルは `window.XxxComponent = XxxComponent` でグローバルに公開している。後続スクリプトはこの前提でコンポーネントを参照する。

### 2つの表示モード

| モード | 切替 | 動作 |
|---|---|---|
| **Canvas** (デフォルト) | Tweaks → View → Canvas | `<DesignCanvas>` で17画面をFigma風キャンバスに表示 |
| **App** | Tweaks → View → App | `<AppShell>` でサイドバー付き実プロダクト風UIに切替 |

Tweaks パネルは `window.postMessage({ type: '__activate_edit_mode' }, '*')` で開く（Claude Design ホストUIのツールバーボタンと同等）。

### 共通コンポーネント (shared.jsx)

すべて `window.*` にエクスポートされており、どの画面からも参照可能:

| コンポーネント | 用途 |
|---|---|
| `Sidebar` | 左サイドバー。`active` / `onSelect` props |
| `TopBar` | 上部ヘッダ。`title` / `sub` / `right` props |
| `KpiCard` | KPIカード。`label/value/unit/delta/deltaTone` |
| `ScoreRow` | プログレスバー付きスコア行 |
| `Ring` | 円形スコアメーター (`--val` CSS変数ベース) |
| `ChannelChip` | チャネルバッジ (google/insta/line/web/lp) |
| `StatusBadge` | ステータスバッジ (ok/warn/risk/info/mute) |
| `Stars` | 星評価 |
| `Spark` | インラインSVGスパークライン |
| `ImgPh` | 画像プレースホルダ |
| `useLocalState` | localStorageラッパーフック (`dso:` プレフィクス) |
| `I` | SVGアイコン38種のオブジェクト |

### デザイントークン (tokens.css)

CSS カスタムプロパティ。すべて `:root` に定義。

- アクセント: `--p-50` 〜 `--p-800` (デフォルト ディープグリーン `#2C6B49`)
- ニュートラル: `--bg` / `--surface` / `--line` / `--ink` / `--muted`
- ステータス: `--ok` / `--warn` / `--risk` / `--info` (各 `-bg` バリアントあり)
- 型: `--font-jp` (Noto Sans JP) / `--font-num` (Inter)
- シャドウ: `--sh-1` 〜 `--sh-3`

アクセントカラーは `index.html` の `<style>` ブロックで `data-accent` 属性により `green` / `teal` / `navy` を切替。

### localStorage キー (dso: プレフィクス)

| キー | 用途 |
|---|---|
| `dso:active` | AppShell のアクティブ画面ID |
| `dso:approval-queue` | 承認キュー残件 (ApprovalMobile) |
| `dso:queue-approved` | ApprovalQueueView 承認済みID配列 |
| `dso:owner-approved` | OwnerPCDashboard 承認済みID配列 |
| `dso:reviews` | 口コミ一覧の現在状態 |
| `dso:mobile-reviews-approved` | ReviewsMobileView 承認済みID配列 |
| `dso:report-checks` | MonthlyReportMobile チェックリスト状態 |

### 画面一覧

**Section 2 内部運用 (PC 1440px 幅):**  
`OperatorDashboard` / `StoreDetail` / `ReviewReply` / `PostCalendar` / `Templates` / `StoresListView` / `ApprovalQueueView` / `CompetitorsView` / `SettingsView`

**Section 3 顧客向け:**  
`MonthlyReport` (PC 1100px) / `ApprovalMobile` / `OwnerPCDashboard` / `OwnerMobileDashboard` / `ReviewsMobileView` / `MonthlyReportMobile` (モバイル4種は `IOSDevice` フレーム 420×900)

### 新規画面を追加する手順

1. `screens/` に `.jsx` ファイルを作成し、末尾で `window.ComponentName = ComponentName` をエクスポート
2. `index.html` に `<script type="text/babel" src="screens/新ファイル.jsx"></script>` を追加 (app-shell.jsx より前)
3. Canvas モードの場合: `index.html` の該当 `DCSection` に `<DCArtboard>` を追加
4. App モードの場合: `app-shell.jsx` の `SCREEN_MAP` にエントリを追加し、`shared.jsx` の `navItems` にサイドバー項目を追加
