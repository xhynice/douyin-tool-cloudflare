// Guest cookie jars. Each was minted from a clean browser visit (no login).
// UIFID_TEMP/ttwid are valid for roughly a year; refresh with scripts/mint-seeds.mjs.
// Keep this file private: these are anonymous session credentials, not accounts.
export const SEEDS = [
  {
    "id": "seed0",
    "ttwid": "1%7Ci6j7TfVHpHUTKsp-FjMrySamRpIuw5acfVctiHxhy84%7C1797853222%7Ccaffbb4343a9cb8ad5402c81f705755fb82dac92469623ff1b7042ef00458b70",
    "uifid": "599531c2d0c6d0ef0aa9c3ee38b4d46f988bdec21e42bd2919803ff63c227dd1d407cde74935cf12f92a463e7991db4036bf1afd922f830c43ef514184de905abce9a9cd8870ca19e141560c6e9d439e",
    "svwebid": "verify_mxx7dyxn_0GP4u6wv_0UFs_4dk7_ApFQ_WStk7xD0itFD",
    "webid": "7721720727820944959",
    "created": 1797853224
  },
  {
    "id": "seed1",
    "ttwid": "1%7C6Y744nbqseH5rml0VjCQtHwkRJM62ly3w1o81_vnpWU%7C1797853228%7C173c1e83564778dec279d58579c7b2470e7a3187d83ee1e9d0b4289b9693e1a6",
    "uifid": "599531c2d0c6d0ef0aa9c3ee38b4d46f988bdec21e42bd2919803ff63c227dd1d407cde74935cf12f92a463e7991db402fbcd80e158effed8229b4d1e14b96e35cfea488dc8c26f8057dc7811dfad081",
    "svwebid": "verify_mxx7e4n2_fRgANYc6_8Okw_49I1_8g0P_ypuFrdSUpM4J",
    "webid": "7721720756308346402",
    "created": 1797853230
  },
  {
    "id": "seed2",
    "ttwid": "1%7CHXfOkQ3hzhrunLbCQoFzC015lvXFpL9qerhUlqEoWQU%7C1797853235%7C2d824afb1a3fb87285105e05bea290b79da2cfa3528af930aa6441b006706ef7",
    "uifid": "599531c2d0c6d0ef0aa9c3ee38b4d46f988bdec21e42bd2919803ff63c227dd1d407cde74935cf12f92a463e7991db40a8842bb56726cbc32b0fadfcaf853146965a30f2c8a4fd079d7ec4defab8c86b",
    "svwebid": "verify_mxx7e9h4_FMpPKytR_YDE7_4PFZ_8O7q_4JYpz6Y6by14",
    "webid": "7721720783168357931",
    "created": 1797853237
  }
];

export const DEVICE = {
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36",
  "screen": [
    1920,
    1080,
    1920,
    1040
  ],
  "window": [
    1920,
    1040,
    1920,
    953
  ],
  "hardware_concurrency": 16,
  "device_memory": 16,
  "platform": "Win32",
  "browser": "Chrome",
  "browser_version": "150.0.0.0"
};


// 热榜「话题 → 代表作品」要用的一对反爬凭证；只用来看公开热点页，不含账号。
// 过期后热点页会退回空壳，站点自动降级为跳原站；用 scripts/mint-seeds.mjs 重新铸。
export const HOT_AC = {
  "nonce": "06b29102f000a3c564637",
  "signature": "_02B4Z6wo00f01AL2hxAAAIDDXyrPTDC7I1QCxqOAAGub9a",
  "created": 1797853237
};
