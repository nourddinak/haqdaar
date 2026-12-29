# Haqdaar

**Find out which Indian government schemes you may qualify for, in your language. No login, nothing stored, every rule cites its source.**

### [Try it: sattiku.github.io/haqdaar](https://sattiku.github.io/haqdaar/)

![Haqdaar's results screen in English, listing schemes with the papers to carry and the office to visit](docs/images/results.png)

<sub>The app running locally with sample answers. *Haqdaar* (हक़दार) means "the one entitled to it".</sub>

> [!IMPORTANT]
> **Haqdaar is not a government service, and its answers are not a final decision.** Always confirm with the local office before you travel or pay anything. Twelve of the thirteen languages are machine translations that no fluent speaker has reviewed yet. Haqdaar is not affiliated with Haqdarshak.

## Quick start

You need [Node.js](https://nodejs.org) 24 (tested with 24.18.0) and npm. No API key or account.

```bash
git clone https://github.com/sattiku/haqdaar.git
cd haqdaar
npm ci
npm run dev
```

Open <http://localhost:3000>, pick a language and answer the questions. The scheme details are shown in Bengali, Hindi, Marathi, Tamil, Telugu, Urdu and English, and in English for the other six languages. The eligibility answers are the same in every language.

## Three ways to help

| | What you need | Start here |
|---|---|---|
| **Review a translation** | Fluency in one of the 12 languages. No coding: you can do it all on GitHub's website. | [Translator guide](CONTRIBUTING.md#review-a-translation) |
| **Add or fix a scheme** | Patience with official documents. A little TypeScript helps. | [Scheme guide](CONTRIBUTING.md#add-or-fix-a-scheme) |
| **Improve the code** | TypeScript and React. | [Developer guide](CONTRIBUTING.md#improve-the-code) |

**New here?** Pick a [good first issue](https://github.com/sattiku/haqdaar/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22).

Found a wrong rule? [Report it](https://github.com/sattiku/haqdaar/issues/new/choose) with a link to the official page.

## What it does

It asks eight or nine questions, one per screen. It then sorts each scheme into *you appear to meet the rules*, *you are close*, or *this does not apply now*. Each scheme shows what you get, the papers to carry, where to go, why people are turned away, and the government page the rule came from with the date it was checked.

It covers eleven central government schemes:

| Scheme | In short |
|---|---|
| IGNOAPS, IGNWPS, IGNDPS | Old-age, widow and disability pensions |
| NFSA | Subsidised food grain |
| PM-JAY | Hospital cover |
| PM-KISAN | Income support for farmers |
| APY, PM-SYM, PM-KMY | Pensions you pay into while working |
| PMJJBY, PMSBY | Low-cost life and accident insurance |

## How it works

**Everything runs in the person's browser. Answers never leave their device.**

1. [`lib/engine/evaluate.ts`](lib/engine/evaluate.ts) checks the answers against hand-written rule files in [`lib/rules/`](lib/rules/). It is a pure function with no network and no AI.
2. [`lib/explain/`](lib/explain/) puts each decision into words, using only the rule file's own text or its stored translation in [`content/schemes/`](content/schemes/).

The site is plain files with no server behind it. Read [exactly what the network sees](docs/privacy.md).

## Use the rules in your own project

The rules and the function that checks them are also a small package, [`haqdaar-rules`](packages/rules/), built from the same files the app uses. It is not on npm yet; its README shows how to build and install it.

## Learn more

- [Architecture](docs/architecture.md): the rules engine, the wording of results, fonts, right-to-left layout, static hosting
- [Privacy](docs/privacy.md): what is kept, and what the network sees
- [Research notes](docs/research/): the evidence behind each rule, including what could not be verified
- [Design](docs/design.md): the original reasoning

## License

[MIT](LICENSE). Third-party fonts and icons are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
