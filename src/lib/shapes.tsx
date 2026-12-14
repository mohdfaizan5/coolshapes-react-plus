import React, {
  ForwardRefExoticComponent,
  forwardRef,
  useEffect,
  useState,
} from "react";
import shapes, { getRandomShape, shapeTypes } from "../shapes";
import { ShapeProps, ShapeType } from "./iconBase";

interface ShapeOptions extends BaseShapeOptions {
  type?: shapeTypes;
}

interface BaseShapeOptions extends ShapeProps {
  index?: number;
  random?: boolean;
}

const Coolshape: ForwardRefExoticComponent<ShapeOptions> = forwardRef(
  (options, ref) => {
    const { type, index, random, ...rest } = options;
    const isFixed = index !== undefined && type !== undefined && !random;

    // Hooks must run on every render, in the same order, regardless of mode.
    const [RandomShape, setRandomShape] = useState<ShapeType | null>(null);
    useEffect(() => {
      if (isFixed) return;
      // Updater form: the shape is a component, which React would otherwise
      // try to call as a state updater.
      setRandomShape(() => getRandomShape({ type }) as ShapeType);
    }, [isFixed, type]);

    if (isFixed) {
      const Shape = shapes[type][index];
      return <Shape {...rest} ref={ref} />;
    }
    if (!RandomShape) {
      return null; 
    }
    return <RandomShape {...rest} ref={ref} />;
  }
);
Coolshape.displayName = "Coolshape";

const getComponentWithShape = (
  shapeType: keyof typeof shapes
): ForwardRefExoticComponent<BaseShapeOptions> => {
  const Component = forwardRef<SVGSVGElement, BaseShapeOptions>(
    (props, ref) => {
      return <Coolshape {...props} type={shapeType} ref={ref} />;
    }
  );
  Component.displayName = shapeType;
  return Component;
};

const Star = getComponentWithShape("star");
const Ellipse = getComponentWithShape("ellipse");
const Flower = getComponentWithShape("flower");
const Misc = getComponentWithShape("misc");
const Moon = getComponentWithShape("moon");
const Triangle = getComponentWithShape("triangle");
const Rectangle = getComponentWithShape("rectangle");
const Polygon = getComponentWithShape("polygon");
const Number = getComponentWithShape("number");

export {
  Coolshape,
  Star,
  Flower,
  Ellipse,
  Misc,
  Moon,
  Triangle,
  Rectangle,
  Polygon,
  Number,
};
