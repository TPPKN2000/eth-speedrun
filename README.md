# Hướng dẫn áp dụng lời giải (Foundry, Windows + WSL2)

Mọi lệnh chạy trong Ubuntu (WSL2), thư mục `~/eth-speedrun`.
Lời giải trong thư mục này có cấu trúc `contracts/...` tương ứng với `packages/foundry/contracts/...` trong project.

## Cách áp dụng cho từng challenge
```bash
cd ~/eth-speedrun
npx create-eth@2.1.0 -e challenge-<ten> challenge-<ten>   # chọn Foundry
rm -rf challenge-<ten>/.git
# chép file lời giải đè vào: challenge-<ten>/packages/foundry/contracts/...
cd challenge-<ten> && yarn test
```
Tên extension: `tokenization`, `crowdfunding`, `token-vendor`, `dice-game`, `dex`, `oracles`.

| # | Extension | File cần chép (từ thư mục tương ứng) | Số test đã pass (sandbox) |
|---|-----------|--------------------------------------|---------------------------|
| 0 | tokenization | không cần sửa code | (không có bài code) |
| 1 | crowdfunding | `CrowdFund.sol` | 13/13 |
| 2 | token-vendor | `YourToken.sol`, `Vendor.sol` | 14/14 |
| 3 | dice-game | `RiggedRoll.sol` | 8/8 |
| 4 | dex | `DEX.sol` | 12/12 |
| 5 | oracles | 3 file Whitelist/Staking/Optimistic | 82/82 |

## Chỉnh script deploy (làm đúng checkpoint của từng challenge)
- **Token Vendor** (`script/DeployYourToken.s.sol`): điền `FRONTEND_ADDRESS` bằng địa chỉ MetaMask của bạn. Chỉ đổi `SEND_TOKENS_TO_VENDOR = true` sau khi Vendor đã xong.
- **Dice Game** (`script/DeployDiceGame.s.sol`): bỏ comment 3 dòng deploy `RiggedRoll`, thay `Your Address` bằng địa chỉ MetaMask của bạn, rồi `yarn deploy --reset`.
- **DEX** (`script/DeployDEX.s.sol`): bỏ comment dòng `balloons.transfer(YOUR_FRONTEND_ADDRESS, ...)` (điền địa chỉ ví) và 2 dòng `approve` + `init`.
- **Oracles**: `yarn deploy --reset` triển khai cả 3 oracle.

## Deploy Sepolia và nộp (mỗi challenge)
```bash
yarn generate                 # lần đầu, nhớ password
yarn account                  # lấy địa chỉ deployer -> nạp Sepolia ETH
yarn deploy --network sepolia
# sửa packages/nextjs/scaffold.config.ts: targetNetwork: chains.sepolia
yarn vercel:login && yarn vercel
yarn verify --network sepolia
```
Rồi nộp URL Vercel + link Etherscan trên speedrunethereum.com và chụp screenshot.

## Lưu ý
- Trước khi `git push`, chạy `git status`, đảm bảo không có `.env`, keystore hay private key.
- Bài Oracles (Staking, Optimistic) dựa trên mã tham chiếu có trong README của challenge. Hãy đọc kỹ để giải thích được khi bị hỏi.
- `report/report_DEX.tex` biên dịch bằng pdflatex trên Overleaf (đã dùng T5 + babel vietnamese). Nếu dùng XeLaTeX, thay 3 dòng `inputenc/fontenc/babel` bằng `\usepackage{fontspec}`.
- Điền MSSV, tên nhóm, địa chỉ contract và screenshot vào chỗ `[ ... ]`.
- Đặt tên nộp bài: `MSSV.pdf` (cá nhân) và `MSSV1_MSSV2....zip` (gộp cả báo cáo nhóm).
