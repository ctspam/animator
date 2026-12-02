//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(source, code_open, error, shape_slider, speed, library, current, name_new) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.error = error;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.library = library;
    this.current = current;
    this.name_new = name_new;
  }
}
export const Model$Model = (source, code_open, error, shape_slider, speed, library, current, name_new) =>
  new Model(source,
  code_open,
  error,
  shape_slider,
  speed,
  library,
  current,
  name_new);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$error = (value) => value.error;
export const Model$Model$2 = (value) => value.error;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$3 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$4 = (value) => value.speed;
export const Model$Model$library = (value) => value.library;
export const Model$Model$5 = (value) => value.library;
export const Model$Model$current = (value) => value.current;
export const Model$Model$6 = (value) => value.current;
export const Model$Model$name_new = (value) => value.name_new;
export const Model$Model$7 = (value) => value.name_new;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

export class SetShapeSlider extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShapeSlider = ($0) => new SetShapeSlider($0);
export const Msg$isSetShapeSlider = (value) => value instanceof SetShapeSlider;
export const Msg$SetShapeSlider$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class CreateDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$CreateDrawing = ($0) => new CreateDrawing($0);
export const Msg$isCreateDrawing = (value) => value instanceof CreateDrawing;
export const Msg$CreateDrawing$0 = (value) => value[0];

export class Replay extends $CustomType {}
export const Msg$Replay$const = new Replay();
export const Msg$Replay = () => Msg$Replay$const;
export const Msg$isReplay = (value) => value instanceof Replay;

export class Play extends $CustomType {}
export const Msg$Play$const = new Play();
export const Msg$Play = () => Msg$Play$const;
export const Msg$isPlay = (value) => value instanceof Play;

export class Pause extends $CustomType {}
export const Msg$Pause$const = new Pause();
export const Msg$Pause = () => Msg$Pause$const;
export const Msg$isPause = (value) => value instanceof Pause;

const def_speed = 1.0;

const def_shape = 10;

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

const path_color = "white";

const new_opt = "__new__";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://ctspam.github.io/animator/";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = true;

function source_of(library, name) {
  return $result.unwrap($list.key_find(library, name), default_code);
}

/**
 * the examples with the first one open
 * 
 * @ignore
 */
function starting_library() {
  let $ = $examples.all;
  if ($ instanceof $Empty) {
    return [
      "untitled",
      listPrepend(["untitled", default_code], $List$Empty$const),
    ];
  } else {
    let first_name = $.head[0];
    return [first_name, $examples.all];
  }
}

export function init(_) {
  let _block;
  let $1 = $data.load();
  if ($1 instanceof Ok) {
    let saved = $1[0];
    _block = saved;
  } else {
    _block = starting_library();
  }
  let $ = _block;
  let current = $[0];
  let library = $[1];
  let source = source_of(library, current);
  return [
    new Model(source, true, "", def_shape, def_speed, library, current, false),
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          $effect.from((dispatch) => { return dispatch(new SetCode(source)); }),
          listPrepend(
            $effect.from((_) => { return $render.set_speed(def_speed); }),
            $List$Empty$const,
          ),
        ),
      ),
    ),
  ];
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function draw(paths) {
  return $effect.from(
    (_) => {
      $render.set_robots($render.robot_paths(paths));
      let _pipe = paths;
      let _pipe$1 = $list.map(
        _pipe,
        (path) => { return $render.render_path(path, path_color); },
      );
      return $render.set_drawing(_pipe$1);
    },
  );
}

function restart() {
  return $effect.from((_) => { return $render.reset_clock(); });
}

function apply_speed(speed) {
  return $effect.from((_) => { return $render.set_speed(speed); });
}

function save_library(model) {
  return $effect.from(
    (_) => { return $data.save(model.current, model.library); },
  );
}

function redraw(model) {
  let $ = run_source(model.shape_slider, model.source);
  if ($ instanceof Ok) {
    let paths = $[0];
    return [
      new Model(
        model.source,
        model.code_open,
        "",
        model.shape_slider,
        model.speed,
        model.library,
        model.current,
        model.name_new,
      ),
      draw(paths),
    ];
  } else {
    let message = $[0];
    return [
      new Model(
        model.source,
        model.code_open,
        message,
        model.shape_slider,
        model.speed,
        model.library,
        model.current,
        model.name_new,
      ),
      draw($List$Empty$const),
    ];
  }
}

function play_forward(model) {
  let $ = model.speed > 0.0;
  if ($) {
    return model;
  } else {
    return new Model(
      model.source,
      model.code_open,
      model.error,
      model.shape_slider,
      def_speed,
      model.library,
      model.current,
      model.name_new,
    );
  }
}

function open_draw(model, name) {
  let source = source_of(model.library, name);
  let model$1 = play_forward(model);
  let $ = redraw(
    new Model(
      source,
      model$1.code_open,
      model$1.error,
      model$1.shape_slider,
      model$1.speed,
      model$1.library,
      name,
      false,
    ),
  );
  let model$2 = $[0];
  let draw_effect = $[1];
  return [
    model$2,
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          save_library(model$2),
          listPrepend(
            draw_effect,
            listPrepend(
              apply_speed(model$2.speed),
              listPrepend(restart(), $List$Empty$const),
            ),
          ),
        ),
      ),
    ),
  ];
}

function parse_num(text) {
  let $ = $float.parse(text);
  if ($ instanceof Ok) {
    return $;
  } else {
    let _pipe = $int.parse(text);
    return $result.map(_pipe, $int.to_float);
  }
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let library = $list.key_set(model.library, model.current, text);
    let $ = redraw(
      new Model(
        text,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        library,
        model.current,
        model.name_new,
      ),
    );
    let model$1 = $[0];
    let draw_effect = $[1];
    return [
      model$1,
      $effect.batch(
        listPrepend(
          save_library(model$1),
          listPrepend(draw_effect, $List$Empty$const),
        ),
      ),
    ];
  } else if (msg instanceof ToggleCode) {
    return [
      new Model(
        model.source,
        !model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.library,
        model.current,
        model.name_new,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof SetShapeSlider) {
    let value = msg[0];
    let $ = $int.parse(value);
    if ($ instanceof Ok) {
      let n = $[0];
      return redraw(
        new Model(
          model.source,
          model.code_open,
          model.error,
          n,
          model.speed,
          model.library,
          model.current,
          model.name_new,
        ),
      );
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetSpeed) {
    let value = msg[0];
    let $ = parse_num(value);
    if ($ instanceof Ok) {
      let speed = $[0];
      return [
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          speed,
          model.library,
          model.current,
          model.name_new,
        ),
        $effect.from((_) => { return $render.set_speed(speed); }),
      ];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SelectDrawing) {
    let name = msg[0];
    let $ = name === new_opt;
    if ($) {
      return [
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed,
          model.library,
          model.current,
          true,
        ),
        $effect.from(
          (dispatch) => {
            return dispatch(new CreateDrawing($data.prompt_drawing_name()));
          },
        ),
      ];
    } else {
      return open_draw(model, name);
    }
  } else if (msg instanceof CreateDrawing) {
    let name = msg[0];
    let $ = $list.key_find(model.library, name);
    if (name === "") {
      return [
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed,
          model.library,
          model.current,
          false,
        ),
        $effect.none(),
      ];
    } else if ($ instanceof Ok) {
      return open_draw(model, name);
    } else {
      return open_draw(
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed,
          $list.append(
            model.library,
            listPrepend([name, default_code], $List$Empty$const),
          ),
          model.current,
          model.name_new,
        ),
        name,
      );
    }
  } else if (msg instanceof Replay) {
    let model$1 = play_forward(model);
    return [
      model$1,
      $effect.batch(
        listPrepend(
          apply_speed(model$1.speed),
          listPrepend(restart(), $List$Empty$const),
        ),
      ),
    ];
  } else if (msg instanceof Play) {
    let model$1 = play_forward(model);
    return [model$1, apply_speed(model$1.speed)];
  } else {
    return [
      new Model(
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        0.0,
        model.library,
        model.current,
        model.name_new,
      ),
      apply_speed(0.0),
    ];
  }
}

function viewed_error(model) {
  let $ = model.error;
  if ($ === "") {
    return $element.none();
  } else {
    let message = $;
    return $html.pre(
      listPrepend($attr.class$("output"), $List$Empty$const),
      listPrepend($html.text(message), $List$Empty$const),
    );
  }
}

function view_drawing_select(model) {
  let _block;
  let $ = model.name_new;
  if ($) {
    _block = new_opt;
  } else {
    _block = model.current;
  }
  let chose = _block;
  let drawing_options = $list.map(
    model.library,
    (drawing) => {
      let name = drawing[0];
      return $html.option(
        listPrepend(
          $attr.value(name),
          listPrepend($attr.selected(name === chose), $List$Empty$const),
        ),
        name,
      );
    },
  );
  let new_draw_option = $html.option(
    listPrepend(
      $attr.value(new_opt),
      listPrepend($attr.selected(chose === new_opt), $List$Empty$const),
    ),
    " + New Drawing",
  );
  return $html.select(
    listPrepend(
      $attr.attribute("data-test-id", "drawing-select"),
      listPrepend(
        $attr.value(chose),
        listPrepend(
          $event.on_input((var0) => { return new SelectDrawing(var0); }),
          $List$Empty$const,
        ),
      ),
    ),
    $list.append(
      drawing_options,
      listPrepend(new_draw_option, $List$Empty$const),
    ),
  );
}

function view_controls(model) {
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    listPrepend(
      view_drawing_select(model),
      listPrepend(
        $html.label(
          $List$Empty$const,
          listPrepend(
            $html.text("Shape "),
            listPrepend(
              $html.input(
                listPrepend(
                  $attr.type_("range"),
                  listPrepend(
                    $attr.attribute("min", "0"),
                    listPrepend(
                      $attr.attribute("max", "100"),
                      listPrepend(
                        $attr.attribute("step", "1"),
                        listPrepend(
                          $attr.value($int.to_string(model.shape_slider)),
                          listPrepend(
                            $attr.attribute("data-test-id", "shape-slider"),
                            listPrepend(
                              $event.on_input(
                                (var0) => { return new SetShapeSlider(var0); },
                              ),
                              $List$Empty$const,
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              $List$Empty$const,
            ),
          ),
        ),
        listPrepend(
          $html.label(
            $List$Empty$const,
            listPrepend(
              $html.text("Speed "),
              listPrepend(
                $html.input(
                  listPrepend(
                    $attr.type_("range"),
                    listPrepend(
                      $attr.attribute("min", "-3"),
                      listPrepend(
                        $attr.attribute("max", "3"),
                        listPrepend(
                          $attr.attribute("step", "0.1"),
                          listPrepend(
                            $attr.value($float.to_string(model.speed)),
                            listPrepend(
                              $attr.attribute("data-test-id", "speed-slider"),
                              listPrepend(
                                $event.on_input(
                                  (var0) => { return new SetSpeed(var0); },
                                ),
                                $List$Empty$const,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                $List$Empty$const,
              ),
            ),
          ),
          listPrepend(
            $html.div(
              listPrepend($attr.class$("playback"), $List$Empty$const),
              listPrepend(
                $html.button(
                  listPrepend(
                    $attr.class$("icon-btn"),
                    listPrepend(
                      $attr.attribute("title", "Play"),
                      listPrepend(
                        $event.on_click(Msg$Play$const),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                  listPrepend($html.text("▶ Play"), $List$Empty$const),
                ),
                listPrepend(
                  $html.button(
                    listPrepend(
                      $attr.class$("icon-btn"),
                      listPrepend(
                        $attr.attribute("title", "Pause"),
                        listPrepend(
                          $event.on_click(Msg$Pause$const),
                          $List$Empty$const,
                        ),
                      ),
                    ),
                    listPrepend($html.text("⏸ Pause"), $List$Empty$const),
                  ),
                  listPrepend(
                    $html.button(
                      listPrepend(
                        $attr.class$("icon-btn"),
                        listPrepend(
                          $attr.attribute("title", "Replay from the start"),
                          listPrepend(
                            $event.on_click(Msg$Replay$const),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                      listPrepend($html.text("⟲ Replay"), $List$Empty$const),
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
            $List$Empty$const,
          ),
        ),
      ),
    ),
  );
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        view_controls(model),
        listPrepend(
          $html.div(
            listPrepend($attr.class$("stage"), $List$Empty$const),
            listPrepend(
              $element.element(
                "canvas",
                listPrepend(
                  $attr.id("animation-canvas"),
                  listPrepend($attr.class$("canvas"), $List$Empty$const),
                ),
                $List$Empty$const,
              ),
              $List$Empty$const,
            ),
          ),
          listPrepend(viewed_error(model), $List$Empty$const),
        ),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      451,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 14743,
        end: 14792,
        pattern_start: 14754,
        pattern_end: 14759
      }
    )
  }
  return undefined;
}
