// Guest cookie jars. Each was minted from a clean browser visit (no login).
// UIFID_TEMP/ttwid are valid for roughly a year; refresh with scripts/mint-seeds.mjs.
// Keep this file private: these are anonymous session credentials, not accounts.
export const SEEDS = [
  {
    "id": "seed0",
    "ttwid": "1%7CgwJfuCvskCwuScEFHlrmvL5-jnDmKidAtXnu5JW2Qpk%7C1798462548%7C7610e4708f15bf56774eed8ee227db6cfe791f7f418e8650f83617b2cf2912ac",
    "uifid": "599531c2d0c6d0ef0aa9c3ee38b4d46f988bdec21e42bd2919803ff63c227dd18bd3c643e4e3b748084a31978255d30763ef2857520aea48db79d0b6ab2db20949aede26817e26f71fa59382327d50fd",
    "svwebid": "verify_",
    "webid": "7724337786514048566",
    "created": 1798462551
  },
  {
    "id": "seed1",
    "ttwid": "1%7CEMbyNLa_oF-W_wEm0y73rHcUDa4JD1XrshQwspLJjY4%7C1798462552%7C4ba64b72db1e01a8d807d868417d670de8b92d088b47973d366d16892497d027",
    "uifid": "599531c2d0c6d0ef0aa9c3ee38b4d46f988bdec21e42bd2919803ff63c227dd18bd3c643e4e3b748084a31978255d3070ea8ad41cab1b818b561e8921d67e4bc0a2d8754e9ac796449e66408498d7c03",
    "svwebid": "verify_my7a64ah_Tt6TVuf6_Qy0R_4qz7_ArVY_b3amSwq2do5A",
    "webid": "7724337793069975078",
    "created": 1798462555
  },
  {
    "id": "seed2",
    "ttwid": "1%7CIJ69VUBRH-Kaw4YX9t9p7DC06JI5JpBd5oRp6N_tq1M%7C1798462556%7C66dc853d2dfe30e8404c1e6323ec7a3c1e80219163fd0ec0746fc0dc7124d0f4",
    "uifid": "599531c2d0c6d0ef0aa9c3ee38b4d46f988bdec21e42bd2919803ff63c227dd18bd3c643e4e3b748084a31978255d3071d7a3ca79c3720b7c727b6fdafe46320fdd478a852428c134b388d16e1a43bdd",
    "svwebid": "verify_my7a67cj_xi5kNGV8_NQMG_4x0F_BV5K_dyISloT2SLkc",
    "webid": "7724337819352057354",
    "created": 1798462559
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
  "nonce": "06b325c5c00daa80dd247",
  "signature": "_02B4Z6wo00f01yLU23QAAIDAfwiTK-7Nlmsi5P.AAKOR9f",
  "created": 1798462559
};
