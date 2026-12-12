# Orden Pirri — App Móvil (Fase 1)

Aplicación móvil en **Expo SDK 58** + **pnpm v12** para llenar órdenes de servicio (**Empresas** y **Clientes**) y exportarlas a **PDF** sin persistencia de datos.

## Requisitos

- Node.js `>= 22`
- pnpm `v12` (`corepack enable` o instalación global)

## Desarrollo local

```bash
cd mobile
pnpm install
pnpm start
```

## Validación

```bash
pnpm run typecheck
pnpm run doctor
```

## Generar APK con EAS

El perfil `preview` en `eas.json` ya está configurado con `"buildType": "apk"` y `pnpm: "12.28.0"`.

1. Inicia sesión en Expo (una sola vez):
   ```bash
   pnpm dlx eas-cli login
   ```
2. Vincula el proyecto con tu cuenta de Expo (una sola vez, agregará `extra.eas.projectId` en `app.json`):
   ```bash
   pnpm dlx eas-cli init
   ```
3. Genera el APK:
   ```bash
   pnpm run build:apk
   ```
   (o directamente `pnpm dlx eas-cli build -p android --profile preview`)
