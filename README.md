# chellchien.com

Chell Chien 的個人數位工作室：專題、學習筆記與編織作品。

用 [Astro](https://astro.build) 產生靜態網頁，放在 S3，經 CloudFront 提供 HTTPS。

## 本機預覽

需要 Node.js 22 以上。

```bash
npm install
npm run dev      # http://localhost:4321
```

## 常改的地方

| 要改什麼 | 檔案 |
|---|---|
| 編織作品、來源說明 | `src/data/works.ts` |
| 學習筆記 | `src/content/notes/*.md` |
| 專題頁 | `src/pages/projects/budget-assistant.astro` |
| 首頁 | `src/pages/index.astro` |

發布一篇筆記：寫好 Markdown 內容，填上 `date`（例如 `2026-12-31`），把開頭的 `draft: true` 改成 `false`。發布的筆記依日期排，新的在前。選單的 Notes 會在第一篇發布後自動出現。

## 第一次上線

1. 在 Route 53 註冊網域，開啟自動續約，記下 hosted zone ID。
2. 在 **us-east-1** 用 CloudFormation 部署 `infra/site.yaml`。帳號裡已有 GitHub 的 OIDC provider 時，`CreateOidcProvider` 選 `false`。
3. 在 GitHub repo 的 Settings → Environments 建立 `production`，Deployment branches 只允許 `main`。
4. 把堆疊的 Outputs 填進 `production`。Secret：`AWS_ROLE_ARN`（DeployRoleArn，內含帳號 ID）。Variables：`S3_BUCKET`（BucketName）、`CLOUDFRONT_ID`（DistributionId）。
5. Actions → Build and deploy → Run workflow。

平常 push 到 `main` 只會檢查能不能 build，**不會自動上線**。

## 不要放進 repo

AWS 帳號 ID、金鑰、真實經費資料，以及沒有清除定位資訊的照片。
