// The YouTube Music chooser: Liked Music (always included) and the visitor's own playlists as checkboxes. Rendering
// only; the options and their wording come from youtubeChooserItems in src/app/state.js. Playlist titles go in
// through textContent (h).

import { h, clear } from './dom.js';

/**
 * @param {HTMLElement} list the <ul> for the options
 * @param {{ id: string, label: string }[]} items from youtubeChooserItems
 */
export function renderYouTubeChooser(list, items) {
  clear(list);
  list.append(
    h('li', {}, h('label', { className: 'checkbox' }, h('input', { attrs: { type: 'checkbox', checked: true, disabled: true } }), ' Liked Music (always included)'))
  );
  items.forEach((item, i) => {
    list.append(
      h('li', {}, h('label', { className: 'checkbox' }, h('input', { attrs: { type: 'checkbox', name: 'youtube-playlist', value: String(i) } }), ` ${item.label}`))
    );
  });
}

/**
 * @param {HTMLElement} list
 * @returns {number[]} positions (in the items last rendered) of the ticked playlists
 */
export function chosenPlaylists(list) {
  return [...list.querySelectorAll('input[name="youtube-playlist"]:checked')].map((el) => Number(el.value)).filter(Number.isInteger);
}
