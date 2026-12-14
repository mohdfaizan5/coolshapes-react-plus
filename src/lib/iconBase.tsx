import React, {
  CSSProperties,
  ForwardRefExoticComponent,
  RefAttributes,
  SVGProps,
  forwardRef,
} from "react";
import NoiseMask from "./noiseMask";

// icon base props
type svgProps = RefAttributes<SVGSVGElement> &  Partial<SVGProps<SVGSVGElement>>;
export interface ShapeProps extends svgProps{
  size?: number;
  noise?: boolean;
  color?: string;
}

interface BaseProps extends ShapeProps {
  shapeName: string;
}

export type ShapeType = ForwardRefExoticComponent<ShapeProps>;

// default props
const defaultProps = {
  xmlns: "http://www.w3.org/2000/svg",
  fill: "none",
  className: "coolshapes",
  viewBox: "0 0 200 200",
  width: 200,
  height: 200,
};

const ShapeBase = forwardRef<SVGSVGElement, BaseProps>((props, ref) => {
  const {
    size,
    noise = true,
    color,
    shapeName: iconName,
    className,
    style,
    children,
    ...rest
  } = props;
  const {
    className: defaultClassName,
    width: defaultWidth,
    height: defaultHeight,
    ...restDefaultProps
  } = defaultProps;
  const customStyles: CSSProperties = {
    ...(style || {}),
    ...(color ? { "--coolshapes-color": color } : {}),
  } as CSSProperties;

  return (
    <svg
      ref={ref}
      {...restDefaultProps}
      width={size || defaultWidth}
      height={size || defaultHeight}
      {...rest}
      data-coolshapes-color={color ? "true" : undefined}
      style={customStyles}
      className={`${defaultClassName} ${iconName} ${className || ""}`}>
      {color ? (
        <style>
          {/* Recolor every filled element except the noise layer, so the grain stays visible. */}
          {`[data-coolshapes-color="true"] [fill]:not([fill="none"]):not([data-coolshapes-noise]) { fill: var(--coolshapes-color, currentColor) !important; }`}
        </style>
      ) : null}
      {children}
      {<NoiseMask showNoise={noise} id={iconName} />}
    </svg>
  );
});

ShapeBase.displayName = "ShapeBase";
export default ShapeBase;
