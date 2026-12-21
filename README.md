<img src="https://arhamkhnz.com/images/smile-icon.svg" alt="" width="56" height="56" />

# [arhamkhnz.com](https://arhamkhnz.com)

Hey, I’m Arham. This is the source for my personal site, where I share what I’m building and a few things I made just for fun.

I also run a small [shadcn registry](./registry.json) here. If you like an interaction, you can try it on the site and take the React component with you.

## Install a component

Already using [shadcn/ui](https://ui.shadcn.com/docs/installation)? Run this in your project to add [Radial Menu](https://arhamkhnz.com/things/radial-menu).

```bash
npx shadcn@latest add https://arhamkhnz.com/r/radial-menu.json
```

The direct URL works without registering a namespace.

[Browse all components](https://arhamkhnz.com/#component-carousel-heading) and pick one to see its install command, usage example and props. If you’d rather copy the source, open the **Manual** tab.

## Run the site locally

Use Node.js 22.12 or newer and npm.

```bash
git clone https://github.com/arhamkhnz/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No API keys are needed.

Both `npm run dev` and `npm run build` generate the registry in `public/r/`. If you edit a component while the dev server is running, use `npm run registry:build` to refresh the registry and the source shown in the Manual tab.

For production, `npm run build` exports the site to `out/`. The included [Cloudflare configuration](./wrangler.jsonc) serves that folder.

## Contributing

Found a bug or have a suggestion? Feel free to [open an issue](https://github.com/arhamkhnz/portfolio/issues).

## License

Licensed under the [MIT license](./LICENSE).
