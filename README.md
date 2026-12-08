<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
  <img alt="Łukasz Pełka, product engineer" src="assets/banner-light.svg" width="100%">
</picture>

<p>
  <a href="https://lukaspelka.pl"><img alt="Portfolio" src="https://img.shields.io/badge/portfolio-lukaspelka.pl-8250df?style=flat-square"></a>
  <a href="https://www.linkedin.com/in/lukaspelka/"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-lukaspelka-0a66c2?style=flat-square&logo=linkedin&logoColor=white"></a>
  <a href="mailto:lukaspelka.pl@gmail.com"><img alt="Email" src="https://img.shields.io/badge/email-lukaspelka.pl%40gmail.com-ea4335?style=flat-square&logo=gmail&logoColor=white"></a>
  <a href="https://kompiler.pl"><img alt="Kompiler" src="https://img.shields.io/badge/studio-kompiler.pl-111111?style=flat-square"></a>
</p>

I build web products end to end: the front, the backend, payments and the deploy. I've been shipping production software since 2021. Lately most of what I write is built so an AI agent can run it first (CLI with `--json`, MCP), and a UI comes on top of the same actions.

Based in Radom, Poland · remote, hybrid or on-site.

## Now

- **[Nutragen](https://nutragen.ai)** at EASYSOL: a hub for food production (recipes to labels, ingredient catalog, an in-product agent). Every action is declared once and runs the same way from the UI, the CLI and the agent.
- **Rytm**: my own subscription engine for WooCommerce (more below).
- **[Kompiler](https://kompiler.pl)**: my product and engineering studio.

## Rytm: subscriptions for WooCommerce, in PHP 8.2

<p>
<img alt="PHP 8.2" src="https://img.shields.io/badge/PHP-8.2_strict__types-777bb4?style=flat-square&logo=php&logoColor=white">
<img alt="WordPress" src="https://img.shields.io/badge/WordPress-21759b?style=flat-square&logo=wordpress&logoColor=white">
<img alt="WooCommerce" src="https://img.shields.io/badge/WooCommerce-96588a?style=flat-square&logo=woocommerce&logoColor=white">
<img alt="Composer" src="https://img.shields.io/badge/Composer-8_packages-885630?style=flat-square&logo=composer&logoColor=white">
<img alt="PHPUnit 11" src="https://img.shields.io/badge/PHPUnit_11-1100%2B_test_files-3c9cd7?style=flat-square">
<img alt="PHPStan strict" src="https://img.shields.io/badge/PHPStan-strict-4f5b93?style=flat-square">
<img alt="Infection" src="https://img.shields.io/badge/Infection-mutation_testing-e34c26?style=flat-square">
</p>

My own replacement for WooCommerce Subscriptions: repeat deliveries of physical products and digital ones, with no paid plugin and no external billing engine. It runs live on [yakokawa.pl](https://yakokawa.pl) (PL in PLN, DE in EUR). Closed source, sold under a licence.

- **Ports and adapters.** Eight Composer packages: domain and application core, contracts, markets, server, a test kit, and one adapter per payment provider. The core never sees Stripe or PayU.
- **Payments written from scratch.** My own Stripe client (off-session 3DS, decline classifier, webhook inbox) and my own PayU card gateway, because the official plugin cannot reuse card tokens.
- **No double charges.** Three layers: a lease on the renewal, a UNIQUE key in the database, and an idempotency key at the provider.
- **Events in the same transaction.** An append-only event journal and an outbox, written together with the state change. Money is stored as integer minor units, time in UTC.
- **What a shop owner gets.** Renewals with retries and dunning, pause and resume, frequency changes, upgrades and downgrades with proration, recurring coupons, gifts, trials, cancel flows with retention, an admin panel and reports.
- **Quality gates.** PHPUnit 11 (unit, contract and integration tests on a real WordPress in Docker), mutation testing with Infection, PHPStan strict, PHPCS/WPCS, and a TypeScript mock of the payment providers so every scenario runs offline.

Along with it I built the [YakoKawa](https://yakokawa.pl) shop itself: a custom WooCommerce theme (cart, checkout, account and email templates), ten must-use plugins, and Playwright end-to-end tests.

## Open source

| Project | What it does |
|---|---|
| [**dustmap**](https://github.com/Mensamayne/dustmap) | Report-only map of dead code, copies and hard-to-change places in TS/JS repos. CLI + MCP server, never edits your source. |
| [**dustmap-emb**](https://github.com/Mensamayne/dustmap-emb) | Trains the code-embedding model and pair judge behind Dustmap's "same meaning, different code" detector. PyTorch to ONNX int8, [models on Hugging Face](https://huggingface.co/Mensamayne/dustmap-models). |
| [**dustmap-lab**](https://github.com/Mensamayne/dustmap-lab) | Black-box test bench for Dustmap: seeded scenarios with ground truth, torture cases, real repos. |
| [**uta**](https://github.com/Mensamayne/uta) | Deterministic unit-test agent for Vitest monorepos, with acceptance gates (Claude Agent SDK). |
| [**Memorix**](https://github.com/Mensamayne/Memorix) | Memory layer for AI apps: Java library + REST API, PostgreSQL with pgvector. |

## Before

- **[Fitachio](https://lukaspelka.pl/fitachio)** (2021–2026): my B2C app for diet and training with an AI chat. React and Java / Spring Boot, Stripe, OAuth, Docker blue/green releases.
- **PhotoForge**: product photos to AI packshots, with a token wallet and Stripe. Next.js + Spring Boot.

## Tools I use

<p>
<img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178c6?style=flat-square&logo=typescript&logoColor=white">
<img alt="React" src="https://img.shields.io/badge/React-20232a?style=flat-square&logo=react&logoColor=61dafb">
<img alt="Next.js" src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white">
<img alt="Node.js" src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white">
<img alt="Java" src="https://img.shields.io/badge/Java-ea2d2e?style=flat-square&logo=openjdk&logoColor=white">
<img alt="Spring Boot" src="https://img.shields.io/badge/Spring_Boot-6db33f?style=flat-square&logo=springboot&logoColor=white">
<img alt="PHP" src="https://img.shields.io/badge/PHP_8.2-777bb4?style=flat-square&logo=php&logoColor=white">
<img alt="WooCommerce" src="https://img.shields.io/badge/WooCommerce-96588a?style=flat-square&logo=woocommerce&logoColor=white">
<img alt="Python" src="https://img.shields.io/badge/Python-3776ab?style=flat-square&logo=python&logoColor=white">
<img alt="PyTorch" src="https://img.shields.io/badge/PyTorch-ee4c2c?style=flat-square&logo=pytorch&logoColor=white">
<img alt="PostgreSQL" src="https://img.shields.io/badge/PostgreSQL-4169e1?style=flat-square&logo=postgresql&logoColor=white">
<img alt="Redis" src="https://img.shields.io/badge/Redis-dc382d?style=flat-square&logo=redis&logoColor=white">
<img alt="Stripe" src="https://img.shields.io/badge/Stripe-635bff?style=flat-square&logo=stripe&logoColor=white">
<img alt="Docker" src="https://img.shields.io/badge/Docker-2496ed?style=flat-square&logo=docker&logoColor=white">
<img alt="Claude" src="https://img.shields.io/badge/Claude_Code_%2B_MCP-d97757?style=flat-square&logo=anthropic&logoColor=white">
</p>

## Activity

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Mensamayne/Mensamayne/output/snake-dark.svg">
  <img alt="Contribution graph eaten by a snake" src="https://raw.githubusercontent.com/Mensamayne/Mensamayne/output/snake.svg" width="100%">
</picture>
