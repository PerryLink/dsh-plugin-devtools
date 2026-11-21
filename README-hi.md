<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-plugin-devtools-hero-en-dark.webp">
  <img src="docs/assets/dsh-plugin-devtools-hero-en-light.webp" width="100%" alt="dsh-plugin-devtools: एक ही प्लगइन यात्रा के लिए चार CLI — dsh-start छह-फ़ाइल स्केलेटन बनाता है, dsh-ready स्टैटिक प्रीफ़्लाइट में 16 pass / 1 warn और host not-run बताता है, dsh-dev डिस्पैच करता है और असली होस्ट इंस्टॉल चलाता है — दाईं ओर पैकेज संस्करण और 23/23 टेस्ट">
</picture>

# dsh-plugin-devtools

**प्लगइन डेवलपर यात्रा के लिए एक ही कमांड परिवार।**

*सूचकांक / संग्रह — सक्रिय विकास [start](https://github.com/PerryLink/dsh-plugin-start) · [ready](https://github.com/PerryLink/dsh-plugin-ready) · [tools](https://github.com/PerryLink/dsh-plugin-tools) · [dev](https://github.com/PerryLink/dsh-plugin-dev) पर स्थानांतरित हो गया है। यह रिपॉज़िटरी इतिहास, डिज़ाइन और चार-पैकेज संग्रह सुरक्षित रखती है।*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D24.9.0-brightgreen.svg)](package.json)

</div>

---

DeepSeek Harness प्लगइन डेवलपर यात्रा के लिए चार छोटे CLI। एक ही कमांड परिवार, कोई रनटाइम प्लगइन नहीं, कोई `dsh-plugin-kit` नहीं, कोई स्कोर/रैंकिंग/प्रमाणन नहीं।

| पैकेज | कमांड | प्रश्न | भूमिका |
|---|---|---|---|
| [`dsh-plugin-start`](packages/start) | `dsh-start` | मैं कैसे शुरू करूँ? | न्यूनतम और सही प्लगइन स्केलेटन बनाएँ |
| [`dsh-plugin-ready`](packages/ready) | `dsh-ready` | क्या स्टैटिक सतह तैयार है? | स्टैटिक प्रीफ़्लाइट (ENTRY उपसमुच्चय) |
| [`dsh-plugin-tools`](packages/tools) | `dsh-tools` | मेरे पास कौन-से टूल हैं? | list/doctor/install मार्गदर्शन |
| [`dsh-plugin-dev`](packages/dev) | `dsh-dev` | पूरा वर्कफ़्लो क्या है? | पतला डिस्पैचर |

```sh
npx dsh-plugin-dev new my-plugin
cd my-plugin
npx dsh-plugin-dev check .
npx dsh-plugin-dev test .
```

`dsh-dev` घोषित प्रवेश द्वार है; बाकी तीन स्वतंत्र रूप से काम करते हैं।

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-plugin-devtools-flow-v5-dark.svg">
  <img src="docs/assets/dsh-plugin-devtools-flow-v5-light.svg" width="100%" alt="dsh-plugin-devtools की संरचना: dsh-start package.json, cordis पैच और एंट्री बनाता है; dsh-ready R1–R18 स्टैटिक प्रीफ़्लाइट चलाकर pass/warn/fail बताता है (host not-run); dsh-dev check, test और submit डिस्पैच करता है; स्टैटिक पास होस्ट इंस्टॉल नहीं है">
</picture>

*संरचना: स्कैफ़ोल्डिंग → स्टैटिक प्रीफ़्लाइट → होस्ट प्रमाण। `dsh-start` छह-फ़ाइल स्केलेटन लिखता है; `dsh-ready` `R1–R18` बताता है और `host: not-run` बनाए रखता है; `dsh-dev test` अस्थायी होस्ट प्रोफ़ाइल में plugin add / `--dump-config` / plugin remove चलाता है। `dsh-tools` टूलचेन संभालता है और स्वयं कुछ इंस्टॉल नहीं करता।*

## मिरर

- GitHub कैनोनिकल है: issues, pull requests, releases।
- Gitee और GitCode केवल-पढ़ने योग्य कोड मिरर हैं; वहाँ issues या pull requests नहीं हैं।
- `node scripts/sync-mirrors.mjs` केवल कोड सिंक करता है; मैनुअल `sync-mirrors` वर्कफ़्लो `GITEE_TOKEN` / `GITCODE_TOKEN` सीक्रेट्स उपयोग करता है। यह कभी issues/PRs को नहीं छूता।

## ENTRY / FLOW / BOOST में स्थान

- `start`: ENTRY C1/C2/C6/C7 आकार, एक इंस्टॉल-योग्य FLOW J1 स्केलेटन और B1-अनुकूल `ctx.effect` बीज बनाता है। सार्वजनिक रिपॉज़िटरी/topic अभी भी लेखक का काम है।
- `ready`: स्टैटिक ENTRY उपसमुच्चय; C3 **not-run** है, कभी नकली नहीं; J3/J7 स्टैटिक प्रीफ़्लाइट; BOOST **not-measured**।
- `tools`: टूलचेन/संस्करण समर्थन; कोई मानक द्वार नहीं।
- `dev`: start/ready/tools डिस्पैच करता है और test-drive/submit/upgrade की ओर इंगित करता है।

स्टैटिक पास न होस्ट इंस्टॉल है, न ऑडिट, न प्रदर्शन परिणाम, न प्रमाणन। C3 के लिए `dsh-test-drive` उपयोग करें, और बाज़ार-उन्मुख साक्ष्य के लिए `entry-validate --host-evidence`।

## विकास

```sh
npm install --ignore-scripts
npm test
```

![dsh-plugin-devtools: साफ़ चेकआउट से वास्तविक रन — dsh-dev new demo-plugin छह-फ़ाइल स्केलेटन बनाता है, dsh-dev check 16 pass / 1 warn और host not-run बताता है, और dsh-dev test होस्ट पर plugin add, --dump-config और plugin remove पास करता है](docs/assets/dsh-plugin-devtools-demo.gif)

*एनिमेशन: CLI का वास्तविक stdout (2026-11-21 को इस चेकआउट की साफ़ प्रति में चलाया गया; बना स्केलेटन और होस्ट प्रोफ़ाइल disposable हैं)। उसी ट्री पर `npm test` 23/23 है।*

## गैर-लक्ष्य

- `dsh-plugin-kit` की कोई आवश्यकता नहीं;
- कोई स्कोर, ग्रेड, रैंक, प्रमाणन या आधिकारिक दावा नहीं;
- `dsh-ready` के अंदर कोई होस्ट इंस्टॉल नहीं;
- `dsh-tools` में कोई स्वचालित इंस्टॉल/अपडेट नहीं।

Apache-2.0। देखें [`DESIGN.md`](DESIGN.md)।
