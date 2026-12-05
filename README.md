# buildwithAniket

Personal portfolio for Aniket Banerjee.

## Stack

- React + TypeScript + Vite
- Three.js through React Three Fiber
- Drei helpers for lightweight 3D scene details
- Lucide icons
- Cloudflare Pages-ready static build

## Run locally

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
```

Vite outputs the static site to `dist/`, which is the directory to deploy on Cloudflare Pages.

## 3D homepage environment

The hero environment is generated in real time from procedural Three.js geometry. The central crystalline structure, wireframe shell, orbital rings, floating fragments and particle field are not a background image or video. Pointer movement subtly influences the camera-facing structure, while the scene animates continuously.

The renderer uses a capped device pixel ratio and a low-power GPU preference to keep the experience more practical on mobile hardware.

## Contact

- Email: contact_aniket.banerjee@proton.me
- YouTube: https://www.youtube.com/@buildwithaiket
- GitHub development profile: https://github.com/buildwithaiket

LinkedIn and contact forms are intentionally not included.

## Cloudflare Pages

- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`
