# NgxMaterialIntlTelInput

This is a fork of this original library:
[https://github.com/juanjotorres90/ngx-material-intl-tel-input](https://github.com/juanjotorres90/ngx-material-intl-tel-input)

***Note:*** we were using version 17.3.0 and are using branch 17_3_x to do any patches. Each patch is then build using the next version number to indicate changes have been done (eg: 17.3.1, 17.3.2, etc).

## Installation

`$ npm install ngx-material-intl-tel-input --save`

Ensure to include `provideAnimations()` in the providers array of your main.ts file to initialize your application with animations. Refer to the [Angular Docs](https://angular.io/api/platform-browser/animations/provideAnimations) for detailed instructions.

Additionally, it's essential to incorporate an Angular Material theme by importing the necessary CSS for styling. Please consult the [Angular Material Theming guide](https://material.angular.io/guide/theming) for instructions on how to set up the theme.

## Usage

### Import

Include the NgxMaterialIntlTelInputComponent in the imports array of the standalone component where you intend to utilize it.

```typescript
imports: [NgxMaterialIntlTelInputComponent];
```


## Prepare dependencies

To start your development once you have cloned this project, you must execute:

- Using Nodejs:

Node 20 is required.

```bash
npm install
```

- Using bun:

```bash
curl -fsSL https://bun.sh/install | bash
bun install
```

## Start the application

Run `npx nx serve ngx-material-intl-tel-input` to start the development server.

Happy coding! 💻🚀

## Build for production

Run `npx nx build ngx-material-intl-tel-input-lib` to build the library. The build artifacts are stored in the output directory (e.g. `dist/` or `build/`), ready to be deployed.

### Engage Changes

Bump up the version number in: ngx-material-intl-tel-input/libs/ngx-material-intl-tel-input-lib/package.json

After building, create a tar file for the project and include it in the Engage app's lib folder for installing as part of it's dependencies.

```
$ cd dist/lib/ngx-material-intl-tel-input-lib
$ npm pack
$ mv ngx-material-intl-tel-input-source-17.3.<version>.tgz <engage-web_location>/lib/.
$ cd <engage-web_location>
$ npm install file:lib/ngx-material-intl-tel-input-17.3.<version>.tgz --legacy-peer-deps
```

This will add/update the "ngx-material-intl-tel-input" entry in the Engage's package.json file.
