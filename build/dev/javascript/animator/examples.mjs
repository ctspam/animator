//# sourceMappingURL=examples.mjs.map
import { List$Empty$const as $List$Empty$const, prepend as listPrepend } from "./gleam.mjs";

export const all = /* @__PURE__ */ listPrepend(
  [
    "fan",
    "fn draw(shape_slider: Int) -> List(Path) {\n  fan(30, Point(-200, -200))\n}\n\nfn fan(n: Int, start: Point) -> List(Path) {\n  case n > 0 {\n    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]\n    False -> []\n  }\n}\n",
  ],
  listPrepend(
    [
      "square_spiral",
      "fn draw(shape_slider: Int) -> List(Path) {\n  let turns = 20 + shape_slider / 4\n  spiral(Point(0, 0), Point(1, 0), 0, turns)\n}\n\nfn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {\n  case i == n {\n    True -> []\n    False -> {\n      let len = { i / 2 + 1 } * 24\n      let q = Point(p.x + d.x * len, p.y + d.y * len)\n      [\n        Path(Line(p, q), i * 3, i * 3 + 3, 3),\n        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)\n      ]\n    }\n  }\n}\n",
    ],
    listPrepend(
      [
        "string_art",
        "fn draw(shape_slider: Int) -> List(Path) {\n  let n = 8 + shape_slider / 10\n  list.flatten([\n    quadrant(1, 1, n, 0),\n    quadrant(-1, 1, n, n + 1),\n    quadrant(-1, -1, n, { n + 1 } * 2),\n    quadrant(1, -1, n, { n + 1 } * 3),\n  ])\n}\n\nfn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  strings(0, sx, sy, n, base)\n}\n\nfn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  case i > n {\n    True -> []\n    False -> {\n      let a = Point(sx * 420 * i / n, 0)\n      let b = Point(0, sy * 420 * { n - i } / n)\n      let t = { base + i } * 2\n      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]\n    }\n  }\n}\n",
      ],
      listPrepend(
        [
          "tree",
          "fn draw(shape_slider: Int) -> List(Path) {\n  let depth = 4 + shape_slider / 20\n  branch(Point(0, 420), Point(0, -220), 0, depth)\n}\n\nfn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {\n  case level == depth {\n    True -> []\n    False -> {\n      let q = Point(p.x + d.x, p.y + d.y)\n      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)\n      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)\n      [\n        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),\n        ..list.append(\n          branch(q, left, level + 1, depth),\n          branch(q, right, level + 1, depth),\n        )\n      ]\n    }\n  }\n}\n",
        ],
        listPrepend(
          [
            "robot_heart",
            "fn draw(shape_slider: Int) -> List(Path) {\n  // A heart outline, starting and ending at the dip on top (positive y is down,\n  // so the bottom tip has the largest y).\n  let heart = [\n    Point(0, -75), Point(4, -95), Point(30, -139), Point(85, -174),\n    Point(156, -172), Point(216, -129), Point(240, -60), Point(216, 14),\n    Point(156, 82), Point(85, 144), Point(30, 199), Point(4, 240),\n    Point(0, 255), Point(-4, 240), Point(-30, 199), Point(-85, 144),\n    Point(-156, 83), Point(-216, 14), Point(-240, -60), Point(-216, -129),\n    Point(-156, -172), Point(-85, -174), Point(-30, -139), Point(-4, -95),\n    Point(0, -75),\n  ]\n  // Then gold robots write cs61a inside it, one stroke at a time.\n  let c = [\n    Point(-100, -40), Point(-120, -50), Point(-140, -30), Point(-140, 10),\n    Point(-120, 30), Point(-100, 20),\n  ]\n  let s = [\n    Point(-40, -42), Point(-60, -50), Point(-78, -35), Point(-60, -10),\n    Point(-42, 15), Point(-60, 30), Point(-80, 22),\n  ]\n  let six = [\n    Point(18, -45), Point(0, -50), Point(-18, -30), Point(-20, 5),\n    Point(-10, 28), Point(8, 28), Point(20, 10), Point(10, -10),\n    Point(-8, -10), Point(-20, 5),\n  ]\n  let one = [Point(48, -38), Point(60, -50), Point(60, 30)]\n  let a_bowl = [\n    Point(142, 5), Point(136, 21), Point(120, 27), Point(104, 21),\n    Point(98, 5), Point(104, -11), Point(120, -17), Point(136, -11),\n    Point(142, 5),\n  ]\n  let a_stem = [Point(142, -20), Point(142, 30)]\n  let red = Color(220, 40, 60)\n  let gold = Color(253, 181, 21)\n  // A red robot drives around the heart over 4 seconds, with a trail 6 units\n  // wide, then the letters follow.\n  [\n    Path(Robot(heart, red), 0, 40, 6),\n    Path(Robot(c, gold), 40, 48, 5),\n    Path(Robot(s, gold), 48, 56, 5),\n    Path(Robot(six, gold), 56, 64, 5),\n    Path(Robot(one, gold), 64, 69, 5),\n    Path(Robot(a_bowl, gold), 69, 76, 5),\n    Path(Robot(a_stem, gold), 76, 79, 5),\n  ]\n}\n",
          ],
          listPrepend(
            [
              "doodle_dino",
              "fn draw(shape_slider: Int) -> List(Path) {\n  // A chubby little dinosaur in connected line art. A team of robots takes\n  // turns: each one draws one part, then the next robot starts.\n  // One loop for the spiky head and round body.\n  let outline = [\n    Point(-55, -55), Point(-78, -72), Point(-95, -95), Point(-106, -122),\n    Point(-110, -150), Point(-106, -178), Point(-120, -219), Point(-76, -226),\n    Point(-69, -270), Point(-28, -254), Point(0, -288), Point(28, -254),\n    Point(69, -270), Point(76, -226), Point(120, -219), Point(106, -178),\n    Point(110, -150), Point(106, -122), Point(95, -95), Point(78, -72),\n    Point(55, -55), Point(44, -55), Point(98, -33), Point(139, 4),\n    Point(164, 51), Point(169, 103), Point(154, 153), Point(120, 196),\n    Point(72, 226), Point(15, 239), Point(-44, 235), Point(-98, 213),\n    Point(-139, 176), Point(-164, 129), Point(-169, 77), Point(-154, 27),\n    Point(-120, -16), Point(-72, -46), Point(-55, -55),\n  ]\n  let tail = [\n    Point(165, 110), Point(240, 90), Point(300, 40), Point(285, 110),\n    Point(230, 170), Point(160, 180),\n  ]\n  let left_arm = [\n    Point(-115, 20), Point(-160, 45), Point(-150, 75), Point(-110, 70),\n  ]\n  let right_arm = [\n    Point(115, 20), Point(160, 45), Point(150, 75), Point(110, 70),\n  ]\n  let left_foot = [\n    Point(-110, 215), Point(-120, 265), Point(-60, 275), Point(-30, 235),\n  ]\n  let right_foot = [\n    Point(30, 235), Point(60, 275), Point(120, 265), Point(110, 215),\n  ]\n  let belly = [\n    Point(-80, 60), Point(-40, 30), Point(0, 25), Point(40, 30),\n    Point(80, 60), Point(60, 160), Point(0, 190), Point(-60, 160),\n    Point(-80, 60),\n  ]\n  let left_eye = [\n    Point(-26, -170), Point(-30, -160), Point(-40, -156), Point(-50, -160),\n    Point(-54, -170), Point(-50, -180), Point(-40, -184), Point(-30, -180),\n    Point(-26, -170),\n  ]\n  let right_eye = [\n    Point(54, -170), Point(50, -160), Point(40, -156), Point(30, -160),\n    Point(26, -170), Point(30, -180), Point(40, -184), Point(50, -180),\n    Point(54, -170),\n  ]\n  let smile = [\n    Point(-35, -115), Point(-15, -100), Point(0, -105), Point(15, -100),\n    Point(35, -115),\n  ]\n  let yellow = Color(245, 200, 40)\n  let orange = Color(240, 140, 30)\n  let dark = Color(40, 40, 60)\n  [\n    Path(Robot(outline, yellow), 0, 40, 7),\n    Path(Robot(tail, orange), 40, 50, 6),\n    Path(Robot(left_arm, yellow), 50, 56, 6),\n    Path(Robot(right_arm, yellow), 56, 62, 6),\n    Path(Robot(left_foot, orange), 62, 68, 6),\n    Path(Robot(right_foot, orange), 68, 74, 6),\n    Path(Robot(belly, Color(255, 235, 160)), 74, 84, 5),\n    Path(Robot(left_eye, dark), 84, 88, 6),\n    Path(Robot(right_eye, dark), 88, 92, 6),\n    Path(Robot(smile, Color(220, 80, 90)), 92, 98, 5),\n  ]\n}\n",
            ],
            $List$Empty$const,
          ),
        ),
      ),
    ),
  ),
);
