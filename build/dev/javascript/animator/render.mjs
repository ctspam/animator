//# sourceMappingURL=render.mjs.map
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import {
  setDrawing as set_drawing,
  setSpeed as set_speed,
  resetClock as reset_clock,
  setRobots as set_robots,
} from "./canvas.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";
import * as $shape from "./shape.mjs";
import { Line, Point, Robot } from "./shape.mjs";

export { reset_clock, set_drawing, set_robots, set_speed };

export class RenderPath extends $CustomType {
  constructor(points, thickness, color, start, end) {
    super();
    this.points = points;
    this.thickness = thickness;
    this.color = color;
    this.start = start;
    this.end = end;
  }
}
export const RenderPath$RenderPath = (points, thickness, color, start, end) =>
  new RenderPath(points, thickness, color, start, end);
export const RenderPath$isRenderPath = (value) => value instanceof RenderPath;
export const RenderPath$RenderPath$points = (value) => value.points;
export const RenderPath$RenderPath$0 = (value) => value.points;
export const RenderPath$RenderPath$thickness = (value) => value.thickness;
export const RenderPath$RenderPath$1 = (value) => value.thickness;
export const RenderPath$RenderPath$color = (value) => value.color;
export const RenderPath$RenderPath$2 = (value) => value.color;
export const RenderPath$RenderPath$start = (value) => value.start;
export const RenderPath$RenderPath$3 = (value) => value.start;
export const RenderPath$RenderPath$end = (value) => value.end;
export const RenderPath$RenderPath$4 = (value) => value.end;

/**
 * The sample times within each curve segment: 10 samples per segment.
 * 
 * @ignore
 */
const samples = /* @__PURE__ */ listPrepend(
  0.0,
  listPrepend(
    0.1,
    listPrepend(
      0.2,
      listPrepend(
        0.3,
        listPrepend(
          0.4,
          listPrepend(
            0.5,
            listPrepend(
              0.6,
              listPrepend(
                0.7,
                listPrepend(0.8, listPrepend(0.9, $List$Empty$const)),
              ),
            ),
          ),
        ),
      ),
    ),
  ),
);

/**
 * A CSS color string such as "rgb(0, 180, 80)".
 * 
 * @ignore
 */
function rgb(c) {
  return ((((("rgb(" + $int.to_string(c.r)) + ", ") + $int.to_string(c.g)) + ", ") + $int.to_string(
    c.b,
  )) + ")";
}

function spline(a, b, c, d, t) {
  let t2 = t * t;
  let t3 = t2 * t;
  return 0.5 * ((((2.0 * b) + ((c - a) * t)) + (((((2.0 * a) - (5.0 * b)) + (4.0 * c)) - d) * t2)) + (((((3.0 * b) - a) - (3.0 * c)) + d) * t3));
}

/**
 * The point at time t in [0, 1] on the Catmull-Rom segment from p1 to p2.
 * 
 * @ignore
 */
function spline_point(p0, p1, p2, p3, t) {
  return new Point(
    spline(p0.x, p1.x, p2.x, p3.x, t),
    spline(p0.y, p1.y, p2.y, p3.y, t),
  );
}

/**
 * A smooth curve through every point: a uniform Catmull-Rom spline, sampled
 * 10 times between each pair of points. The first and last points are
 * repeated so the curve starts and ends exactly on them.
 * 
 * @ignore
 */
function catmull_rom(points) {
  let $ = $list.last(points);
  if (points instanceof $Empty) {
    return points;
  } else if ($ instanceof Ok) {
    let first = points.head;
    let last = $[0];
    let padded = listPrepend(
      first,
      $list.append(points, listPrepend(last, $List$Empty$const)),
    );
    let _block;
    let _pipe = $list.window(padded, 4);
    _block = $list.flat_map(
      _pipe,
      (window) => {
        if (window instanceof $Empty) {
          return $List$Empty$const;
        } else {
          let $1 = window.tail;
          if ($1 instanceof $Empty) {
            return $List$Empty$const;
          } else {
            let $2 = $1.tail;
            if ($2 instanceof $Empty) {
              return $List$Empty$const;
            } else {
              let $3 = $2.tail;
              if ($3 instanceof $Empty) {
                return $List$Empty$const;
              } else if ($3.tail instanceof $Empty) {
                let p0 = window.head;
                let p1 = $1.head;
                let p2 = $2.head;
                let p3 = $3.head;
                return $list.map(
                  samples,
                  (t) => { return spline_point(p0, p1, p2, p3, t); },
                );
              } else {
                return $List$Empty$const;
              }
            }
          }
        }
      },
    );
    let curve = _block;
    return $list.append(curve, listPrepend(last, $List$Empty$const));
  } else {
    return points;
  }
}

export function render_path(path, color) {
  let $ = path.shape;
  if ($ instanceof Line) {
    let a = $.start;
    let b = $.end;
    return new RenderPath(
      listPrepend(a, listPrepend(b, $List$Empty$const)),
      path.thickness,
      color,
      path.start,
      path.end,
    );
  } else {
    let points = $.points;
    let robot_color = $.color;
    return new RenderPath(
      catmull_rom(points),
      path.thickness,
      rgb(robot_color),
      path.start,
      path.end,
    );
  }
}

/**
 * The trails of just the Robot paths, for set_robots. Lines get no robot.
 */
export function robot_paths(paths) {
  return $list.filter_map(
    paths,
    (path) => {
      let $ = path.shape;
      if ($ instanceof Robot) {
        return new Ok(render_path(path, ""));
      } else {
        return new Error(undefined);
      }
    },
  );
}
