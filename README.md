# Untitled Chat

*Automatically synced with your [v0.app](https://v0.app) deployments*

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/vachuska1s-projects/v0-untitled-chat)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.app-black?style=for-the-badge)](https://v0.app/chat/projects/voateEGltD3)

## Overview

This repository will stay in sync with your deployed chats on [v0.app](https://v0.app).
Any changes you make to your deployed app will be automatically pushed to this repository from [v0.app](https://v0.app).

## Deployment

Your project is live at:

**[https://vercel.com/vachuska1s-projects/v0-untitled-chat](https://vercel.com/vachuska1s-projects/v0-untitled-chat)**

## Build your app

Continue building your app on:

**[https://v0.app/chat/projects/voateEGltD3](https://v0.app/chat/projects/voateEGltD3)**

## How It Works

1. Create and modify your project using [v0.app](https://v0.app)
2. Deploy your chats from the v0 interface
3. Changes are automatically pushed to this repository
4. Vercel deploys the latest version from this repository

## Poptávkový formulář pro variabilní rampy

Dosavadní web otevírá e-mailový klient přes odkaz `mailto:`. Nový formulář odesílá poptávku serverově přes Resend. Na serveru nastavte následující proměnné prostředí:

| Proměnná | Hodnota |
| --- | --- |
| `RESEND_API_KEY` | Klíč s oprávněním odesílat zprávy z ověřené domény |
| `RAMP_MAIL_FROM` | Odesílatel na doméně už ověřené pro tuto službu |
| `RAMP_MAIL_TO` | Schválený příjemce, předběžně `vachuska@ekostat.cz` |
| `RAMP_PRIVACY_POLICY_URL` | URL schválených zásad zpracování osobních údajů EKOSTAT a.s. |
| `UPSTASH_REDIS_REST_URL` | HTTPS endpoint Redis REST |
| `UPSTASH_REDIS_REST_TOKEN` | Serverový přístupový token Redis REST |

Formulář ověřuje údaje, blokuje vyplněné skryté pole a povoluje nejvýše pět pokusů za 15 minut na IP adresu prostřednictvím sdíleného Redis. Mimo Vercel používá společný lokální limit. Úspěch zobrazuje po přijetí zprávy službou Resend. Po konfiguraci je nutné ověřit doručení do cílové schránky. Dokud některá proměnná chybí, stránka zobrazuje alternativní přímý kontakt.
