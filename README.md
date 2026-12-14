[![Coolshapes](https://coolshap.es/preview.jpg)](https://coolshap.es)

# <p align=center>Coolshapes Plus</p>

> **Forked from [coolshapes-react](https://github.com/realvjy/coolshapes-react) by [Vijay Verma (@realvjy)](https://vjy.me)** ([X / Twitter](https://x.com/realvjy) · [coolshap.es](https://coolshap.es)).
> All the shapes are his original work. This fork adds a few extras on top; see [What's new in Plus](#whats-new-in-plus).

<p align="center">
  <a href="https://github.com/mohdfaizan5/coolshapes-react-plus/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/coolshapes-plus-react" alt="license"></a>
  <a href="https://www.npmjs.com/package/coolshapes-plus-react"><img src="https://img.shields.io/npm/v/coolshapes-plus-react" alt="npm package"></a>
</p>

A simple, fun project for the sake of creating some cool-looking abstract shapes with little grainy gradients crafted by [@realvjy](https://x.com/realvjy). Coolshapes is a completely open-source set of 100+ abstract shapes crafted for any design and development projects. Free for both commercial and personal use. Licensed under MIT.

## What's new in Plus
<img width="1302" height="636" alt="screencapture-file-D-code-vibecoded-coolshapes-plus-playground-static-html-2026-12-14-16_32_42" src="https://github.com/user-attachments/assets/9f22f2ec-74fa-44b3-b968-8fc3b445155b" />


- **`color` prop:** recolor any shape with one CSS color (`#22c55e`, `rgb(...)`, `var(--brand)`) or with `currentColor` so Tailwind `text-*` classes work. The grainy noise texture is kept; pass `noise={false}` for a flat, clean look. See [Changing the color](#changing-the-color).
- **Random shapes follow `type` changes:** `<Coolshape random type={...} />` now picks a new shape when `type` changes. Before, it kept the first one.
- **Hooks fix:** `Coolshape` now calls its React hooks the same way on every render, as React requires, so switching between `index` and `random` is safe.
- **Builds on modern Node:** the Rollup config uses the current `with { type: "json" }` import syntax, so it builds on Node 22+.
- **Local preview:** `npm run preview` builds the library and writes a static HTML page of shapes you can open in a browser. See [Local development](#local-development).

### Table of Contents

- [Coolshapes Plus](#coolshapes-plus)
    - [What's new in Plus](#whats-new-in-plus)
    - [Table of Contents](#table-of-contents)
    - [Installation](#installation)
    - [How to use](#how-to-use)
        - [Global component example](#global-component-example)
        - [Shape category components example](#component-with-shape-category-example)
        - [Generating random shapes](#generating-random-shapes)
        - [Random shape function](#using-random-shape-function)
        - [Other Methods](#other-methods)
        - [Accessing the shapes object](#renders-the-shapes-from-all-catagories)
        - [Props](#props)
        - [Changing the color](#changing-the-color)
        - [Performance tips](#performance-tips)
        - [Categories](#categories)
        - [Others](#others)
            - [Classname and css](#classnames-and-css)
            - [Builds](#builds)
    - [Local development](#local-development)
    - [Figma File](#figma-file)
    - [Credits](#credits)
    - [Contributing](#contributing)
    - [Support \& Donation](#support--donation)

## Installation

```sh
npm install coolshapes-plus-react
```

or

```sh
yarn add coolshapes-plus-react
```

## How to use

There are two types of components available in **Coolshapes**, which you can use: **Global component** and **Component
for each category of shapes**. and, you can pass additional [props](#props) to adjust the shapes.

#### Global component example

Just import the Global component `Coolshape` and it will work.

```js
import { Coolshape } from "coolshapes-plus-react";

const App = () => {
  return <Coolshape type="star" index={0} size={48} noise={true}/>;
};

export default App;
```

#### Component with shape category example

You can import the component for specific category - `Star`,`Ellipse`... etc - and simply pass the index of the shape.

```js
import { Star } from "coolshapes-plus-react";

const App = () => {
  return <Star index={0} size={48}/>;
};

export default App;
```

#### Generating random shapes

setting the `random` [prop](#props) to true or leaving the `index` or `type` prop empty would replace the shape with a
random shape every time it renders.

```js
// renders a random shape from any category
const Component = () => {
  return <Coolshape random={true}/>;
};
// renders a shape from the category star
const Component2 = () => {
  return <Coolshape type="star" random={true}/>;
};
```

#### Using random shape function
```js
import { getRandomShape } from "coolshapes-plus-react";
```

```js
getRandomShape(); // returns a random shape component
```

```js
getRandomShape({ type: "ellipse" }); // returns a random shape component from the category ellipse
```

```js
getRandomShape({ onlyId: true }); // returns shape identifier that can passed as props to the shape component
// {shapeType, index}
```

```js
getRandomShape({ onlyId: true, type: "star" }); // returns shape identifier that can passed as props to the shape component
// {shapeType: "star", index}
```

#### Other Methods

All the components are mapped from object that we have given you access to

```js
const shapes = {
  star: [Star1, Star2, ...],
  ellipse: [Ellipse1, Ellipse2, ...],
  ...
}
```

#### Renders the shapes from all categories

```jsx
import { shapes } from "coolshapes-plus-react";

const ShapeGrid = () => {
  return (
    <>
      {
        Object.keys(shapes).map((shapeType, _) => {
          return shapes[shapeType].map((Shape, index) => {
            return <Shape size={48} />;
        });
      })}
    </>
  );
};
```

###### syntax

```js
shapes[type][index];
```

```js
const starComponents = shapes["star"];
const StarComponent1 = starComponents[0];
```

### Props

| name                  | data type | default | description                                                                                                                                              |
|-----------------------|-----------|---------|----------------------------------------------------------------------------------------------------------------------------------------------------------|
| `size`                | _Number_  | 200     | The dimension of shape                                                                                                                                   |
| [`type`](#categories) | _String_  | random  | The category of shapes, if left empty it will randomly select a category.                                                                                |
| `noise`               | _Boolean_ | true    | Whether to add noise to the shape or not.                                                                                                                |
| `index`               | _Number_  | random  | The index of shape within the shape [category](#categories), it would randomly select a shape from the category if type prop given. index starts from 0. |
| `random`              | _Boolean_ | false   | If set true it will select a random component                                                                                                            |
| `color`               | _String_  | none    | Replaces the gradient with a single color, keeping the grain. Accepts any CSS color, or `currentColor` to follow Tailwind `text-*` classes.             |

#### notes
> Index starts from number 0, so if you want to retrieve the first shape of any category, you would use the index number 0.

> The shapes are SVG components behind the hood, so it's also supports all the props that can be passed in a svg element.

### Changing the color

```jsx
import { Star, Coolshape } from "coolshapes-plus-react";

// a single solid color (the grain texture stays)
<Star index={0} color="#6366f1" />

// a flat color with no grain
<Star index={0} color="#22c55e" noise={false} />

// follow the text color, e.g. with Tailwind
<Coolshape type="flower" index={2} color="currentColor" className="text-rose-500" />

// CSS variables work too
<Coolshape type="moon" index={0} color="var(--brand-color)" />
```

Leave out `color` to keep the original gradient.

### Performance tips

The shapes are SVGs, so they are light to download. Most of the drawing cost comes from the SVG **filters**: a large blur for the gradient and a noise generator for the grain. A few shapes on a page are fine. With many shapes, or animated ones:

1. **Pass `noise={false}`.** This removes the noise filter, which costs the most.
2. **Use `color`.** A flat shape needs less blending.
3. **For a static decoration, export it once** as an `.svg` or `.webp` and use `<img loading="lazy" />`. The browser draws the image once and doesn't redo the filters.
4. **Animate `transform` / `opacity`**, not `width` / `height`, so the filters aren't redrawn every frame.
### Categories

There are a total of **115** shapes available in Coolshapes under the following categories.

| name        | count |
|-------------|-------|
| `star`      | 13    |  
| `triangle`  | 14    |  
| `moon`      | 15    |  
| `polygon`   | 8     |  
| `flower`    | 16    |
| `rectangle` | 9     |  
| `ellipse`   | 12    |  
| `wheel`     | 7     |  
| `misc`      | 11    |  
| `number`    | 10    |

**Note:** While passing the category name in the component, the name will be in lower case.

### Others

#### ClassNames and css

all the components have classname `coolshapes` assigned as default, but you can also pass custom classname of yours.
```jsx
import { Star } from 'coolshapes-plus-react';

export const Shape = () => {
  return(
    <Star className={"myshape"} color="currentColor"/>
  )
}
```
```scss
// make the shapes size responsive similar to img elements.
.coolshapes{
  width: 100%;
  max-height: 48px;
}
```

```jsx
// tailwind example
<Star className="text-emerald-500" color="currentColor" />
```
#### Builds

We have given `umd`, `es` and `cjs` versions of the build.

#### cjs

```js
const Coolshapes = require("coolshapes-plus-react");
```

Using with react in the browser

```html
<!doctype html>
<html>
<head>
  <meta charset="UTF-8" />
  <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <script src="https://unpkg.com/coolshapes-plus-react/dist/umd/coolshapes.js"></script>
</head>
<body>
<div id="root"></div>
<script type="text/babel">
  const domContainer = document.querySelector("#root");
  const root = ReactDOM.createRoot(domContainer);
  const coolshapes = window.coolshapes;
  const Coolshape = coolshapes.Coolshape;
  root.render(<Coolshape />);
</script>
</body>
</html>
```
##### unpkg
```
https://unpkg.com/coolshapes-plus-react/dist/umd/coolshapes.js
```

## Local development

```sh
npm install        # install dev dependencies
npm test           # run the test suite (vitest + jsdom)
npm run build      # build dist/ (cjs, esm, umd + types)
npm run preview    # build, then write playground/static.html. Open it in a browser
```

To try your changes inside another React app before publishing, build this repo, then install it into the app by folder path:

```sh
npm install ../path/to/coolshapes-plus
```

Run `npm run build` again after each change.

## Figma File

Grab it from [Figma Community](https://www.figma.com/community/file/1367467631420622345/cool-shapes-100-abstract-shapes) 

## Credits
- Original shapes and library crafted by [realvjy](https://vjy.me?ref=gcs) ([original repo](https://github.com/realvjy/coolshapes-react)), with [0xgreenapple](https://greenapple.one). You are always welcome to share your feedback on twitter or any other social media platform.
- Plus fork maintained by [mohdfaizan5](https://github.com/mohdfaizan5).

- [Noisy Gradients Plugin](https://www.figma.com/community/plugin/1174390287006360600/noisy-gradients) - Some of the gradients generated using **Noisy Gradients** Figma plugin 

## Contributing
If you want to contribute, create a [pull request](https://github.com/mohdfaizan5/coolshapes-react-plus/pulls).

## Support & Donation

**Coffee fuels design & coding ☕️**

<a href="https://www.buymeacoffee.com/realvjy" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" style="height: 60px !important;width: 217px !important;" ></a>
