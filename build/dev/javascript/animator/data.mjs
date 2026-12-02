//# sourceMappingURL=data.mjs.map
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import { Ok, Error, Empty as $Empty, prepend as listPrepend } from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

const entry_sep = "\u{1E}";

const storage_k = "animator-library";

const name_sep = "\u{1F}";

export function save(current, library) {
  let entries = $list.map(
    library,
    (drawing) => {
      let name = drawing[0];
      let source = drawing[1];
      return (name + name_sep) + source;
    },
  );
  return storage_set(
    storage_k,
    $string.join(listPrepend(current, entries), entry_sep),
  );
}

/**
 * since the saved open-drawing name and library, or Error(Nil) if nothing usable is stored(for example, the first time the app runs)
 */
export function load() {
  return $result.try$(
    storage_get(storage_k),
    (stored) => {
      let $ = $string.split(stored, entry_sep);
      if ($ instanceof $Empty) {
        return new Error(undefined);
      } else {
        let current = $.head;
        let entries = $.tail;
        let $1 = $list.filter_map(
          entries,
          (_capture) => { return $string.split_once(_capture, name_sep); },
        );
        if ($1 instanceof $Empty) {
          return new Error(undefined);
        } else {
          let library = $1;
          return new Ok([current, library]);
        }
      }
    },
  );
}
