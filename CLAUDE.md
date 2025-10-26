# MUI Tutorial プロジェクト

このプロジェクトは、Material-UI (MUI) の基本的なコンポーネントの使い方を学習するためのチュートリアルアプリケーションです。

## 技術スタック

- **React** 19.1.0 - UIライブラリ
- **TypeScript** - 型安全な開発
- **Vite** - 高速なビルドツール
- **MUI (Material-UI)** v7.1.1 - マテリアルデザインコンポーネントライブラリ
- **React Hook Form** v7.57.0 - フォーム管理
- **Zod** v3.25.56 - スキーマバリデーション
- **Emotion** - CSS-in-JSスタイリング

## プロジェクト構成

```
src/
├── App.tsx                 # メインアプリケーションコンポーネント
├── main.tsx               # エントリーポイント
├── components/
│   ├── MyDrawer.tsx      # ドロワーコンポーネント
│   └── MyForm.tsx        # フォームコンポーネント
└── theme/
    └── theme.ts          # MUIテーマ設定
```

## 実装されている機能

### 1. ボタンコンポーネント
MUIの3種類のボタンバリエーションを表示:
- Text Button
- Contained Button
- Outlined Button

### 2. ドロワーコンポーネント (`src/components/MyDrawer.tsx`)
サイドメニューの実装:
- ボタンクリックでドロワーを開閉
- メニューアイテムのリスト表示
- アイコン付きリスト
- セクション分割（Divider使用）

### 3. フォームコンポーネント (`src/components/MyForm.tsx`)
React Hook FormとZodを使った高度なフォーム:
- **名前入力**: 必須フィールド、最大10文字
- **性別選択**: ラジオボタン（男性/女性）
- **パスワード**: 必須フィールド
- **パスワード確認**: パスワード一致検証
- リアルタイムバリデーション
- エラーメッセージ表示

## 開発コマンド

```bash
# 開発サーバー起動
npm run dev

# ビルド
npm run build

# リント
npm run lint

# プレビュー
npm run preview
```

## 学習ポイント

このプロジェクトでは以下を学ぶことができます:

1. **MUIコンポーネントの基本的な使い方**
   - Button, TextField, Drawer, List など

2. **フォーム管理**
   - React Hook Formの統合
   - Zodによるスキーマバリデーション
   - カスタムバリデーションルール（パスワード一致検証）

3. **TypeScriptとの統合**
   - 型安全なコンポーネント開発
   - Zodスキーマからの型推論

4. **MUIテーマ設定**
   - ThemeProviderの使用
   - カスタムテーマの適用

## ライセンス

Private project
