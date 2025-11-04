import { Menu } from "obsidian";
import { isNotVoid } from "typed-assert";

import type { STaskEditor } from "../service/stask-editor";
import type { WorkspaceFacade } from "../service/workspace-facade";
import type { LocalTask } from "../task-types";
import { addOpenClock } from "../util/props";

export function createTimeBlockMenu(props: {
  event: MouseEvent | TouchEvent;
  task: LocalTask;
  sTaskEditor: STaskEditor;
  workspaceFacade: WorkspaceFacade;
}) {
  const { event, task, sTaskEditor, workspaceFacade } = props;
  const { location } = task;

  // todo: remove when types are fixed
  isNotVoid(location);

  const {
    path,
    position: {
      start: { line },
    },
  } = location;

  const menu = new Menu();

  menu.addItem((item) => {
    item
      .setTitle("Reveal task in file")
      .setIcon("file-input")
      .onClick(async () => {
        await workspaceFacade.revealLineInFile(path, line);
      });
  });

  menu.addItem((item) => {
    item
      .setTitle("Clock in")
      .setIcon("play")
      .onClick(async () => {
        await sTaskEditor.editProps({
          path,
          line,
          editFn: (listPropsForLine) =>
            listPropsForLine
              ? addOpenClock(listPropsForLine)
              : createPropsWithOpenClock(),
        });
      });
  });

  // Obsidian works fine with touch events, but its TypeScript definitions don't reflect that.
  // @ts-expect-error
  menu.showAtMouseEvent(event);
}
