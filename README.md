# start-learn 自學地圖(自學起步走) 

這個專案旨在幫助對自學感興趣的學生和家長，提供完整的自學資訊和AI智能問答服務。我們相信每個人都應該有機會選擇最適合自己的學習方式。

This project aims to help students and parents interested in homeschooling by providing comprehensive information and AI-powered Q&A services about experimental education in Taiwan.

## 專案設置 Project Setup

使用 Yarn Classic 1.22.22（與 `package.json` 的 `packageManager` 一致），並提交 Yarn 1 格式的 `yarn.lock`。

本機 Node 26.15.1 已驗證可安裝依賴。Vue CLI 的間接依賴 `@achrinza/node-ipc` 使用列舉式 Node 版本限制，因此本專案在 `.yarnrc` 設定 `ignore-engines true`，不需降級 Node 或修改全域設定。注意：此設定會略過所有依賴的 `engines` 檢查，不代表已驗證所有 Node 版本或所有執行功能。

```
yarn install
```

需要確認安裝與鎖定檔一致時，執行 `yarn install --frozen-lockfile`。

TypeScript 使用 5.1 系列，並以 `moduleResolution: "bundler"` 解析 Vue Router 的 `.d.mts` 型別宣告；搭配 `@typescript-eslint` 5.62，維持現有 Vue CLI／ESLint 工具鏈相容。請勿降回 TypeScript 4.5，否則會出現找不到 `vue-router` 宣告與 `$router` 型別的錯誤。

### 開發環境編譯與熱重載 Compiles and Hot-reloads for Development
```
yarn serve
```

### 生產環境編譯與壓縮 Compiles and Minifies for Production
```
yarn build
```

### 程式碼檢查與修復 Lints and Fixes Files
```
yarn lint
```

### 自定義設定 Customize Configuration
參考 [Vue CLI 配置參考](https://cli.vuejs.org/config/).

See [Configuration Reference](https://cli.vuejs.org/config/).
