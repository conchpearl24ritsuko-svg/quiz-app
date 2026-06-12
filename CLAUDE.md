# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

**quiz-app** — 一般常識クイズアプリ。ビルドツール・フレームワーク不使用のバニラ HTML/CSS/JavaScript で構成される。

## 開発の開始方法

ビルドステップは不要。ブラウザで `index.html` を直接開くか、ローカルサーバを立ち上げて確認する。

```bash
# Python がある場合（推奨）
python -m http.server 8080

# Node.js がある場合
npx serve .
```

## アーキテクチャ

バニラJS構成のため、モジュール間の依存はスクリプトの読み込み順で管理する。

- **index.html** — エントリポイント。`<script>` タグの順序が依存関係を決める。
- **css/** — スタイルシート群。
- **js/** — ロジック群。クイズデータ・ゲームロジック・UI制御を分離することを想定。
  - クイズ問題データは独立したファイル（例: `questions.js`）に定義し、グローバル変数またはモジュールとしてエクスポートする。
  - ゲームの状態管理（現在の問題番号・スコア・回答履歴）は単一のオブジェクトに集約する。

## コーディング規約

- ES Modules（`type="module"`）を使う場合、ローカルサーバ経由でないと動作しない点に注意。
- グローバルスコープの汚染を避けるため、即時関数（IIFE）またはES Modulesで変数をスコープする。
